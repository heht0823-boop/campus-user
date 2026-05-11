<template>
  <view class="app">
    <slot></slot>
  </view>
</template>

<script setup>
import { onLaunch, onShow, onHide } from "@dcloudio/uni-app";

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
  console.log("App 启动");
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
  console.log("App Show");
  setNavigationBarColor();
});

onHide(() => {
  console.log("App Hide");
});
</script>

<style lang="scss">
@import "@/styles/index.scss";
</style>
