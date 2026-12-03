import { defineStore } from "pinia";
import { beginLoading, endLoading } from "@/utils/loadingCounter";
import { ref } from "vue";
import { getSearchSuggestions, searchAll } from "@/apis/search";
import { chatWithAi, streamChatWithAi } from "@/apis/ai";
import { featureGroups } from "@/utils/featureRegistry";
import { getAiUserContext, getCurrentPagePath } from "@/utils/aiRoute";
import { toFullImageUrl } from "@/utils/upload";

const FEATURE_ALIASES = {
  官方公告: ["公告", "教务公告", "通知", "系统公告"],
  生活服务: ["生活", "校园生活", "失物跑腿二手"],
  课表: ["课程表", "上课", "今天课程", "导入课表"],
  成绩: ["分数", "绩点", "考试成绩", "查成绩"],
  一键查分: ["快速查分", "查分"],
  选课: ["选修", "抢课", "课程选择", "选课助手"],
  课程查询: ["课程", "教师", "老师", "教室"],
  考场: ["考试", "考场安排", "座位", "考试安排"],
  评教: ["评价老师", "课程评价", "教学评价"],
  班级: ["班级通知", "班级公告", "同学"],
  校园卡: ["饭卡", "余额", "充值", "付款码", "挂失"],
  失物: ["失物招领", "丢东西", "捡到", "找东西"],
  跑腿: ["快递", "代拿", "代办", "帮忙"],
  二手: ["闲置", "教材", "交易", "买东西", "卖东西"],
  统一发布: ["发布", "发帖", "发布失物", "发布跑腿", "发布二手"],
  地址管理: ["地址", "收货地址", "宿舍地址"],
  实名认证: ["认证", "实名", "身份认证"],
  我的订单: ["订单", "购买记录", "交易记录"],
  我的发布: ["我发布的", "发布记录"],
  意见反馈: ["反馈", "投诉", "建议"],
  系统设置: ["设置", "通知设置", "账号"],
  AI助手: ["AI", "智能助手", "问答"],
  消息中心: ["消息", "通知", "公告"],
  全局搜索: ["搜索", "查找"],
  关于我们: ["关于", "协议", "隐私"],
};

const EXTRA_FEATURES = [
  {
    text: "官方公告",
    path: "/pages/home/updates",
    icon: "/static/icons/announcement.png",
    groupTitle: "消息与工具",
  },
  {
    text: "生活服务",
    path: "/pages/life/index",
    icon: "/static/icons/life_dark.png",
    groupTitle: "校园生活",
  },
];

function normalizeText(value) {
  return String(value || "").toLowerCase().replace(/\s+/g, "");
}

function isSubsequence(query, target) {
  if (!query || !target) return false;
  let index = 0;
  for (const char of target) {
    if (char === query[index]) index += 1;
    if (index >= query.length) return true;
  }
  return false;
}

function scoreFeature(item, keyword) {
  const query = normalizeText(keyword);
  if (!query) return 0;
  const title = normalizeText(item.text);
  const group = normalizeText(item.groupTitle);
  const aliases = (FEATURE_ALIASES[item.text] || []).map(normalizeText);
  const candidates = [title, group, ...aliases, normalizeText(item.path)];

  if (title === query) return 120;
  if (title.includes(query)) return 100;
  if (aliases.some((alias) => alias === query)) return 96;
  if (aliases.some((alias) => alias.includes(query) || query.includes(alias))) {
    return 82;
  }
  if (candidates.some((candidate) => candidate.includes(query))) return 68;
  if (candidates.some((candidate) => isSubsequence(query, candidate))) return 46;
  return 0;
}

const localFeatureIndex = featureGroups.flatMap((group) =>
  group.items.map((item) => ({
    ...item,
    groupTitle: group.title,
  })),
).concat(EXTRA_FEATURES);

function buildFullPath(path, query = {}) {
  const params = Object.keys(query || {})
    .filter((key) => query[key] !== undefined && query[key] !== null && query[key] !== "")
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(query[key])}`)
    .join("&");
  return params ? `${path}?${params}` : path;
}

function mapFeatureResult(item, keyword) {
  const path = item.path || "";
  return {
    id: `feature:${item.text}:${path}`,
    type: "feature",
    typeText: "功能",
    title: item.text,
    description: `${item.groupTitle} · 点击进入${item.text}`,
    location: item.groupTitle,
    icon: item.icon,
    path,
    query: {},
    fullPath: buildFullPath(path),
    action: path.startsWith("/pages/home/index") ||
      path.startsWith("/pages/education/index") ||
      path.startsWith("/pages/life/index") ||
      path.startsWith("/pages/mine/index")
      ? "switchTab"
      : "navigateTo",
    score: scoreFeature(item, keyword),
    createTime: "",
    image: "",
  };
}

function getLocalFeatureMatches(keyword, limit = 8) {
  return localFeatureIndex
    .map((item) => ({ item, score: scoreFeature(item, keyword) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ item }) => mapFeatureResult(item, keyword));
}

function dedupeResults(list = []) {
  const seen = new Set();
  return list.filter((item) => {
    const key = `${item.type}:${item.id || item.path || item.title}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function mapResult(item = {}) {
  const typeMap = {
    feature: "功能",
    announcement: "公告",
    notice: "通知",
    lost: "失物",
    run: "跑腿",
    second: "二手",
    feedback: "反馈",
    post: "动态",
    course: "课程",
  };
  const type = item.type || "";
  return {
    id: item.id,
    type,
    typeText: typeMap[type] || "结果",
    title: item.title || item.name || "",
    description: item.description || item.content || "",
    location: item.location || item.startLocation || item.endLocation || "",
    price: item.price,
    viewCount: item.viewCount || 0,
    credit: item.credit,
    teacher: item.teacher || "",
    college: item.college || "",
    tags: item.tags || "",
    createTime: item.createTime || "",
    image: toFullImageUrl(item.image || ""),
    icon: item.icon || "",
    path: item.path || "",
    action: item.action || "",
    query: item.query || {},
    fullPath: item.fullPath || "",
    source: item.source || "",
    score: item.score || 0,
  };
}

