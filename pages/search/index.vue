<template>
  <view class="page-container search-page">
    <view class="page-header search-page__head" :style="headStyle">
      <view class="search-page__titlebar">
        <button class="search-page__back flex-center" @tap="goBack">
          <image src="/static/icons/arrow_left.png" mode="aspectFit" />
        </button>
        <text>搜索</text>
      </view>

      <view class="search-page__control">
        <view class="search-page__box flex-start">
          <image
            src="/static/icons/search.png"
            class="search-page__icon"
            mode="aspectFit"
          />
          <input
            v-model="keyword"
            class="search-page__input"
            placeholder="寻找课程、失物或跑腿"
            confirm-type="search"
            @focus="handleInputFocus"
            @confirm="submit"
          />
        </view>

        <view class="search-page__mode flex-col-center" @tap="toggleAiMode">
          <view
            class="search-page__mode-switch"
            :class="{ 'search-page__mode-switch--active': aiMode }"
          >
            <image
              :src="aiModeIcon"
              class="search-page__mode-icon"
              mode="aspectFit"
            />
          </view>
          <text>AI 模式</text>
        </view>
      </view>

      <view v-if="showSuggestPanel" class="search-page__suggest-panel">
        <view
          v-for="item in suggestItems"
          :key="`${item.type}-${item.id}-${item.path}`"
          class="search-page__suggest-item"
          @tap="openSuggestion(item)"
        >
          <view class="search-page__suggest-icon flex-center">
            <image :src="suggestIcon(item)" mode="aspectFit" />
          </view>
          <view class="search-page__suggest-copy">
            <view class="search-page__suggest-title">
              <text
                v-for="(part, pi) in highlightParts(item.title)"
                :key="pi"
                :class="{ 'search-page__highlight': part.hit }"
                >{{ part.text }}</text
              >
            </view>
            <text class="search-page__suggest-desc">{{
              item.typeText || item.location || item.description || "相关结果"
            }}</text>
          </view>
          <image
            class="search-page__suggest-arrow"
            src="/static/icons/arrow_right.png"
            mode="aspectFit"
          />
        </view>
      </view>
    </view>

    <view class="page-body search-page__body">
      <view v-if="aiMode" class="search-page__ai">
        <view class="search-page__ai-head flex-start">
          <view
            class="search-page__ai-icon flex-center"
            :class="{ 'search-page__ai-icon--active': searchStore.aiStreaming }"
          >
            <image src="/static/icons/ai_assistant.png" mode="aspectFit" />
          </view>
          <view>
            <text class="search-page__ai-title">{{ aiTitle }}</text>
            <text class="search-page__ai-subtitle">{{ aiSubtitle }}</text>
          </view>
        </view>
        <view
          class="search-page__ai-bubble"
          :class="{
            'search-page__ai-bubble--loading': searchStore.aiStreaming,
          }"
        >
          <text v-if="!searchStore.aiStreaming || hasAiReply">{{
            aiText
          }}</text>
          <view v-else class="search-page__ai-thinking">
            <text class="search-page__ai-thinking-text">AI 正在分析</text>
            <view class="search-page__ai-dots">
              <view class="search-page__ai-dot"></view>
              <view class="search-page__ai-dot"></view>
              <view class="search-page__ai-dot"></view>
            </view>
          </view>
        </view>
        <view
          v-if="hasAiRoute"
          class="search-page__ai-action"
          @tap="runAiAction"
        >
          <view class="search-page__ai-action-icon flex-center">
            <image src="/static/icons/ai_route.png" mode="aspectFit" />
          </view>
          <view class="search-page__ai-action-copy">
            <text class="search-page__ai-action-title">{{
              aiPrimaryText
            }}</text>
            <text class="search-page__ai-action-desc">{{
              aiActionReason
            }}</text>
          </view>
          <image
            class="search-page__ai-action-arrow"
            src="/static/icons/arrow_right.png"
            mode="aspectFit"
          />
        </view>

        <view v-if="aiResources.length" class="search-page__ai-resources">
          <text class="search-page__ai-resources-title">推荐功能</text>
          <view class="search-page__ai-resources-grid">
            <view
              v-for="(res, ri) in aiResources"
              :key="ri"
              class="search-page__ai-resource-chip"
              @tap="goResource(res)"
            >
              <image
                class="search-page__ai-resource-icon"
                :src="res.url"
                mode="aspectFit"
              />
              <text class="search-page__ai-resource-text">{{ res.name }}</text>
            </view>
          </view>
        </view>

        <view v-if="aiSuggestions.length" class="search-page__ai-suggestions">
          <text
            v-for="(hint, hi) in aiSuggestions"
            :key="hi"
            class="search-page__ai-hint"
            @tap="searchHistory(hint)"
            >{{ hint }}</text
          >
        </view>
      </view>

      <view class="search-page__section-head flex-between">
        <text>最近搜索</text>
        <image
          v-if="hasDeleteIcon"
          class="search-page__delete"
          :src="deleteIcon"
          mode="aspectFit"
          @tap="clearHistory"
        />
        <text v-else class="search-page__clear" @tap="clearHistory">清空</text>
      </view>
      <view v-if="historyList.length" class="search-page__history">
        <text
          v-for="item in historyList"
          :key="item"
          @tap="searchHistory(item)"
          >{{ item }}</text
        >
      </view>
      <view v-else class="search-page__empty">暂无搜索历史</view>

      <view class="search-page__section-head">
        <text>热门推荐</text>
      </view>
      <view v-if="hotItems.length" class="search-page__hot">
        <view
          v-for="item in hotItems"
          :key="item.text"
          class="search-page__hot-item flex-col-center"
          @tap="go(item.path)"
        >
          <view class="search-page__hot-icon flex-center">
            <image :src="item.icon" mode="aspectFit" />
          </view>
          <text>{{ item.text }}</text>
        </view>
      </view>
      <view v-else class="search-page__empty">暂无热门推荐</view>

      <view class="search-page__feed-head flex-between">
        <text>全站动态</text>
        <view class="search-page__tabs flex-end">
          <text
            v-for="tab in tabs"
            :key="tab.value"
            :class="{ 'search-page__tab--active': activeTab === tab.value }"
            @tap="activeTab = tab.value"
          >
            {{ tab.text }}
          </text>
        </view>
      </view>

      <StateBlock
        v-if="searchStore.isLoading || searchStore.error"
        :loading="searchStore.isLoading"
        :error="searchStore.error"
        :empty="false"
        @retry="submit"
      />

      <view v-else-if="filteredFeed.length" class="search-page__results">
        <VirtualList
          :list="filteredFeed"
          :item-h="120"
          :height="'calc(100vh - 460rpx)'"
          :loading="searchStore.isLoading"
          :total="searchStore.total"
          :page-size="searchStore.size"
          :render-item="renderCard"
          @loadmore="loadMore"
        />
      </view>
      <view v-else class="search-page__empty search-page__empty--feed"
        >暂无全站动态</view
      >
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted, ref, watch } from "vue";
import { h } from "vue";
import VirtualList from "@/components/VirtualList.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useSearchStore } from "@/store/search";
import { ROUTE_ICON_MAP } from "@/data/knowledge/campusKnowledge";
import {
  getAiUserContext,
  getCurrentPagePath,
  runAiRoute,
  validateIcon,
  validateRoute,
} from "@/utils/aiRoute";
import { getStatusBarHeight } from "@/utils/system";

