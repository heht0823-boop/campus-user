<template>
  <view class="feedback-detail-page">
    <!-- 加载状态 -->
    <view v-if="feedbackStore.isLoading" class="feedback-detail-page__loading">
      <text class="feedback-detail-page__loading-text">加载中...</text>
    </view>

    <view v-else class="feedback-detail-page__content">
      <!-- 反馈信息卡片 -->
      <view class="feedback-detail-page__card">
        <view class="feedback-detail-page__header">
          <text class="feedback-detail-page__title">{{
            feedbackStore.feedbackDetail?.title || "加载中"
          }}</text>
          <text
            :class="
              feedbackStore.feedbackDetail?.status === 'replied'
                ? 'feedback-detail-page__status--replied'
                : 'feedback-detail-page__status--pending'
            "
          >
            {{
              feedbackStore.feedbackDetail?.status === "replied"
                ? "已回复"
                : "待处理"
            }}
          </text>
        </view>
        <view class="feedback-detail-page__divider"></view>
        <text class="feedback-detail-page__content-text">{{
          feedbackStore.feedbackDetail?.content || "加载中"
        }}</text>
        <view class="feedback-detail-page__meta">
          <text
            >提交时间：{{
              feedbackStore.feedbackDetail?.created_at || "加载中"
            }}</text
          >
        </view>
      </view>

      <!-- 管理员回复（有则展示，无则隐藏） -->
      <view
        class="feedback-detail-page__card feedback-detail-page__card--reply"
        v-if="feedbackStore.feedbackDetail?.admin_reply"
      >
        <text class="feedback-detail-page__reply-title">官方回复</text>
        <view class="feedback-detail-page__divider"></view>
        <text class="feedback-detail-page__content-text">{{
          feedbackStore.feedbackDetail?.admin_reply
        }}</text>
        <view class="feedback-detail-page__meta">
          <text
            >回复时间：{{
              feedbackStore.feedbackDetail?.reply_time || "加载中"
            }}</text
          >
        </view>
      </view>

      <!-- 无回复提示 -->
      <view
        class="feedback-detail-page__card feedback-detail-page__card--empty"
        v-else
      >
        <text class="feedback-detail-page__empty-text"
          >暂无回复，请耐心等待</text
        >
      </view>
    </view>
  </view>
</template>

<script setup>
import { onMounted } from "vue";
import { useFeedbackStore } from "@/store/feedback";

// 反馈 store
const feedbackStore = useFeedbackStore();

// 页面加载时获取数据
onMounted(async () => {
  try {
    const feedbackId = uni.getLaunchOptionsSync().query.id;
    if (feedbackId) {
      await feedbackStore.fetchFeedbackDetail(feedbackId);
    }
  } catch (error) {
    console.error("获取反馈详情失败:", error);
  }
});
</script>

<style scoped lang="scss">
@import "@/styles/variables.scss";

.feedback-detail-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding: $spacing-24;

  &__loading {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 100rpx;

    &-text {
      color: $text-secondary;
      font-size: $font-size-base;
    }
  }

  &__content {
    padding-bottom: $spacing-32;
  }

  &__card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    padding: $spacing-24;
    margin-bottom: $spacing-20;

    &--reply {
      border-left: 4rpx solid $primary;
    }

    &--empty {
      text-align: center;
      padding: $spacing-40;
    }
  }

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: $spacing-20;
  }

  &__title {
    font-size: $font-size-lg;
    font-weight: $font-weight-medium;
    color: $text-primary;
    flex: 1;
    margin-right: $spacing-16;
  }

  &__status--replied {
    font-size: $font-size-sm;
    padding: $spacing-8 $spacing-16;
    background-color: rgba($primary, 0.1);
    color: $primary;
    border-radius: $border-radius-full;
  }

  &__status--pending {
    font-size: $font-size-sm;
    padding: $spacing-8 $spacing-16;
    background-color: $bg-gray;
    color: $text-secondary;
    border-radius: $border-radius-full;
  }

  &__divider {
    height: $border-width;
    background-color: $border-light;
    margin: $spacing-20 0;
  }

  &__content-text {
    font-size: $font-size-base;
    color: $text-content;
    line-height: $line-height-base;
    margin-bottom: $spacing-32;
  }

  &__meta {
    text-align: right;
    font-size: $font-size-xs;
    color: $text-tip;
  }

  &__reply-title {
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    color: $primary;
    margin-bottom: $spacing-20;
  }

  &__empty-text {
    font-size: $font-size-base;
    color: $text-desc;
  }
}
</style>