export const useSearchStore = defineStore("search", () => {
  const list = ref([]);
  const detail = ref(null);
  const aiReply = ref(null);
  const aiStreaming = ref(false);
  const aiError = ref(null);
  const suggestions = ref([]);
  const suggestLoading = ref(false);
  const keyword = ref("");
  const isLoading = ref(false);
  const error = ref(null);
  const total = ref(0);
  const page = ref(1);
  const size = ref(20);

  async function fetchList(params = {}) {
    const nextKeyword = params.keyword || keyword.value;
    if (!nextKeyword) {
      list.value = [];
      total.value = 0;
      return { list: [], total: 0 };
    }
    const nextPage = params.page || 1;
    beginLoading(isLoading);
    error.value = null;
    const localFeatures = params.append ? [] : getLocalFeatureMatches(nextKeyword);
    try {
      const res = await searchAll({
        keyword: nextKeyword,
        page: nextPage,
        pageSize: params.pageSize || size.value,
      });
      const nextList = (res.list || []).map(mapResult);
      const mergedList =
        nextPage === 1 ? dedupeResults(localFeatures.concat(nextList)) : nextList;
      keyword.value = nextKeyword;
      list.value =
        params.append && nextPage > 1 ? list.value.concat(mergedList) : mergedList;
      total.value = (res.total || 0) + (nextPage === 1 ? localFeatures.length : 0);
      page.value = res.page || nextPage;
      size.value = res.pageSize || params.pageSize || size.value;
      return { ...res, list: mergedList, total: total.value };
    } catch (err) {
      if (localFeatures.length) {
        keyword.value = nextKeyword;
        list.value = localFeatures;
        total.value = localFeatures.length;
        page.value = nextPage;
        size.value = params.pageSize || size.value;
        return {
          list: localFeatures,
          total: localFeatures.length,
          page: nextPage,
          pageSize: size.value,
        };
      }
      error.value = err;
      throw err;
    } finally {
      endLoading(isLoading);
    }
  }

  async function fetchAiReply(query, options = {}) {
    aiStreaming.value = true;
    aiError.value = null;
    aiReply.value = {
      reply: "",
      route: { action: "none" },
      resources: [],
      suggestions: [],
    };
    const payload = {
      query,
      currentPath: options.currentPath || getCurrentPagePath(),
      searchResults: options.searchResults || [],
      userContext: options.userContext || getAiUserContext(),
    };
    try {
      const res = await streamChatWithAi(payload, {
        hideLoading: true,
        onMessage: (chunk, fullText) => {
          aiReply.value = {
            ...(aiReply.value || {}),
            reply: fullText,
          };
        },
      });
      aiReply.value = res;
      return res;
    } catch (err) {
      aiError.value = err;
      try {
        const fallback = await chatWithAi(payload, { hideLoading: true });
        aiReply.value = fallback;
        return fallback;
      } catch (fallbackError) {
        aiError.value = fallbackError;
        aiReply.value = {
          reply: "AI 助手暂时不可用，请稍后再试。",
          route: { action: "none" },
          resources: [],
          suggestions: [],
        };
        return aiReply.value;
      }
    } finally {
      aiStreaming.value = false;
    }
  }

  async function fetchSuggestions(query) {
    const value = String(query || "").trim();
    if (!value) {
      suggestions.value = [];
      return [];
    }
    suggestLoading.value = true;
    const local = getLocalFeatureMatches(value, 5);
    try {
      const res = await getSearchSuggestions({ keyword: value });
      const remote = (res.list || []).map(mapResult);
      suggestions.value = dedupeResults(local.concat(remote)).slice(0, 10);
      return suggestions.value;
    } catch (err) {
      suggestions.value = local;
      return suggestions.value;
    } finally {
      suggestLoading.value = false;
    }
  }

  function clearSuggestions() {
    suggestions.value = [];
  }

  function $resetSession() {
    list.value = [];
    detail.value = null;
    aiReply.value = null;
    aiStreaming.value = false;
    aiError.value = null;
    suggestions.value = [];
    suggestLoading.value = false;
    keyword.value = "";
    isLoading.value = false;
    error.value = null;
    total.value = 0;
    page.value = 1;
  }

  return {
    list,
    detail,
    aiReply,
    aiStreaming,
    aiError,
    suggestions,
    suggestLoading,
    keyword,
    isLoading,
    error,
    total,
    page,
    size,
    fetchList,
    fetchAiReply,
    fetchSuggestions,
    clearSuggestions,
    $resetSession,
  };
});