const HISTORY_KEY = "campus_search_history";
const searchStore = useSearchStore();
const keyword = ref("");
const historyList = ref([]);
const activeTab = ref("all");
const aiMode = ref(false);
const suggestionsVisible = ref(false);
const statusBarHeight = ref(24);
const hasDeleteIcon = false;
const deleteIcon = "/static/icons/" + "delete.png";
let suggestTimer = null;

const tabs = [
  { text: "全部", value: "all" },
  { text: "失物", value: "lost" },
  { text: "跑腿", value: "run" },
];

const hotItems = [
  {
    text: "校园跑腿",
    path: "/pages/life/index",
    icon: "/static/icons/errand.png",
  },
  {
    text: "失物招领",
    path: "/pages/life/index",
    icon: "/static/icons/lost_found.png",
  },
  {
    text: "官方公告",
    path: "/pages/home/updates",
    icon: "/static/icons/announcement.png",
  },
  {
    text: "课表查询",
    path: "/pages/timetable/index",
    icon: "/static/icons/home_timetable.png",
  },
];

const headStyle = computed(() => {
  return `padding-top:${statusBarHeight.value}px;--status-bar-height:${statusBarHeight.value}px;`;
});

const aiModeIcon = computed(() =>
  aiMode.value
    ? "/static/icons/ai_mode_on.png"
    : "/static/icons/ai_mode_off.png",
);
const aiTitle = computed(() =>
  searchStore.aiStreaming ? "AI 智能分析中" : "AI 智能分析",
);
const aiSubtitle = computed(() => {
  if (searchStore.aiStreaming) return "正在根据输入内容生成分析...";
  if (searchStore.aiReply?.reply) return "已完成本次校园信息分析";
  return "输入关键词并回车后为你分析校园信息";
});
const aiText = computed(() => {
  if (searchStore.aiReply?.reply) return searchStore.aiReply.reply;
  return "开启 AI 模式后，输入你想搜索的课程、失物、跑腿或公告，我会帮你整理相关线索。";
});
const hasAiReply = computed(() => Boolean(searchStore.aiReply?.reply));
const hasAiRoute = computed(() => Boolean(searchStore.aiReply?.route?.path));
const aiPrimaryText = computed(
  () => searchStore.aiReply?.ui?.primaryActionText || "前往推荐入口",
);
const aiActionReason = computed(
  () =>
    searchStore.aiReply?.route?.reason ||
    searchStore.aiReply?.ui?.entryLocation ||
    "AI 已为你找到合适入口",
);

