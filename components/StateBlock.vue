<template>
  <view class="state-block flex-col-center">
    <text v-if="loading" class="state-block__text">{{ loadingText }}</text>
    <template v-else-if="error">
      <text class="state-block__text">{{ errorText }}</text>
      <button class="state-block__button" @tap="$emit('retry')">重试</button>
    </template>
    <text v-else-if="empty" class="state-block__text">{{ emptyText }}</text>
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
  emptyText: {
    type: String,
    default: "暂无数据",
  },
});

defineEmits(["retry"]);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.state-block {
  min-height: 240rpx;
  padding: $spacing-32;

  &__text {
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__button {
    margin-top: $spacing-20;
    padding: 0 $spacing-32;
    height: 64rpx;
    line-height: 64rpx;
    text-align: center;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-sm-rpx;
    box-shadow: $shadow-ambient;
  }
}
</style>
