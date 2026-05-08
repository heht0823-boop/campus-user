<template>
  <view class="app-header" :style="headerStyle">
    <view class="app-header__bar flex-between" :style="barStyle">
      <view class="app-header__side flex-start" @tap="handleBack">
        <image v-if="showBack" class="app-header__icon" src="/static/icons/arrow_left.png" mode="aspectFit" />
        <image v-else-if="icon" class="app-header__logo" :src="icon" mode="aspectFill" />
      </view>
      <view class="app-header__title">
        <slot name="title">
          <text class="app-header__title-text ellipsis">{{ title }}</text>
        </slot>
      </view>
      <view class="app-header__side flex-end">
        <slot name="right">
          <text v-if="rightText" class="app-header__right-text">{{ rightText }}</text>
        </slot>
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { getMenuButtonRectCompat, getStatusBarHeight, getWindowInfoCompat } from "@/utils/system";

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
const statusBarHeight = ref(24);
const capsuleWidth = ref(0);
const capsuleRight = ref(0);

const headerStyle = computed(() => `padding-top:${statusBarHeight.value}px;`);
const barStyle = computed(() => {
  const reserve = capsuleWidth.value + capsuleRight.value + 12;
  return reserve ? `padding-right:${reserve}px;` : "";
});

onMounted(() => {
  try {
    const windowInfo = getWindowInfoCompat();
    statusBarHeight.value = getStatusBarHeight(statusBarHeight.value);

    const menu = getMenuButtonRectCompat();
    capsuleWidth.value = menu.width || 0;
    capsuleRight.value = Math.max((windowInfo.windowWidth || 0) - (menu.right || 0), 0);
  } catch (error) {}
});

function handleBack() {
  if (!props.showBack) return;
  emit("back");
  uni.navigateBack({ delta: 1 });
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.app-header {
  color: $text-primary;

  &__bar {
    height: 88rpx;
    padding-left: $spacing-32;
    padding-right: $spacing-32;
  }

  &__side {
    width: 132rpx;
    height: 88rpx;
    flex-shrink: 0;
  }

  &__title {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1;
    min-width: 0;
    padding: 0 $spacing-16;
  }

  &__title-text {
    display: block;
    width: 100%;
    font-family: $font-family-display;
    font-size: $font-size-lg-rpx;
    font-weight: $font-weight-medium;
    text-align: center;
  }

  &__icon {
    width: 44rpx;
    height: 44rpx;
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
