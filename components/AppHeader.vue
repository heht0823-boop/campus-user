<template>
  <view class="app-header" :style="headerStyle">
    <view class="app-header__bar" :style="barStyle">
      <button v-if="showBack" class="app-header__back" aria-label="返回" @tap="handleBack">
        <image class="app-header__arrow" src="/static/icons/arrow_left.png" mode="aspectFit" />
      </button>
      <image v-else-if="icon" class="app-header__logo" :src="icon" mode="aspectFill" />
      <view class="app-header__title" :class="{ 'app-header__title--root': !showBack }">
        <slot name="title">
          <text class="app-header__title-text">{{ title }}</text>
        </slot>
      </view>
      <view class="app-header__actions">
        <slot name="right">
          <text v-if="rightText" class="app-header__right-text">{{ rightText }}</text>
        </slot>
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from "vue";
import { getMenuButtonRectCompat, getStatusBarHeight, getWindowInfoCompat } from "@/utils/system";

defineProps({
  title: { type: String, default: "" },
  showBack: { type: Boolean, default: false },
  icon: { type: String, default: "" },
  rightText: { type: String, default: "" },
});
const emit = defineEmits(["back"]);
const statusBarHeight = ref(24);
const capsuleInset = ref(0);
const headerStyle = computed(() => ({ paddingTop: statusBarHeight.value + "px" }));
const barStyle = computed(() => capsuleInset.value ? { paddingRight: capsuleInset.value + "px" } : {});

function measureHeader() {
  statusBarHeight.value = getStatusBarHeight(statusBarHeight.value);
  const { windowWidth } = getWindowInfoCompat();
  const menu = getMenuButtonRectCompat();
  capsuleInset.value = windowWidth > 0 && menu.left > 0 && menu.width > 0
    ? windowWidth - menu.left + 8
    : 0;
}

onMounted(() => {
  measureHeader();
  if (typeof uni.onWindowResize === "function") uni.onWindowResize(measureHeader);
});
onUnmounted(() => {
  if (typeof uni.offWindowResize === "function") uni.offWindowResize(measureHeader);
});

function handleBack() {
  emit("back");
  uni.navigateBack({ delta: 1 });
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.app-header {
  position: sticky;
  top: 0;
  z-index: 20;
  color: $text-title;
  background: rgba(255, 255, 255, 0.88);
  border-bottom: 1rpx solid rgba(232, 237, 245, 0.9);
  backdrop-filter: blur(24rpx);
  -webkit-backdrop-filter: blur(24rpx);

  &__bar {
    display: flex;
    align-items: center;
    min-height: 48px;
    padding: 0 $spacing-32;
    gap: $spacing-12;
  }

  &__back {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: none;
    width: 64rpx;
    height: 64rpx;
    margin: 0 0 0 -8rpx;
    padding: 0;
    border-radius: 50%;
    background: $surface_container_low;
    border: 0;

    &::after { border: 0; }
    &:active { opacity: 0.65; }
  }

  &__arrow { width: 32rpx; height: 32rpx; }
  &__logo { flex: none; width: 44rpx; height: 44rpx; border-radius: $radius-md; }
  &__title {
    flex: 1;
    min-width: 0;
    font-family: $font-family-display;
    font-size: 38rpx;
    font-weight: 600;
    letter-spacing: -0.5rpx;
    line-height: 1.3;
  }
  &__title--root { font-size: 40rpx; font-weight: 700; }
  &__title-text { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  &__actions { display: flex; align-items: center; flex: none; }
  &__right-text { color: $primary; font-size: $font-size-sm-rpx; }
}
</style>
