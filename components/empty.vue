<template>
  <view class="flex flex-col-center py-120 text-secondary">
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
.py-120 {
  padding-top: $spacing-120;
  padding-bottom: $spacing-120;
}

.w-120 {
  width: $spacing-120;
}

.h-120 {
  height: $spacing-120;
}
</style>
