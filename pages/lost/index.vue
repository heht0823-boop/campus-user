<template>
  <view class="lost-page">
    <!-- 顶部标签栏 -->
    <view class="lost-page__tab-header">
      <view
        v-for="(item, index) in tabs"
        :key="index"
        class="lost-page__tab-item"
        :class="activeTab === index ? 'lost-page__tab-item--active' : ''"
        @click="switchTab(index)"
      >
        <text class="lost-page__tab-text">{{ item }}</text>
        <view v-if="activeTab === index" class="lost-page__tab-indicator"></view>
      </view>
    </view>

    <!-- 我捡到的 -->
    <view v-if="activeTab === 0" class="lost-page__content-wrap">
      <!-- 加载状态 -->
      <view v-if="lostFoundStore.isLoading" class="lost-page__loading-wrap">
        <text class="lost-page__loading-text">加载中...</text>
      </view>

      <!-- 列表 -->
      <view
        class="lost-page__list-card"
        v-for="item in lostFoundStore.lostFoundList"
        :key="item.id"
        @click="goToDetail(item.id)"
      >
        <view class="lost-page__card-row">
          <!-- 图片预览 -->
          <view v-if="item.images && item.images.length > 0" class="lost-page__card-image">
            <image :src="item.images[0]" mode="aspectFill"></image>
          </view>

          <!-- 内容区域 -->
          <view class="lost-page__card-content">
            <!-- 顶栏 -->
            <view class="lost-page__card-header">
              <view class="lost-page__card-tags">
                <text class="lost-page__tag lost-page__tag--primary">失物招领</text>
                <text class="lost-page__time-text">{{ formatTime(item.time || item.create_time) }}</text>
              </view>
              <view class="lost-page__card-stats">
                <view class="lost-page__stat-item">
                  <image class="lost-page__stat-icon" :src="'/static/icons/eye.png'" mode="aspectFit" />
                  <text class="lost-page__stat-text">{{ item.view_count || 0 }}</text>
                </view>
                <view class="lost-page__stat-item">
                  <image class="lost-page__stat-icon" :src="'/static/icons/comment.png'" mode="aspectFit" />
                  <text class="lost-page__stat-text">{{ item.comment_count || 0 }}</text>
                </view>
                <view class="lost-page__stat-item">
                  <image class="lost-page__stat-icon" :src="'/static/icons/like.png'" mode="aspectFit" />
                  <text class="lost-page__stat-text">{{ item.like_count || 0 }}</text>
                </view>
              </view>
            </view>

            <!-- 标题和状态 -->
            <view class="lost-page__card-title-row">
              <text class="lost-page__card-title">{{ item.title }}</text>
              <text class="lost-page__status-tag" :class="item.status === 1 ? 'lost-page__status-tag--done' : 'lost-page__status-tag--pending'">
                {{ item.status === 0 ? "待认领" : "已认领" }}
              </text>
            </view>

            <!-- 地点和描述 -->
            <text class="lost-page__card-place">地点：{{ item.place }}</text>
            <text class="lost-page__card-desc">{{ item.desc_content || item.desc }}</text>
          </view>
        </view>
      </view>

      <!-- 空数据 -->
      <empty
        v-if="!lostFoundStore.isLoading && lostFoundStore.lostFoundList.length === 0"
        content="暂无捡到的物品"
      />
    </view>

    <!-- 我丢失的 -->
    <view v-if="activeTab === 1" class="lost-page__content-wrap">
      <!-- 加载状态 -->
      <view v-if="lostFoundStore.isLoading" class="lost-page__loading-wrap">
        <text class="lost-page__loading-text">加载中...</text>
      </view>

      <view
        class="lost-page__list-card"
        v-for="item in lostFoundStore.lostFoundList"
        :key="item.id"
        @click="goToDetail(item.id)"
      >
        <view class="lost-page__card-row">
          <!-- 图片预览 -->
          <view v-if="item.images && item.images.length > 0" class="lost-page__card-image">
            <image :src="item.images[0]" mode="aspectFill"></image>
          </view>

          <!-- 内容区域 -->
          <view class="lost-page__card-content">
            <!-- 顶栏 -->
            <view class="lost-page__card-header">
              <view class="lost-page__card-tags">
                <text class="lost-page__tag lost-page__tag--primary">失物招领</text>
                <text class="lost-page__time-text">{{ formatTime(item.time || item.create_time) }}</text>
              </view>
              <view class="lost-page__card-stats">
                <view class="lost-page__stat-item">
                  <image class="lost-page__stat-icon" :src="'/static/icons/eye.png'" mode="aspectFit" />
                  <text class="lost-page__stat-text">{{ item.view_count || 0 }}</text>
                </view>
                <view class="lost-page__stat-item">
                  <image class="lost-page__stat-icon" :src="'/static/icons/comment.png'" mode="aspectFit" />
                  <text class="lost-page__stat-text">{{ item.comment_count || 0 }}</text>
                </view>
                <view class="lost-page__stat-item">
                  <image class="lost-page__stat-icon" :src="'/static/icons/like.png'" mode="aspectFit" />
                  <text class="lost-page__stat-text">{{ item.like_count || 0 }}</text>
                </view>
              </view>
            </view>

            <!-- 标题和状态 -->
            <view class="lost-page__card-title-row">
              <text class="lost-page__card-title">{{ item.title }}</text>
              <text class="lost-page__status-tag" :class="item.status === 1 ? 'lost-page__status-tag--done' : 'lost-page__status-tag--pending'">
                {{ item.status === 0 ? "待认领" : "已认领" }}
              </text>
            </view>

            <!-- 地点和描述 -->
            <text class="lost-page__card-place">地点：{{ item.place }}</text>
            <text class="lost-page__card-desc">{{ item.desc_content || item.desc }}</text>
          </view>
        </view>
      </view>

      <empty
        v-if="!lostFoundStore.isLoading && lostFoundStore.lostFoundList.length === 0"
        content="暂无丢失的物品"
      />
    </view>

    <!-- 发布按钮 -->
    <view class="lost-page__publish-wrap" @click="goToCreateLost">
      <view class="lost-page__publish-btn">
        <image src="/static/icons/add.png" class="lost-page__publish-icon"></image>
        发布失物招领
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import empty from "@/components/empty.vue";
import { useLostFoundStore } from "@/store/lostFound";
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

