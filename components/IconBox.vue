<template>
  <view class="icon-box flex-center" :class="[`icon-box--${tone}`]">
    <image class="icon-box__image" :src="src" mode="aspectFit" />
  </view>
</template>

<script setup>
defineProps({
  src: {
    type: String,
    default: "",
  },
  tone: {
    type: String,
    default: "blue",
  },
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 88rpx;
  height: 88rpx;
  border-radius: $radius-xl;
  background: $surface_container_low;

  &__image {
    width: 48rpx;
    height: 48rpx;
  }

  &__glyph {
    color: $primary;
    font-size: $font-size-xl-rpx;
    line-height: 1;
  }

  &--green {
    background: $bg-success;
  }

  &--red {
    background: $bg-warning;
  }
}
</style>
