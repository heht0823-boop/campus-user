<template>
  <view class="app">
    <slot></slot>
  </view>
</template>

<script setup>
import { onLaunch, onShow } from "@dcloudio/uni-app";

function setNavigationBarColor() {
  uni.setNavigationBarColor({
    frontColor: "#000000",
    backgroundColor: "#ffffff",
    animation: {
      duration: 0,
    },
  });
}

onLaunch(() => {
  uni.setStorageSync("appStartTime", Date.now());
  setNavigationBarColor();
  const token = uni.getStorageSync("token");
  if (!token) {
    uni.navigateTo({
      url: "/pages/login/index",
    });
  }
});

onShow(() => {
  setNavigationBarColor();
});
</script>

<style lang="scss">
@import "@/styles/index.scss";
</style>
