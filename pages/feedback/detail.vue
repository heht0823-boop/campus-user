<template>
  <view class="">
    <!-- 加载状态 -->
    <view v-if="feedbackStore.isLoading" class="">
      <text class="">加载中...</text>
    </view>

    <view v-else class="">
      <!-- 反馈信息卡片 -->
      <view class="">
        <view class="">
          <text class="">{{
            feedbackStore.feedbackDetail?.title || "加载中"
          }}</text>
          <text
            :class=""
          >
            {{
              feedbackStore.feedbackDetail?.status === "replied"
                ? "已回复"
                : "待处理"
            }}
          </text>
        </view>
        <view class=""></view>
        <text class="">{{
          feedbackStore.feedbackDetail?.content || "加载中"
        }}</text>
        <view class="">
          <text
            >提交时间：{{
              feedbackStore.feedbackDetail?.created_at || "加载中"
            }}</text
          >
        </view>
      </view>

      <!-- 管理员回复（有则展示，无则隐藏） -->
      <view
        class=""
        v-if="feedbackStore.feedbackDetail?.admin_reply"
      >
        <text class="">官方回复</text>
        <view class=""></view>
        <text class="">{{
          feedbackStore.feedbackDetail?.admin_reply
        }}</text>
        <view class="">
          <text
            >回复时间：{{
              feedbackStore.feedbackDetail?.reply_time || "加载中"
            }}</text
          >
        </view>
      </view>

      <!-- 无回复提示 -->
      <view
        class=""
        v-else
      >
        <text class=""
          >暂无回复，请耐心等待</text
        >
      </view>
    </view>
  </view>
</template>

<script setup>
import { onLoad } from "@dcloudio/uni-app";
import { useFeedbackStore } from "@/store/feedback";

// 反馈 store
const feedbackStore = useFeedbackStore();

// 页面加载时获取数据
onLoad((options) => {
  const id = options.id;
  if (id) {
    feedbackStore.fetchFeedbackDetail(id);
  }
});
</script>

<style scoped>

@import "@/styles/variables.scss";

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
    color: $text-primary;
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
