<template>
  <view class="tab-shell">
    <view class="tab-shell__inner flex-between">
      <view
        v-for="item in tabs"
        :key="item.path"
        class="tab-shell__item flex-col-center"
        :class="{ 'tab-shell__item--active': active === item.path }"
        @tap="go(item.path)"
      >
        <image
          class="tab-shell__icon flex-center"
          :src="active === item.path ? item.selectedIconPath : item.iconPath"
        />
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
  left: $spacing-24;
  right: $spacing-24;
  bottom: $spacing-24;
  z-index: 10;

  &__inner {
    height: 112rpx;
    padding: 0 $spacing-32;
    border-radius: $radius-2xl;
    background: rgba(255, 255, 255, 0.9);
    box-shadow: $shadow-lg;
  }

  &__item {
    width: 112rpx;
    height: 88rpx;
    border-radius: $radius-xl;
  }

  &__item--active {
    background: $surface_container_low;
  }

  &__item--active &__text {
    color: $tertiary;
    font-weight: $font-weight-bold;
  }

  &__icon {
    width: 40rpx;
    height: 40rpx;
    margin-bottom: $spacing-4;
    color: $text-secondary;
    font-size: $font-size-lg-rpx;
  }

  &__text {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }
}
</style>
