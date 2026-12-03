<template>
  <view v-if="loading || error || empty" class="state-block">
    <view v-if="loading" class="state-block__spinner" aria-hidden="true"></view>
    <view v-else-if="error" class="state-block__mark" aria-hidden="true">!</view>
    <view v-else-if="empty" class="state-block__mark state-block__mark--empty" aria-hidden="true">—</view>
    <text v-if="loading" class="state-block__text">{{ loadingText }}</text>
    <template v-else-if="error">
      <text class="state-block__text">{{ errorText }}</text>
      <text class="state-block__detail">{{ errorDetail }}</text>
      <button class="state-block__button" @tap="$emit('retry')">重试</button>
    </template>
    <template v-else-if="empty">
      <text class="state-block__text">{{ emptyText }}</text>
      <text v-if="emptyDetail" class="state-block__detail">{{ emptyDetail }}</text>
      <button v-if="emptyActionText" class="state-block__button" @tap="$emit('emptyAction')">{{ emptyActionText }}</button>
    </template>
  </view>
</template>

<script setup>
defineProps({
  loading: {
    type: Boolean,
    default: false,
  },
  error: {
    type: [Object, String, Boolean],
    default: null,
  },
  empty: {
    type: Boolean,
    default: false,
  },
  loadingText: {
    type: String,
    default: "加载中...",
  },
  errorText: {
    type: String,
    default: "数据加载失败",
  },
  errorDetail: {
    type: String,
    default: "数据暂时无法获取，请重试",
  },
  emptyText: {
    type: String,
    default: "暂无数据",
  },
  emptyDetail: {
    type: String,
    default: "当前没有可展示的数据",
  },
  emptyActionText: {
    type: String,
    default: "",
  },
});

defineEmits(["retry", "emptyAction"]);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.state-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 280rpx;
  padding: $spacing-40 $spacing-32;
  text-align: center;
  border-radius: 32rpx;
  background: $bg-card;
  box-shadow: $shadow-sm;

  &__spinner {
    width: 56rpx;
    height: 56rpx;
    margin-bottom: $spacing-20;
    border: 3rpx solid rgba(47, 107, 255, 0.14);
    border-top-color: $primary;
    border-radius: 50%;
    animation: state-spin .8s linear infinite;
  }

  &__mark {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 96rpx;
    height: 96rpx;
    margin-bottom: $spacing-20;
    border-radius: 50%;
    background: $primary-tint;
    color: $primary;
    font-size: $font-size-xl-rpx;
    font-weight: 600;
    box-shadow: inset 0 0 0 6rpx rgba(255, 255, 255, 0.7);
  }

  &__mark--empty {
    background: $surface_container_low;
    color: $text-placeholder;
  }

  &__text {
    color: $text-primary;
    font-size: $font-size-sm-rpx;
    font-weight: $font-weight-medium;
  }

  &__detail {
    margin-top: $spacing-8;
    color: $text-placeholder;
    font-size: $font-size-xs-rpx;
    line-height: 1.5;
  }

  &__button {
    margin-top: $spacing-24;
    padding: 0 $spacing-32;
    min-height: 72rpx;
    line-height: 1.4;
    text-align: center;
    border-radius: $radius-pill;
    background: $primary-tint;
    color: $primary;
    font-size: $font-size-sm-rpx;
    font-weight: $font-weight-medium;
  }
}
@keyframes state-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) {
  .state-block__spinner { animation: none; }
}
</style>
