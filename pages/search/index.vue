<template>
  <view class="search-page">
    <view class="search-page__header">
      <view class="search-page__back-btn" @click="goBack">
        <image src="/static/icons/arrow-left.png" class="search-page__icon-size"></image>
      </view>
      <view class="search-page__input-wrap">
        <image src="/static/icons/search.png" class="search-page__search-icon"></image>
        <input
          class="search-page__search-input"
          v-model="keyword"
          placeholder="搜索校内服务、资讯..."
          @confirm="onSearch"
        />
      </view>
    </view>

    <!-- 搜索结果展示 -->
    <view v-if="hasSearched">
      <!-- 服务 -->
      <view
        v-if="resultData.services && resultData.services.length > 0"
        class="search-page__result-card"
      >
        <text class="search-page__section-title">相关服务</text>
        <view class="search-page__service-grid">
          <view
            class="search-page__service-item"
            v-for="item in resultData.services"
            :key="item.id"
            @click="goToService(item.path)"
          >
            <image :src="getServiceIcon(item.icon)" class="search-page__service-icon"></image>
            <text class="search-page__service-name">{{ item.name }}</text>
          </view>
        </view>
      </view>

      <!-- 公告文章 -->
      <view
        v-if="resultData.articles && resultData.articles.length > 0"
        class="search-page__result-card"
      >
        <view class="search-page__section-header">
          <text class="search-page__section-title">相关公告</text>
          <text class="search-page__more-btn" @click="viewMore('articles')">更多内容</text>
        </view>
        <view class="search-page__article-list">
          <view
            class="search-page__article-item"
            v-for="item in resultData.articles"
            :key="item.id"
            @click="goToArticle(item.id)"
          >
            <text class="search-page__article-title">{{ item.title }}</text>
            <text class="search-page__article-time">{{ item.time }}</text>
          </view>
        </view>
      </view>

      <!-- 失物招领 -->
      <view
        v-if="resultData.lostFound && resultData.lostFound.length > 0"
        class="search-page__result-card"
      >
        <view class="search-page__section-header">
          <text class="search-page__section-title">失物招领</text>
          <text class="search-page__more-btn" @click="viewMore('lostFound')">更多内容</text>
        </view>
        <view class="search-page__article-list">
          <view
            class="search-page__article-item"
            v-for="item in resultData.lostFound"
            :key="item.id"
            @click="goToLostFound(item.id)"
          >
            <text class="search-page__article-title">{{ item.title }}</text>
            <view class="search-page__article-meta">
              <text class="search-page__article-time">{{ item.time }}</text>
              <text class="search-page__article-place">{{ item.place }}</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 跑腿 -->
      <view
        v-if="resultData.errands && resultData.errands.length > 0"
        class="search-page__result-card"
      >
        <view class="search-page__section-header">
          <text class="search-page__section-title">跑腿服务</text>
          <text class="search-page__more-btn" @click="viewMore('errands')">更多内容</text>
        </view>
        <view class="search-page__article-list">
          <view
            class="search-page__article-item"
            v-for="item in resultData.errands"
            :key="item.id"
            @click="goToErrand(item.id)"
          >
            <text class="search-page__article-title">{{ item.title }}</text>
            <view class="search-page__article-meta">
              <text class="search-page__article-time">{{ item.time }} · {{ item.address }}</text>
              <text class="search-page__article-price">¥{{ item.price }}</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 二手市场 -->
      <view
        v-if="resultData.secondhand && resultData.secondhand.length > 0"
        class="search-page__result-card"
      >
        <view class="search-page__section-header">
          <text class="search-page__section-title">二手市场</text>
          <text class="search-page__more-btn" @click="viewMore('secondhand')">更多内容</text>
        </view>
        <view class="search-page__goods-list">
          <view
            class="search-page__goods-item"
            v-for="item in resultData.secondhand"
            :key="item.id"
            @click="goToSecondhand(item.id)"
          >
            <image
              :src="item.cover"
              class="search-page__goods-cover"
              mode="aspectFill"
            ></image>
            <view class="search-page__goods-info">
              <text class="search-page__goods-name">{{ item.name }}</text>
              <view class="search-page__goods-meta">
                <text class="search-page__goods-price">¥{{ item.price }}</text>
                <text class="search-page__goods-time">{{ item.time }}</text>
              </view>
            </view>
          </view>
        </view>
      </view>

      <!-- 无结果提示 -->
      <view v-if="isEmptyResult" class="search-page__empty-wrap">
        <empty content="暂无搜索结果" />
      </view>
    </view>

    <!-- 默认展示：搜索历史 + 推荐 -->
    <view v-else>
      <view class="search-page__result-card">
        <view class="search-page__section-header">
          <text class="search-page__section-title">搜索历史</text>
          <text
            v-if="historyList.length > 0"
            class="search-page__clear-btn"
            @click="clearHistory"
          >清空</text>
        </view>

        <view class="search-page__history-wrap" v-if="historyList.length > 0">
          <text
            class="search-page__history-item"
            v-for="(item, index) in historyList"
            :key="index"
            @click="searchByKeyword(item)"
          >{{ item }}</text>
        </view>
        <empty v-else content="暂无搜索历史" />
      </view>

      <view class="search-page__result-card">
        <text class="search-page__section-title">服务推荐</text>
        <view class="search-page__service-grid">
          <view
            class="search-page__service-item"
            v-for="item in recommendServices"
            :key="item.id"
            @click="goToService(item.path)"
          >
            <image :src="item.icon" class="search-page__service-icon"></image>
            <text class="search-page__service-name">{{ item.name }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import empty from "@/components/empty.vue";
import { useSearchStore } from "@/store/index";

const keyword = ref("");
const historyList = ref([]);
const hasSearched = ref(false);
const resultData = ref({});
const isLoading = ref(false);

// 推荐服务（固定展示）
const recommendServices = ref([
  {
    id: 1,
    name: "课表查询",
    icon: "/static/icons/functionIcon/课表查询.png",
    path: "/pages/education/index",
  },
  {
    id: 2,
    name: "成绩查询",
    icon: "/static/icons/functionIcon/成绩查询.png",
    path: "/pages/score/index",
  },
  {
    id: 3,
    name: "校园卡",
    icon: "/static/icons/functionIcon/校园卡.png",
    path: "/pages/card/index",
  },
  {
    id: 4,
    name: "失物招领",
    icon: "/static/icons/functionIcon/失物招领.png",
    path: "/pages/lost/index",
  },
]);

// 判断搜索结果是否为空
const isEmptyResult = computed(() => {
  const data = resultData.value;
  return (
    !data.services?.length &&
    !data.articles?.length &&
    !data.lostFound?.length &&
    !data.errands?.length &&
    !data.secondhand?.length
  );
});

// 根据服务icon名称获取图标路径
const getServiceIcon = (iconName) => {
  const iconMap = {
    lost: "/static/icons/functionIcon/失物招领.png",
    timetable: "/static/icons/functionIcon/课表查询.png",
    score: "/static/icons/functionIcon/成绩查询.png",
    card: "/static/icons/functionIcon/校园卡.png",
    lostFound: "/static/icons/functionIcon/失物招领.png",
    errand: "/static/icons/functionIcon/跑腿代办.png",
    secondhand: "/static/icons/functionIcon/二手交易.png",
    educateNotice: "/static/icons/functionIcon/教务公告.png",
    feedback: "/static/icons/functionIcon/意见反馈.png",
  };
  return iconMap[iconName] || "/static/icons/default.png";
};

onMounted(() => {
  const history = uni.getStorageSync("searchHistory") || [];
  historyList.value = history;
});

const goBack = () => {
  uni.navigateBack();
};

const onSearch = async () => {
  const key = keyword.value.trim();
  if (!key) {
    uni.showToast({ title: "请输入搜索内容", icon: "none" });
    return;
  }

  saveHistory(key);
  isLoading.value = true;
  hasSearched.value = true;

  try {
    const SearchStore = useSearchStore();
    const res = await SearchStore.search({ keyword: key });

    console.log("搜索结果:", res);
    resultData.value = res;
  } catch (error) {
    console.error("搜索失败:", error);
    uni.showToast({
      title: error.message || "搜索失败",
      icon: "none",
    });
    resultData.value = {};
  } finally {
    isLoading.value = false;
  }
};

const saveHistory = (key) => {
  let history = [...historyList.value];
  history = history.filter((item) => item !== key);
  history.unshift(key);
  if (history.length > 10) history.pop();

  historyList.value = history;
  uni.setStorageSync("searchHistory", history);
};

const searchByKeyword = (key) => {
  keyword.value = key;
  onSearch();
};

const clearHistory = () => {
  uni.showModal({
    title: "提示",
    content: "确定清空搜索历史？",
    success: (res) => {
      if (res.confirm) {
        historyList.value = [];
        uni.removeStorageSync("searchHistory");
        uni.showToast({ title: "已清空", icon: "success" });
      }
    },
  });
};

const goToService = (path) => {
  uni.navigateTo({ url: path });
};

const viewMore = (type) => {
  const pathMap = {
    articles: "/pages/educateNotice/index",
    lostFound: "/pages/lost/index",
    errands: "/pages/errand/index",
    secondhand: "/pages/secondhand/index",
  };
  const path = pathMap[type];
  if (path) {
    uni.navigateTo({ url: path });
  }
};

const goToArticle = (id) => {
  uni.navigateTo({ url: `/pages/educateNotice/detail?id=${id}` });
};

const goToLostFound = (id) => {
  uni.navigateTo({ url: `/pages/lost/detail?id=${id}` });
};

const goToErrand = (id) => {
  uni.navigateTo({ url: `/pages/errand/detail?id=${id}` });
};

const goToSecondhand = (id) => {
  uni.navigateTo({ url: `/pages/secondhand/detail?id=${id}` });
};
</script>

<style scoped lang="scss">
@import '@/styles/variables.scss';

.search-page {
  min-height: 100vh;
  background-color: $bg-page;

  &__header {
    display: flex;
    align-items: center;
    padding: $spacing-20 $spacing-24;
    background-color: $bg-white;
    border-bottom: $border-width solid $border-light;
  }

  &__back-btn {
    width: 60rpx;
    height: 60rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  &__input-wrap {
    flex: 1;
    display: flex;
    align-items: center;
    background-color: $bg-light;
    border-radius: 32rpx;
    padding: $spacing-16 $spacing-24;
    margin-left: $spacing-20;
  }

  &__search-icon {
    width: 32rpx;
    height: 32rpx;
    margin-right: $spacing-16;
    flex-shrink: 0;
  }

  &__search-input {
    flex: 1;
    font-size: $font-size-sm;
    color: $text-primary;
  }

  &__result-card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    padding: $spacing-24;
    margin: $spacing-20;
    box-shadow: $shadow-sm;
  }

  &__section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-20;
  }

  &__section-title {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $primary;
  }

  &__more-btn {
    font-size: $font-size-xs;
    color: $text-tertiary;
  }

  &__clear-btn {
    font-size: $font-size-xs;
    color: $danger;
  }

  &__service-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
    margin-top: $spacing-20;
  }

  &__service-item {
    width: 25%;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: $spacing-24;
  }

  &__service-icon {
    width: 64rpx;
    height: 64rpx;
  }

  &__service-name {
    font-size: $font-size-xs;
    color: $text-tertiary;
    margin-top: $spacing-8;
  }

  &__article-list {
    display: flex;
    flex-direction: column;
  }

  &__article-item {
    display: flex;
    flex-direction: column;
    padding-bottom: $spacing-24;
    margin-bottom: $spacing-24;
    border-bottom: $border-width solid $border-light;

    &:last-child {
      border-bottom: none;
      margin-bottom: 0;
      padding-bottom: 0;
    }
  }

  &__article-title {
    font-size: $font-size-sm;
    color: $primary;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__article-time {
    font-size: $font-size-xs;
    color: $text-tertiary;
    margin-top: $spacing-8;
  }

  &__article-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: $spacing-8;
  }

  &__article-place {
    font-size: $font-size-xs;
    color: $text-tertiary;
    margin-left: $spacing-20;
  }

  &__article-price {
    font-size: $font-size-sm;
    color: $primary;
    font-weight: $font-weight-medium;
  }

  &__goods-list {
    display: flex;
    flex-direction: column;
  }

  &__goods-item {
    display: flex;
    padding-bottom: $spacing-24;
    margin-bottom: $spacing-24;
    border-bottom: $border-width solid $border-light;

    &:last-child {
      border-bottom: none;
      margin-bottom: 0;
      padding-bottom: 0;
    }
  }

  &__goods-cover {
    width: 120rpx;
    height: 120rpx;
    border-radius: $border-radius-sm;
    margin-right: $spacing-20;
    flex-shrink: 0;
    box-shadow: $shadow-sm;
  }

  &__goods-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
  }

  &__goods-name {
    font-size: $font-size-sm;
    color: $primary;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__goods-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: $spacing-8;
  }

  &__goods-price {
    font-size: $font-size-sm;
    color: $primary;
    font-weight: $font-weight-medium;
  }

  &__goods-time {
    font-size: $font-size-xs;
    color: $text-tertiary;
  }

  &__history-wrap {
    display: flex;
    flex-wrap: wrap;
    margin-top: $spacing-20;
  }

  &__history-item {
    font-size: $font-size-xs;
    color: $text-tertiary;
    background-color: $bg-light;
    border-radius: 32rpx;
    padding: $spacing-12 $spacing-24;
    margin-right: $spacing-16;
    margin-bottom: $spacing-16;
  }

  &__empty-wrap {
    padding: $spacing-48;
  }
}
</style>
