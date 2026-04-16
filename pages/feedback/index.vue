<template>
  <view class="feedback-page">
    <!-- 顶部标签栏 -->
    <view class="feedback-page__tab-header">
      <view
        class="feedback-page__tab-item"
        :class="{ 'feedback-page__tab-item--active': activeTab === 0 }"
        @click="switchTab(0)"
      >
        <text class="feedback-page__tab-text">全部反馈</text>
        <view
          v-if="activeTab === 0"
          class="feedback-page__tab-indicator"
        ></view>
      </view>
      <view
        class="feedback-page__tab-item"
        :class="{ 'feedback-page__tab-item--active': activeTab === 1 }"
        @click="switchTab(1)"
      >
        <text class="feedback-page__tab-text">我的反馈</text>
        <view
          v-if="activeTab === 1"
          class="feedback-page__tab-indicator"
        ></view>
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="feedbackStore.isLoading" class="feedback-page__loading">
      <text class="feedback-page__loading-text">加载中...</text>
    </view>

    <!-- 全部反馈列表 -->
    <view v-else-if="activeTab === 0" class="feedback-page__content">
      <view
        v-for="(item, index) in feedbackStore.feedbackList || []"
        :key="item.id || index"
        class="feedback-page__feedback-item"
        @click="goDetail(item.id)"
      >
        <view class="feedback-page__item-header">
          <text class="feedback-page__item-title">{{ item.title }}</text>
          <text
            :class="
              item.status === 'replied'
                ? 'feedback-page__status-replied'
                : 'feedback-page__status-pending'
            "
          >
            {{ item.status === "replied" ? "已回复" : "待处理" }}
          </text>
        </view>
        <text class="feedback-page__item-content">{{ item.content }}</text>
        <view class="feedback-page__item-footer">
          <text class="feedback-page__item-time">{{
            item.created_at || item.time
          }}</text>
          <text class="feedback-page__item-action">点击查看详情</text>
        </view>
      </view>
      <empty
        v-if="(feedbackStore.feedbackList || []).length === 0"
        content="暂无公开反馈"
      />
    </view>

    <!-- 我的反馈列表 -->
    <view v-else class="feedback-page__content">
      <view
        v-for="(item, index) in feedbackStore.myFeedbackList || []"
        :key="item.id || index"
        class="feedback-page__feedback-item"
        @click="goDetail(item.id)"
      >
        <view class="feedback-page__item-header">
          <text class="feedback-page__item-title">{{ item.title }}</text>
          <text
            :class="
              item.status === 'replied'
                ? 'feedback-page__status-replied'
                : 'feedback-page__status-pending'
            "
          >
            {{ item.status === "replied" ? "已回复" : "待处理" }}
          </text>
        </view>
        <text class="feedback-page__item-content">{{ item.content }}</text>
        <view class="feedback-page__item-footer">
          <text class="feedback-page__item-time">{{
            item.created_at || item.time
          }}</text>
          <text class="feedback-page__item-action">点击查看详情</text>
        </view>
      </view>
      <empty
        v-if="(feedbackStore.myFeedbackList || []).length === 0"
        content="你还未提交任何反馈"
      />
    </view>

    <!-- 固定提交按钮 -->
    <view class="feedback-page__action">
      <view class="feedback-page__submit-btn" @click="goPublish">
        <text>提交反馈</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import empty from "@/components/empty.vue";
import { useFeedbackStore } from "@/store/feedback";

const activeTab = ref(0);
const feedbackStore = useFeedbackStore();

const switchTab = async (tab) => {
  activeTab.value = tab;
  if (tab === 0) {
    await feedbackStore.fetchFeedbackList();
  } else {
    await feedbackStore.fetchMyFeedbackList();
  }
};

const goDetail = (id) => {
  uni.navigateTo({ url: `/pages/feedback/detail?id=${id}` });
};

const goPublish = () => {
  uni.navigateTo({ url: "/pages/feedback/publish" });
};

onMounted(async () => {
  try {
    await feedbackStore.fetchFeedbackList();
  } catch (error) {
    console.error("获取反馈列表失败:", error);
  }
});
</script>

<style scoped lang="scss">
@import "@/styles/variables.scss";

.feedback-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding-bottom: 120rpx;

  &__tab-header {
    display: flex;
    border-bottom: $border-width solid $border-light;
    background-color: $bg-white;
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
  }

  &__tab-text {
    font-size: $font-size-sm;
    color: $text-secondary;
  }

  &__tab-item--active {
    .feedback-page__tab-text {
      color: $primary;
      font-weight: $font-weight-medium;
    }
  }

  &__tab-indicator {
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 40rpx;
    height: 6rpx;
    background-color: $primary;
    border-radius: 3rpx;
  }

  &__loading {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 400rpx;
    color: $text-secondary;
  }

  &__loading-text {
    font-size: $font-size-sm;
  }

  &__content {
    padding: $spacing-16 $spacing-24;
  }

  &__feedback-item {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    padding: $spacing-24;
    margin-bottom: $spacing-16;
    transition: $transition-base;

    &:active {
      box-shadow: $shadow-md;
    }
  }

  &__item-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: $spacing-20;
  }

  &__item-title {
    font-size: $font-size-sm;
    font-weight: $font-weight-medium;
    color: $primary;
    flex: 1;
    margin-right: $spacing-16;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__status-replied {
    font-size: $font-size-xs;
    padding: $spacing-8 $spacing-16;
    background-color: rgba($primary, 0.1);
    color: $primary;
    border-radius: $border-radius-full;
  }

  &__status-pending {
    font-size: $font-size-xs;
    padding: $spacing-8 $spacing-16;
    background-color: $bg-light;
    color: $text-secondary;
    border-radius: $border-radius-full;
  }

  &__item-content {
    font-size: $font-size-xs;
    color: $text-secondary;
    margin-bottom: $spacing-20;
    line-height: 1.5;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }

  &__item-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__item-time {
    font-size: $font-size-xs;
    color: $text-secondary;
  }

  &__item-action {
    font-size: $font-size-xs;
    color: $text-secondary;
  }

  &__action {
    position: fixed;
    bottom: 120rpx;
    left: 0;
    right: 0;
    padding: $spacing-24;
    background-color: $bg-light;
  }

  &__submit-btn {
    background-color: $primary;
    color: $text-white;
    border-radius: $border-radius-lg;
    padding: $spacing-24;
    font-size: $font-size-sm;
    font-weight: $font-weight-medium;
    text-align: center;
    transition: $transition-base;

    &:active {
      opacity: 0.9;
    }
  }
}
</style>