const feedSource = computed(() => searchStore.list);
const filteredFeed = computed(() => {
  if (activeTab.value === "all") return feedSource.value;
  return feedSource.value.filter((item) => item.type === activeTab.value);
});

function renderCard(item) {
  return h(
    "view",
    { class: "search-page__result", onClick: () => openResult(item) },
    [
      item.image
        ? h("image", {
            class: "search-page__thumb",
            src: item.image,
            mode: "aspectFill",
          })
        : h(
            "view",
            {
              class: "search-page__thumb search-page__thumb--empty flex-center",
            },
            [h("image", { src: resultIcon(item), mode: "aspectFit" })],
          ),
      h("view", { class: "search-page__content" }, [
        h("view", { class: "search-page__meta flex-start" }, [
          h("text", { class: "search-page__tag" }, item.typeText),
          h("text", {}, formatTime(item.createTime)),
        ]),
        h("text", { class: "search-page__title" }, displayTitle(item.title)),
        h(
          "text",
          { class: "search-page__desc" },
          displayDesc(item.description),
        ),
      ]),
    ],
  );
}

onMounted(() => {
  loadHistory();
  try {
    statusBarHeight.value = getStatusBarHeight(statusBarHeight.value);
  } catch (error) {}
});

async function submit(page = 1, append = false) {
  const nextPage = Number(page) || 1;
  const value = keyword.value.trim();
  if (!value) return;
  suggestionsVisible.value = false;
  if (!append) addHistory(value);
  try {
    const result = await searchStore.fetchList({
      keyword: value,
      page: nextPage,
      pageSize: 10,
      append,
    });
    if (aiMode.value && !append) {
      await searchStore.fetchAiReply(value, {
        currentPath: getCurrentPagePath() || "/pages/search/index",
        searchResults: result.list || [],
        userContext: getAiUserContext(),
      });
    }
  } catch (error) {}
}

async function loadMore() {
  if (searchStore.isLoading) return;
  const totalPages = Math.ceil(searchStore.total / (searchStore.size || 10));
  if (searchStore.page >= totalPages) return;
  await submit(searchStore.page + 1, true);
}

function toggleAiMode() {
  aiMode.value = !aiMode.value;
  if (!aiMode.value) {
    searchStore.aiReply = null;
  }
}

function runAiAction() {
  runAiRoute(searchStore.aiReply);
}

