<template>
  <view class="errand-page">
    <!-- 顶部标签栏 -->
    <view class="errand-page__tab-header">
      <view
        v-for="(item, index) in tabs"
        :key="index"
        class="errand-page__tab-item"
        :class="{ 'errand-page__tab-item--active': activeTab === index }"
        @click="switchTab(index)"
      >
        <text class="errand-page__tab-text">{{ item }}</text>
        <view v-if="activeTab === index" class="errand-page__tab-indicator"></view>
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="errandStore.isLoading" class="errand-page__loading">
      <text class="errand-page__loading-text">加载中...</text>
    </view>

    <!-- 全部订单 -->
    <view v-else-if="activeTab === 0" class="errand-page__content">
      <view
        class="errand-page__card"
        v-for="item in errandStore.errandList"
        :key="item.id"
        @click="goToErrandDetail(item.id)"
      >
        <!-- 顶栏 -->
        <view class="errand-page__card-header">
          <view class="errand-page__card-tags">
            <text class="errand-page__tag errand-page__tag--primary">校园跑腿</text>
            <text class="errand-page__time-text">{{ formatTime(item.time || item.create_time) }}</text>
          </view>
          <text
            class="errand-page__status-tag"
            :class="{
              'errand-page__status-tag--pending': item.status === 'pending',
              'errand-page__status-tag--ongoing': item.status === 'accepted',
              'errand-page__status-tag--done': item.status === 'completed' || item.status === 'cancelled',
            }"
          >
            {{ item.status === "pending" ? "待接单" : item.status === "accepted" ? "进行中" : "已完成" }}
          </text>
        </view>

        <!-- 标题和地址 -->
        <text class="errand-page__card-title">{{ item.title }}</text>
        <text class="errand-page__card-address">地址：{{ item.address }}</text>

        <!-- 酬金和箭头 -->
        <view class="errand-page__card-footer">
          <text class="errand-page__card-price">酬金：¥{{ item.price }}</text>
          <image class="errand-page__arrow-icon" src="/static/icons/arrow-right.png" mode="aspectFit"></image>
        </view>
      </view>

      <empty v-if="errandStore.errandList.length === 0" content="暂无跑腿订单" class="errand-page__empty" />
    </view>

    <!-- 我的发布 -->
    <view v-else-if="activeTab === 1" class="errand-page__content">
      <view
        class="errand-page__card"
        v-for="item in errandStore.errandList"
        :key="item.id"
        @click="goToErrandDetail(item.id)"
      >
        <!-- 顶栏 -->
        <view class="errand-page__card-header">
          <view class="errand-page__card-tags">
            <text class="errand-page__tag errand-page__tag--primary">校园跑腿</text>
            <text class="errand-page__time-text">{{ formatTime(item.time || item.create_time) }}</text>
          </view>
          <text
            class="errand-page__status-tag"
            :class="{
              'errand-page__status-tag--pending': item.status === 'pending',
              'errand-page__status-tag--ongoing': item.status === 'accepted',
              'errand-page__status-tag--done': item.status === 'completed' || item.status === 'cancelled',
            }"
          >
            {{ item.status === "pending" ? "待接单" : item.status === "accepted" ? "进行中" : "已完成" }}
          </text>
        </view>

        <!-- 标题和地址 -->
        <text class="errand-page__card-title">{{ item.title }}</text>
        <text class="errand-page__card-address">地址：{{ item.address }}</text>

        <!-- 酬金和箭头 -->
        <view class="errand-page__card-footer">
          <text class="errand-page__card-price">酬金：¥{{ item.price }}</text>
          <image class="errand-page__arrow-icon" src="/static/icons/arrow-right.png" mode="aspectFit"></image>
        </view>
      </view>

      <empty v-if="errandStore.errandList.length === 0" content="暂无发布订单" class="errand-page__empty" />
    </view>

    <!-- 发布按钮 -->
    <view class="errand-page__publish">
      <view class="errand-page__publish-btn" @click="goToPublish">
        <image src="/static/icons/add.png" class="errand-page__publish-icon"></image>
        发布跑腿代办
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import empty from "@/components/empty.vue";
import { useErrandStore } from "@/store/errand";
import { requireLogin } from "@/utils/auth";

