import { defineStore } from "pinia";
import { ref } from "vue";
import { searchAll } from "@/apis/search";
import { chatWithAi } from "@/apis/ai";
import { getAiUserContext, getCurrentPagePath } from "@/utils/aiRoute";
import { toFullImageUrl } from "@/utils/upload";

function mapResult(item = {}) {
  const typeMap = {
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
  };
}

export const useSearchStore = defineStore("search", () => {
  const list = ref([]);
  const detail = ref(null);
  const aiReply = ref(null);
  const aiStreaming = ref(false);
  const aiError = ref(null);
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
    isLoading.value = true;
    error.value = null;
    try {
      const res = await searchAll({
        keyword: nextKeyword,
        page: nextPage,
        pageSize: params.pageSize || size.value,
      });
      const nextList = (res.list || []).map(mapResult);
      keyword.value = nextKeyword;
      list.value =
        params.append && nextPage > 1 ? list.value.concat(nextList) : nextList;
      total.value = res.total || 0;
      page.value = res.page || nextPage;
      size.value = res.pageSize || params.pageSize || size.value;
      return { ...res, list: nextList };
    } catch (err) {
      error.value = err;
      throw err;
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchAiReply(query, options = {}) {
    aiStreaming.value = true;
    aiError.value = null;
    try {
      const res = await chatWithAi(
        {
          query,
          currentPath: options.currentPath || getCurrentPagePath(),
          searchResults: options.searchResults || [],
          userContext: options.userContext || getAiUserContext(),
        },
        { hideLoading: true },
      );
      aiReply.value = res;
      return res;
    } catch (err) {
      aiError.value = err;
      aiReply.value = {
        reply: "AI 助手暂时不可用，请稍后再试。",
        route: { action: "none" },
      };
      return aiReply.value;
    } finally {
      aiStreaming.value = false;
    }
  }

  return {
    list,
    detail,
    aiReply,
    aiStreaming,
    aiError,
    keyword,
    isLoading,
    error,
    total,
    page,
    size,
    fetchList,
    fetchAiReply,
  };
});