const aiResources = computed(() => {
  const list = searchStore.aiReply?.resources || [];
  const routableIcons = new Set(Object.values(ROUTE_ICON_MAP));
  return list
    .filter((r) => r && routableIcons.has(r.url))
    .map((r) => ({ ...r, url: validateIcon(r.url) }));
});

const aiSuggestions = computed(() => {
  return searchStore.aiReply?.suggestions || [];
});
const suggestItems = computed(() => searchStore.suggestions || []);
const showSuggestPanel = computed(
  () =>
    suggestionsVisible.value &&
    keyword.value.trim() &&
    suggestItems.value.length > 0,
);

watch(
  keyword,
  (value) => {
    const text = String(value || "").trim();
    if (suggestTimer) clearTimeout(suggestTimer);
    if (!text) {
      suggestionsVisible.value = false;
      searchStore.clearSuggestions();
      return;
    }
    suggestionsVisible.value = true;
    suggestTimer = setTimeout(() => {
      searchStore.fetchSuggestions(text);
    }, 220);
  },
);

function goResource(res) {
  if (!res?.url) return;
  const entry = Object.entries(ROUTE_ICON_MAP).find(([, v]) => v === res.url);
  if (entry) {
    const validated = validateRoute({ path: entry[0], action: "navigateTo" });
    if (validated.action !== "none") {
      runAiRoute({ route: validated });
      return;
    }
  }
  uni.showToast({ title: "未找到对应服务", icon: "none" });
}

function loadHistory() {
  try {
    const value = uni.getStorageSync(HISTORY_KEY);
    historyList.value = Array.isArray(value) ? value : [];
  } catch (error) {
    historyList.value = [];
  }
}

function addHistory(value) {
  historyList.value = [
    value,
    ...historyList.value.filter((item) => item !== value),
  ].slice(0, 8);
  uni.setStorageSync(HISTORY_KEY, historyList.value);
}

function clearHistory() {
  historyList.value = [];
  uni.removeStorageSync(HISTORY_KEY);
}

function searchHistory(value) {
  keyword.value = value;
  suggestionsVisible.value = false;
  submit();
}

function handleInputFocus() {
  if (keyword.value.trim() && suggestItems.value.length) {
    suggestionsVisible.value = true;
  }
}

function go(path) {
  const tabPages = [
    "/pages/home/index",
    "/pages/education/index",
    "/pages/life/index",
    "/pages/mine/index",
  ];
  if (tabPages.includes(path)) {
    uni.switchTab({ url: path });
    return;
  }
  uni.navigateTo({ url: path });
}

