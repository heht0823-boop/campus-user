<template>
  <view class="icon-box flex-center" :class="[`icon-box--${tone}`]">
    <image v-if="src" class="icon-box__image" :src="src" mode="aspectFit" />
    <text v-else class="icon-box__glyph">{{ glyph }}</text>
  </view>
</template>

<script setup>
defineProps({
  src: {
    type: String,
    default: "",
  },
  glyph: {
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
  background: $primary-tint;
  flex-shrink: 0;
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

  &--amber {
    background: $bg-warning;
  }

  &--violet {
    background: #f3f0ff;
  }

  &--red {
    background: $bg-error;
  }
}
</style>
