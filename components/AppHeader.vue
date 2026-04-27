<template>
  <view class="app-header flex-between">
    <view class="app-header__side flex-start" @tap="handleBack">
      <text v-if="showBack" class="app-header__icon">‹</text>
      <image v-else-if="icon" class="app-header__logo" :src="icon" mode="aspectFill" />
    </view>
    <text class="app-header__title ellipsis">{{ title }}</text>
    <view class="app-header__side flex-end">
      <slot name="right">
        <text v-if="rightText" class="app-header__right-text">{{ rightText }}</text>
      </slot>
    </view>
  </view>
</template>

<script setup>
const props = defineProps({
  title: {
    type: String,
    default: "",
  },
  showBack: {
    type: Boolean,
    default: false,
  },
  icon: {
    type: String,
    default: "",
  },
  rightText: {
    type: String,
    default: "",
  },
});

const emit = defineEmits(["back"]);

function handleBack() {
  if (!props.showBack) return;
  emit("back");
  uni.navigateBack({ delta: 1 });
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.app-header {
  height: 88rpx;
  padding: 0 $spacing-24;
  color: $text-primary;

  &__side {
    width: 120rpx;
    height: 88rpx;
  }

  &__title {
    max-width: 430rpx;
    font-family: $font-family-display;
    font-size: $font-size-lg-rpx;
    font-weight: $font-weight-medium;
    text-align: center;
  }

  &__icon {
    color: $primary;
    font-size: 56rpx;
    line-height: 1;
  }

  &__logo {
    width: 40rpx;
    height: 40rpx;
    border-radius: $radius-full;
  }

  &__right-text {
    color: $primary;
    font-size: $font-size-sm-rpx;
  }
}
</style>