function buildItemFullPath(path, query = {}) {
  if (!path) return "";
  const params = Object.keys(query || {})
    .filter((key) => query[key] !== undefined && query[key] !== null && query[key] !== "")
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(query[key])}`)
    .join("&");
  return params ? `${path}?${params}` : path;
}

function navigateByResult(item = {}) {
  const fullPath = item.fullPath || buildItemFullPath(item.path, item.query);
  if (!fullPath) {
    uni.showToast({ title: "暂无可跳转入口", icon: "none" });
    return;
  }
  const tabPages = [
    "/pages/home/index",
    "/pages/education/index",
    "/pages/life/index",
    "/pages/mine/index",
  ];
  const pathOnly = fullPath.split("?")[0];
  if (item.action === "switchTab" || tabPages.includes(pathOnly)) {
    uni.switchTab({ url: pathOnly });
    return;
  }
  uni.navigateTo({ url: fullPath });
}

function openResult(item) {
  if (item.path || item.fullPath) {
    navigateByResult(item);
    return;
  }
  if (item.type === "lost") {
    uni.navigateTo({ url: `/pages/life/lost-detail?id=${item.id}` });
  } else if (item.type === "run") {
    uni.navigateTo({ url: `/pages/life/run-detail?id=${item.id}` });
  } else if (item.type === "second") {
    uni.navigateTo({ url: `/pages/life/second-detail?id=${item.id}` });
  } else if (item.type === "course") {
    uni.navigateTo({ url: `/pages/course/detail?id=${item.id}` });
  } else if (item.type === "feedback") {
    uni.navigateTo({ url: `/pages/feedback/detail?id=${item.id}` });
  } else if (item.type === "announcement") {
    uni.navigateTo({ url: `/pages/message/detail?id=${item.id}&source=announcement` });
  } else if (item.type === "notice") {
    uni.navigateTo({ url: `/pages/notice/detail?id=${item.id}` });
  } else {
    uni.showToast({ title: "暂无可跳转入口", icon: "none" });
  }
}

function openSuggestion(item) {
  suggestionsVisible.value = false;
  if (item.path || item.fullPath) {
    navigateByResult(item);
    return;
  }
  keyword.value = item.title || keyword.value;
  submit();
}

function goBack() {
  uni.navigateBack({ delta: 1 });
}

function resultIcon(item) {
  const map = {
    feature: item.icon || "/static/icons/feature_more.png",
    announcement: "/static/icons/announcement.png",
    notice: "/static/icons/class-notice.png",
    lost: "/static/icons/lost_found.png",
    run: "/static/icons/errand.png",
    second: "/static/icons/order.png",
    post: "/static/icons/announcement.png",
    course: "/static/icons/home_timetable.png",
  };
  return map[item.type] || "/static/icons/search.png";
}

function suggestIcon(item) {
  return item.icon || resultIcon(item);
}

function highlightParts(value) {
  const text = String(value || "");
  const key = keyword.value.trim();
  if (!key) return [{ text, hit: false }];
  const index = text.toLowerCase().indexOf(key.toLowerCase());
  if (index < 0) return [{ text, hit: false }];
  return [
    { text: text.slice(0, index), hit: false },
    { text: text.slice(index, index + key.length), hit: true },
    { text: text.slice(index + key.length), hit: false },
  ].filter((item) => item.text);
}

function formatTime(value) {
  if (!value) return "";
  if (String(value).includes("前")) return value;
  return String(value).slice(0, 16).replace("T", " ");
}

function truncate(value, maxLength) {
  const text = String(value || "").trim();
  return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
}

function displayTitle(value) {
  return truncate(value, 30);
}

function displayDesc(value) {
  return truncate(value, 34);
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.search-page {
  min-height: 100vh;
  background: $surface;

  &__head {
    position: relative;
    z-index: 5;
    padding-left: $spacing-32;
    padding-right: $spacing-32;
    padding-bottom: $spacing-16;
  }

  &__titlebar {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 88rpx;
  }

  &__titlebar > text {
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    font-weight: $font-weight-medium;
  }

  &__back {
    position: absolute;
    left: 0;
    top: 0;
    flex-shrink: 0;
    width: 64rpx;
    height: 88rpx;
    border-radius: $radius-full;
    background: transparent;
  }

  &__back image {
    width: 34rpx;
    height: 34rpx;
  }

  &__control {
    display: flex;
    align-items: center;
    margin-top: $spacing-16;
  }

  &__mode {
    flex-shrink: 0;
    width: 136rpx;
    height: 88rpx;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__mode-switch {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    width: 116rpx;
    height: 56rpx;
    padding: 0 $spacing-12;
    border-radius: 32rpx;
    background: $surface_container_high;
    box-sizing: border-box;
  }

  &__mode-switch--active {
    justify-content: flex-end;
    background: rgba(47, 107, 255, 0.14);
  }

  &__mode-icon {
    width: 48rpx;
    height: 48rpx;
  }

  &__box {
    flex: 1;
    height: 88rpx;
    margin-right: $spacing-20;
    padding: 0 $spacing-24;
    border-radius: 44rpx;
    background: $surface_container_high;
  }

  &__icon {
    flex-shrink: 0;
    width: 40rpx;
    height: 40rpx;
    margin-right: $spacing-12;
  }

  &__input {
    flex: 1;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__suggest-panel {
    position: absolute;
    left: $spacing-32;
    right: $spacing-32;
    top: calc(208rpx + var(--status-bar-height, 0px));
    z-index: 20;
    max-height: 560rpx;
    padding: $spacing-12;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 18rpx 48rpx rgba(16, 42, 86, 0.14);
    overflow: hidden;
  }

  &__suggest-item {
    display: flex;
    align-items: center;
    min-height: 92rpx;
    padding: $spacing-14 $spacing-16;
    border-radius: $radius-xl;
  }

  &__suggest-item + &__suggest-item {
    margin-top: $spacing-6;
  }

  &__suggest-icon {
    flex-shrink: 0;
    width: 60rpx;
    height: 60rpx;
    margin-right: $spacing-16;
    border-radius: $radius-lg;
    background: $surface_container_high;
  }

  &__suggest-icon image {
    width: 36rpx;
    height: 36rpx;
  }

  &__suggest-copy {
    flex: 1;
    min-width: 0;
  }

  &__suggest-title {
    color: $text-primary;
    font-size: $font-size-sm-rpx;
    line-height: 1.4;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__highlight {
    color: $primary;
    font-weight: $font-weight-medium;
  }

  &__suggest-desc {
    display: block;
    margin-top: $spacing-6;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__suggest-arrow {
    flex-shrink: 0;
    width: 24rpx;
    height: 24rpx;
    margin-left: $spacing-12;
  }

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-64;
  }

  &__ai {
    padding: $spacing-32;
    border: 2rpx solid $primary;
    border-radius: $radius-2xl;
    background: rgba(245, 249, 253, 0.86);
  }

  &__ai-icon {
    width: 64rpx;
    height: 64rpx;
    margin-right: $spacing-20;
    border-radius: $radius-lg;
    background: $surface_container_high;
  }

  &__ai-icon image {
    width: 40rpx;
    height: 40rpx;
  }

  &__ai-title,
  &__ai-subtitle {
    display: block;
  }

  &__ai-title {
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__ai-subtitle {
    margin-top: $spacing-6;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__ai-bubble {
    margin-top: $spacing-28;
    padding: $spacing-28;
    border-left: 6rpx solid $primary;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__ai-bubble text {
    color: $text-primary;
    font-size: $font-size-sm-rpx;
    line-height: 1.8;
  }

  &__ai-action {
    display: flex;
    align-items: center;
    margin-top: $spacing-20;
    padding: $spacing-24;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
    box-shadow: inset 0 0 0 2rpx rgba(47, 107, 255, 0.1);
  }

  &__ai-action-icon {
    flex-shrink: 0;
    width: 72rpx;
    height: 72rpx;
    margin-right: $spacing-20;
    border-radius: $radius-lg;
    background: $surface_container_high;
  }

  &__ai-action-icon image {
    width: 40rpx;
    height: 40rpx;
  }

  &__ai-action-copy {
    flex: 1;
    min-width: 0;
  }

  &__ai-action-title,
  &__ai-action-desc {
    display: block;
  }

  &__ai-action-title {
    color: $primary;
    font-size: $font-size-sm-rpx;
    font-weight: $font-weight-medium;
  }

  &__ai-action-desc {
    margin-top: $spacing-6;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    line-height: 1.45;
  }

  &__ai-action-arrow {
    flex-shrink: 0;
    width: 28rpx;
    height: 28rpx;
    margin-left: $spacing-16;
  }

  &__ai-icon--active {
    animation: ai-icon-pulse 2s ease-in-out infinite;
  }

  &__ai-bubble--loading {
    border-color: rgba(47, 107, 255, 0.2);
    background: linear-gradient(
      135deg,
      rgba(221, 229, 255, 0.4),
      rgba(238, 242, 255, 0.3)
    );
  }

  &__ai-thinking {
    display: flex;
    align-items: center;
  }

  &__ai-thinking-text {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    margin-right: $spacing-12;
  }

  &__ai-dots {
    display: flex;
    align-items: center;
  }

  &__ai-dot {
    width: 12rpx;
    height: 12rpx;
    margin-right: 8rpx;
    border-radius: $radius-full;
    background: $primary;
    animation: dot-pulse 1.4s ease-in-out infinite;

    &:nth-child(2) {
      animation-delay: 0.2s;
    }

    &:nth-child(3) {
      animation-delay: 0.4s;
      margin-right: 0;
    }
  }

  &__ai-resources {
    margin-top: $spacing-24;
    padding: $spacing-24;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
  }

  &__ai-resources-title {
    display: block;
    margin-bottom: $spacing-16;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__ai-resources-grid {
    display: flex;
    flex-wrap: wrap;
    gap: $spacing-16;
  }

  &__ai-resource-chip {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: $spacing-16 $spacing-20;
    border-radius: $radius-lg;
    background: $surface_container_low;
    min-width: 148rpx;
  }

  &__ai-resource-icon {
    width: 44rpx;
    height: 44rpx;
    margin-bottom: $spacing-8;
  }

  &__ai-resource-text {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__ai-suggestions {
    display: flex;
    flex-wrap: wrap;
    gap: $spacing-12;
    margin-top: $spacing-20;
  }

  &__ai-hint {
    padding: $spacing-10 $spacing-20;
    border-radius: 28rpx;
    background: rgba(47, 107, 255, 0.08);
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__section-head,
  &__feed-head {
    margin-top: $spacing-40;
    margin-bottom: $spacing-24;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    font-weight: $font-weight-medium;
  }

  &__delete {
    width: 32rpx;
    height: 32rpx;
  }

  &__clear {
    color: $primary;
    font-size: $font-size-sm-rpx;
  }

  &__history {
    display: flex;
    flex-wrap: wrap;
    gap: $spacing-20 $spacing-20;
  }

  &__history text {
    max-width: 288rpx;
    height: 64rpx;
    padding: 0 $spacing-28;
    border-radius: 32rpx;
    background: $surface_container_lowest;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 64rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__empty {
    padding: $spacing-24 0;
    color: $text-placeholder;
    font-size: $font-size-sm-rpx;
    text-align: center;
  }

  &__empty--feed {
    padding: $spacing-56 0;
  }

  &__hot {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: $spacing-32;
  }

  &__hot-item {
    height: 220rpx;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 10rpx 32rpx rgba(16, 42, 86, 0.08);
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__hot-icon {
    width: 72rpx;
    height: 72rpx;
    margin-bottom: $spacing-20;
    border-radius: $radius-lg;
    background: $surface_container_low;
  }

  &__hot-icon image {
    width: 44rpx;
    height: 44rpx;
  }

  &__tabs text {
    margin-left: $spacing-28;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    font-weight: $font-weight-normal;
  }

  &__tab--active {
    color: $primary !important;
  }

  &__results {
    padding-top: $spacing-8;
    border-top: $border-width solid $border-light;
  }

  &__result {
    display: flex;
    align-items: center;
    height: 232rpx;
    margin-top: $spacing-32;
    padding: $spacing-32;
    box-sizing: border-box;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 10rpx 32rpx rgba(16, 42, 86, 0.08);
    overflow: hidden;
  }

  &__thumb {
    flex-shrink: 0;
    width: 152rpx;
    height: 152rpx;
    margin-right: $spacing-28;
    border-radius: $radius-lg;
    background: $surface_container;
  }

  &__thumb--empty image {
    width: 60rpx;
    height: 60rpx;
  }

  &__content {
    flex: 1;
    min-width: 0;
    height: 152rpx;
    overflow: hidden;
  }

  &__meta {
    height: 36rpx;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    overflow: hidden;
  }

  &__tag {
    flex-shrink: 0;
    margin-right: $spacing-16;
    padding: $spacing-4 $spacing-12;
    border-radius: $radius-md;
    background: $bg-info;
    color: $primary;
  }

  &__title {
    display: block;
    height: 52rpx;
    margin-top: $spacing-10;
    color: $text-primary;
    font-size: $font-size-base-rpx;
    line-height: 52rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__desc {
    display: block;
    height: 64rpx;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 32rpx;
    overflow: hidden;
  }

  &__more {
    display: block;
    margin-top: $spacing-48;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    text-align: center;
  }
}

@keyframes dot-pulse {
  0%,
  80%,
  100% {
    opacity: 0.3;
    transform: scale(0.8);
  }
  40% {
    opacity: 1;
    transform: scale(1.2);
  }
}

@keyframes ai-icon-pulse {
  0%,
  100% {
    box-shadow: 0 0 0 0 rgba(47, 107, 255, 0.4);
  }
  50% {
    box-shadow: 0 0 0 16rpx rgba(47, 107, 255, 0);
  }
}
</style>
