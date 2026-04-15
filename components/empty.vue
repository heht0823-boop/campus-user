<template>
  <view class="empty">
    <image src="/static/icons/empty.png" class="empty__icon" mode="aspectFit" />
    <view class="empty__text">{{ content }}</view>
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

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding-top: $spacing-120;
  color: $text-secondary;

  &__icon {
    width: $spacing-120;
    height: $spacing-120;
    margin-bottom: $spacing-20;
  }

  &__text {
    font-size: $font-size-base;
    color: $text-secondary;
  }
}
</style>
