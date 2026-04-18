<template>
  <view class="favorites-page">
    <!-- 顶部导航栏 -->
    <view class="favorites-page__header">
      <view class="favorites-page__back" @click="goBack">
        <image
          src="/static/icons/arrow-left.png"
          class="favorites-page__back-icon"
        ></image>
      </view>
      <text class="favorites-page__title">我的收藏</text>
      <view class="favorites-page__header-right"></view>
    </view>

    <!-- 分类标签 -->
    <view class="favorites-page__tabs">
      <view
        v-for="(tab, index) in tabs"
        :key="index"
        class="favorites-page__tab"
        :class="{ 'favorites-page__tab--active': activeTab === index }"
        @click="switchTab(index)"
      >
        <text class="favorites-page__tab-text">{{ tab.name }}</text>
      </view>
    </view>

    <!-- 收藏列表 -->
    <view class="favorites-page__content">
      <view v-if="isLoading" class="favorites-page__loading">
        <text>加载中...</text>
      </view>

      <view v-else-if="collections.length === 0" class="favorites-page__empty">
        <image
          src="/static/icons/empty.png"
          class="favorites-page__empty-icon"
        ></image>
        <text class="favorites-page__empty-text">暂无收藏</text>
      </view>

      <view v-else class="favorites-page__list">
        <view
          v-for="(item, index) in collections"
          :key="item.id || index"
          class="favorites-page__item"
          @click="goToDetail(item)"
        >
          <image
            :src="item.cover || '/static/goods/default.png'"
            class="favorites-page__item-cover"
          ></image>
          <view class="favorites-page__item-info">
            <text class="favorites-page__item-title">{{ item.title }}</text>
            <text class="favorites-page__item-time">{{
              formatTime(item.create_time)
            }}</text>
            <view class="favorites-page__item-footer">
              <text class="favorites-page__item-type">{{
                getTypeText(item.type)
              }}</text>
              <text v-if="item.price > 0" class="favorites-page__item-price"
                >¥{{ item.price }}</text
              >
            </view>
          </view>
          <view class="favorites-page__item-arrow">
            <image
              src="/static/icons/arrow-right.png"
              class="favorites-page__item-arrow-icon"
            ></image>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useUserStore } from "@/store/user";

const userStore = useUserStore();

// 分类标签
const tabs = [
  { name: "全部", type: null },
  { name: "失物招领", type: "lostFound" },
  { name: "二手交易", type: "secondhand" },
  { name: "跑腿服务", type: "errand" },
];

const activeTab = ref(0);

// 页面加载时获取收藏列表
onMounted(async () => {
  await fetchCollections();
});

// 获取收藏列表
const fetchCollections = async () => {
  const type = tabs[activeTab.value].type;
  await userStore.fetchCollections({ type });
};

// 切换标签
const switchTab = async (index) => {
  activeTab.value = index;
  await fetchCollections();
};

// 获取类型文本
const getTypeText = (type) => {
  switch (type) {
    case "lostFound":
      return "失物招领";
    case "secondhand":
      return "二手交易";
    case "errand":
      return "跑腿服务";
    default:
      return "其他";
  }
};

// 格式化时间
const formatTime = (time) => {
  if (!time) return "";
  const date = new Date(time);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

// 返回上一页
const goBack = () => {
  uni.navigateBack();
};

// 跳转到详情页
const goToDetail = (item) => {
  let url = "";
  switch (item.type) {
    case "lostFound":
      url = `/pages/lost/detail?id=${item.target_id}`;
      break;
    case "secondhand":
      url = `/pages/secondhand/detail?id=${item.target_id}`;
      break;
    case "errand":
      url = `/pages/errand/detail?id=${item.target_id}`;
      break;
  }
  if (url) uni.navigateTo({ url });
};

// 从store获取数据
const { collections, isLoading } = userStore;
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.favorites-page {
  min-height: 100vh;
  background-color: $bg-page;

  /* 顶部导航栏 */
  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: $spacing-20 $spacing-24;
    background-color: $bg-white;
    border-bottom: $border-width solid $border-light;
    position: sticky;
    top: 0;
    z-index: 10;
  }

  &__back {
    width: 44rpx;
    height: 44rpx;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__back-icon {
    width: 32rpx;
    height: 32rpx;
  }

  &__title {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
  }

  &__header-right {
    width: 44rpx;
  }

  /* 分类标签 */
  &__tabs {
    display: flex;
    background-color: $bg-white;
    border-bottom: $border-width solid $border-light;
    padding: 0 $spacing-24;
  }

  &__tab {
    flex: 1;
    padding: $spacing-20 0;
    text-align: center;
    position: relative;

    &--active {
      .favorites-page__tab-text {
        color: $primary;
        font-weight: $font-weight-medium;
      }

      &::after {
        content: "";
        position: absolute;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
        width: $spacing-24;
        height: 4rpx;
        background-color: $primary;
        border-radius: 2rpx;
      }
    }
  }

  &__tab-text {
    font-size: $font-size-base;
    color: $text-secondary;
    transition: $transition-base;
  }

  /* 内容区域 */
  &__content {
    padding: $spacing-16;
  }

  /* 加载中 */
  &__loading {
    padding: $spacing-64 0;
    text-align: center;
    color: $text-secondary;
  }

  /* 空状态 */
  &__empty {
    padding: $spacing-96 0;
    text-align: center;
  }

  &__empty-icon {
    width: 160rpx;
    height: 160rpx;
    margin-bottom: $spacing-32;
    opacity: 0.5;
  }

  &__empty-text {
    font-size: $font-size-base;
    color: $text-secondary;
  }

  /* 收藏列表 */
  &__list {
    display: flex;
    flex-direction: column;
    gap: $spacing-16;
  }

  /* 收藏项 */
  &__item {
    display: flex;
    align-items: center;
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    padding: $spacing-20;
    box-shadow: $shadow-sm;
  }

  &__item-cover {
    width: 120rpx;
    height: 120rpx;
    border-radius: $border-radius-md;
    margin-right: $spacing-20;
  }

  &__item-info {
    flex: 1;
    min-width: 0;
  }

  &__item-title {
    font-size: $font-size-base;
    color: $text-primary;
    margin-bottom: $spacing-8;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  &__item-time {
    font-size: $font-size-xs;
    color: $text-placeholder;
    margin-bottom: $spacing-12;
  }

  &__item-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__item-type {
    font-size: $font-size-sm;
    color: $text-secondary;
  }

  &__item-price {
    font-size: $font-size-base;
    color: $text-error;
    font-weight: $font-weight-medium;
  }

  &__item-arrow {
    margin-left: $spacing-16;
  }

  &__item-arrow-icon {
    width: 24rpx;
    height: 24rpx;
    opacity: 0.5;
  }
}
</style>