const lostFoundStore = useLostFoundStore();
const tabs = ref(["我捡到的", "我丢失的"]);
const activeTab = ref(0);

const switchTab = (index) => {
  activeTab.value = index;
  fetchData();
};

const fetchData = async () => {
  if (!requireLogin()) return;
  try {
    const type = activeTab.value === 0 ? 0 : 1;
    await lostFoundStore.fetchLostFoundList({ type, page: 1, size: 10 });
  } catch (error) {
    console.error("获取失物招领列表失败:", error);
    uni.showToast({ title: "获取数据失败", icon: "none" });
  }
};

onMounted(() => {
  fetchData();
});

const goToCreateLost = () => {
  if (!requireLogin()) return;
  uni.navigateTo({ url: "/pages/lost/publish" });
};

const goToDetail = (id) => {
  if (!requireLogin()) return;
  uni.navigateTo({ url: `/pages/lost/detail?id=${id}` });
};
</script>

<style scoped lang="scss">
@import '@/styles/variables.scss';

.lost-page {
  min-height: 100vh;
  background-color: $bg-page;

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

    &--active {
      .lost-page__tab-text {
        color: $primary;
        font-weight: $font-weight-medium;
      }
    }
  }

  &__tab-text {
    font-size: $font-size-sm;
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

  &__loading-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 400rpx;
  }

  &__loading-text {
    color: $text-tertiary;
    font-size: $font-size-sm;
  }

  &__content-wrap {
    padding: $spacing-24;
  }

  &__list-card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    padding: $spacing-24;
    margin-bottom: $spacing-16;
    box-shadow: $shadow-sm;
    border: $border-width solid $border-light;
    transition: background-color $transition-base;

    &:active {
      background-color: $bg-light;
    }
  }

  &__card-row {
    display: flex;
  }

  &__card-image {
    width: 120rpx;
    height: 120rpx;
    border-radius: $border-radius-md;
    overflow: hidden;
    margin-right: $spacing-24;
    flex-shrink: 0;
    box-shadow: $shadow-sm;

    image {
      width: 100%;
      height: 100%;
    }
  }

  &__card-content {
    flex: 1;
    overflow: hidden;
  }

  &__card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-16;
  }

  &__card-tags {
    display: flex;
    align-items: center;
  }

  &__tag {
    font-size: $font-size-xs;
    padding: $spacing-8 $spacing-16;
    border-radius: 32rpx;
    margin-right: $spacing-16;

    &--primary {
      background-color: rgba($primary, 0.1);
      color: $primary;
    }
  }

  &__time-text {
    font-size: $font-size-xs;
    color: $text-tertiary;
  }

  &__card-stats {
    display: flex;
    align-items: center;
  }

  &__stat-item {
    display: flex;
    align-items: center;
    margin-left: $spacing-16;
  }

  &__stat-icon {
    width: 28rpx;
    height: 28rpx;
    margin-right: $spacing-8;
  }

  &__stat-text {
    font-size: $font-size-xs;
    color: $text-tertiary;
  }

  &__card-title-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-16;
  }

  &__card-title {
    font-size: $font-size-sm;
    font-weight: $font-weight-medium;
    color: $primary;
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__status-tag {
    font-size: $font-size-xs;
    padding: $spacing-8 $spacing-16;
    border-radius: 32rpx;
    margin-left: $spacing-16;
    flex-shrink: 0;

    &--pending {
      background-color: $primary;
      color: $text-white;
    }

    &--done {
      background-color: #4caf50;
      color: $text-white;
    }
  }

  &__card-place {
    font-size: $font-size-xs;
    color: $text-tertiary;
    display: block;
    margin-bottom: $spacing-16;
  }

  &__card-desc {
    font-size: $font-size-base;
    color: $text-secondary;
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__publish-wrap {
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
    transition: opacity $transition-base;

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
}
</style>
