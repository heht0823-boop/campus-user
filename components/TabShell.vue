<template>
  <view class="tab-shell">
    <view class="tab-shell__inner" role="tablist">
      <view
        v-for="item in tabs"
        :key="item.path"
        class="tab-shell__item flex-col-center"
        :class="{ 'tab-shell__item--active': active === item.path }"
        role="tab"
        :aria-selected="active === item.path"
        :aria-label="item.text"
        @tap="go(item.path)"
      >
        <view class="tab-shell__symbol">
          <image
            class="tab-shell__icon"
            :class="{ 'tab-shell__icon--active': active === item.path }"
            :src="active === item.path ? item.selectedIconPath : item.iconPath"
            mode="aspectFit"
          />
        </view>
        <text class="tab-shell__text">{{ item.text }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { onMounted } from "vue";

defineProps({
  active: {
    type: String,
    default: "",
  },
});

const tabs = [
  {
    text: "首页",
    path: "/pages/home/index",
    iconPath: "/static/icons/home_light.png",
    selectedIconPath: "/static/icons/home_dark.png",
  },
  {
    text: "教务",
    path: "/pages/education/index",
    iconPath: "/static/icons/academic_light.png",
    selectedIconPath: "/static/icons/academic_dark.png",
  },
  {
    text: "生活",
    path: "/pages/life/index",
    iconPath: "/static/icons/life_light.png",
    selectedIconPath: "/static/icons/life_dark.png",
  },
  {
    text: "我的",
    path: "/pages/mine/index",
    iconPath: "/static/icons/profile_light.png",
    selectedIconPath: "/static/icons/profile_dark.png",
  },
];

function go(path) {
  uni.switchTab({ url: path });
}

onMounted(() => {
  uni.hideTabBar({
    fail: () => {},
  });
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.tab-shell {
  position: fixed;
  right: $spacing-24;
  bottom: calc(#{$spacing-24} + env(safe-area-inset-bottom, 0px));
  left: $spacing-24;
  z-index: 10;
  padding: 8rpx;
  border: 1rpx solid rgba(255, 255, 255, 0.7);
  border-radius: 40rpx;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 20rpx 48rpx rgba(16, 42, 86, 0.14);
  backdrop-filter: blur(24rpx);
  -webkit-backdrop-filter: blur(24rpx);

  &__inner {
    display: flex;
    max-width: 640px;
    margin: 0 auto;
  }

  &__item {
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 92rpx;
    gap: 2rpx;
    border-radius: 32rpx;
    transition: background $duration-fast $ease-out;
  }

  &__item--active {
    background: $primary-tint;
  }

  &__symbol {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 76rpx;
    height: 44rpx;
    border-radius: $radius-pill;
  }

  &__icon {
    width: 40rpx;
    height: 40rpx;
  }

  &__icon--active {
    width: 42rpx;
    height: 42rpx;
    filter: brightness(0) invert(1);
  }

  &__item--active &__symbol {
    background: $gradient-primary;
    box-shadow: 0 8rpx 18rpx rgba(47, 107, 255, 0.24);
  }

  &__item--active &__text {
    color: $primary;
    font-weight: $font-weight-bold;
  }

  &__text {
    color: $text-secondary;
    font-size: 22rpx;
    line-height: 1.2;
    transition: color $duration-fast $ease-out;
  }
}
</style>