const formatTime = (timeStr) => {
  if (!timeStr) return "";
  const date = new Date(timeStr);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const itemDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");

  if (itemDate.getTime() === today.getTime()) {
    return `今天 ${hours}:${minutes}`;
  } else if (itemDate.getTime() === yesterday.getTime()) {
    return `昨天 ${hours}:${minutes}`;
  } else {
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const day = date.getDate().toString().padStart(2, "0");
    return `${month}-${day} ${hours}:${minutes}`;
  }
};

const errandStore = useErrandStore();
const tabs = ref(["全部订单", "我的发布"]);
const activeTab = ref(0);

const switchTab = (index) => {
  activeTab.value = index;
};

watch(activeTab, async () => {
  await fetchData();
});

const fetchData = async () => {
  if (!requireLogin()) return;
  try {
    if (activeTab.value === 0) {
      await errandStore.fetchErrandList({ page: 1, size: 10 });
    } else {
      await errandStore.getMyPublish({ page: 1, size: 10 });
    }
  } catch (error) {
    console.error("获取跑腿订单数据失败:", error);
    uni.showToast({ title: "获取数据失败", icon: "none" });
  }
};

onMounted(() => {
  fetchData();
});

const goToPublish = () => {
  if (!requireLogin()) return;
  uni.navigateTo({ url: "/pages/errand/publish" });
};

const goToErrandDetail = (id) => {
  uni.navigateTo({ url: `/pages/errand/detail?id=${id}` });
};
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.errand-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding-bottom: 96rpx;

  &__tab-header {
    display: flex;
    background-color: $bg-white;
    border-bottom: $border-width solid $border-light;
    position: sticky;
    top: 0;
    z-index: 10;
  }

  &__tab-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: $spacing-20 0;
    position: relative;
    transition: $transition-base;

    &--active {
      .errand-page__tab-text {
        color: $primary;
        font-weight: $font-weight-medium;
      }
    }
  }

  &__tab-text {
    font-size: $font-size-base;
    color: $text-secondary;
  }

  &__tab-indicator {
    width: 40rpx;
    height: 6rpx;
    background-color: $primary;
    border-radius: 3rpx;
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
  }

  &__loading {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 400rpx;

    &-text {
      color: $text-tertiary;
      font-size: $font-size-base;
    }
  }

  &__content {
    padding: $spacing-24;
  }

  &__card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    padding: $spacing-24;
    margin-bottom: $spacing-16;
    box-shadow: $shadow-sm;
    border: $border-width solid $border-light;
    transition: $transition-base;

    &:active {
      background-color: $bg-gray;
    }

    &-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: $spacing-16;
    }

    &-tags {
      display: flex;
      align-items: center;
    }

    &-title {
      font-size: $font-size-base;
      font-weight: $font-weight-medium;
      color: $primary;
      display: block;
      margin-bottom: $spacing-16;
    }

    &-address {
      font-size: $font-size-sm;
      color: $text-tertiary;
      display: block;
      margin-bottom: $spacing-16;
    }

    &-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: $spacing-8;
    }

    &-price {
      font-size: $font-size-base;
      font-weight: $font-weight-bold;
      color: $primary;
    }
  }

  &__tag {
    font-size: $font-size-sm;
    padding: $spacing-8 $spacing-16;
    border-radius: $border-radius-full;
    margin-right: $spacing-16;

    &--primary {
      background-color: rgba($primary, 0.1);
      color: $primary;
    }
  }

  &__time-text {
    font-size: $font-size-sm;
    color: $text-tertiary;
  }

  &__status-tag {
    font-size: $font-size-sm;
    padding: $spacing-8 $spacing-16;
    border-radius: $border-radius-full;
    color: $text-white;

    &--pending {
      background-color: $warning;
    }

    &--ongoing {
      background-color: $primary;
    }

    &--done {
      background-color: $success;
    }
  }

  &__arrow-icon {
    width: 28rpx;
    height: 28rpx;
  }

  &__publish {
    padding: $spacing-24;
  }

  &__publish-btn {
    background-color: $primary;
    border-radius: $border-radius-lg;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: $spacing-24;
    color: $text-white;
    font-size: $font-size-lg;
    font-weight: $font-weight-medium;
    transition: $transition-base;

    &:active {
      opacity: 0.9;
    }
  }

  &__publish-icon {
    width: 40rpx;
    height: 40rpx;
    margin-right: $spacing-20;
    filter: brightness(0) invert(1);
  }

  &__empty {
    padding: $spacing-40;
  }
}
</style>
