<template>
  <view class="flex flex-col items-center py-100 text-secondary">
    <image src="/static/icons/empty.png" class="w-120 h-120" mode="aspectFit" />
    <view class="text-base mt-20 text-secondary">{{ content }}</view>
  </view>
</template>

<script setup>
const props = defineProps({
  content: {
    type: String,
    default: "暂无数据",
  },
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

/* 页面个性化样式 */
.py-100 {
  padding-top: 100rpx;
  padding-bottom: 100rpx;
}

.text-secondary {
  color: $text-secondary;
}

.w-120 {
  width: 120rpx;
}

.h-120 {
  height: 120rpx;
}

.text-base {
  font-size: $font-size-base;
}

.mt-20 {
  margin-top: 20rpx;
}
</style>
