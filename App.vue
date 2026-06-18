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

function logLaunchPerformance() {
  if (typeof uni.getPerformance !== "function") {
    return;
  }

  const perf = uni.getPerformance();
  if (!perf || typeof perf.getEntries !== "function") {
    return;
  }

  const entries = perf.getEntries();
  entries.forEach((item) => {
    if (item.name === "appLaunch") {
      console.log("【标准冷启动耗时】", `${item.duration} ms`);
    }

    if (item.name === "loadPackage") {
      console.log("【代码包加载耗时】", `${item.duration} ms`);
    }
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
  setTimeout(logLaunchPerformance, 100);
});

onShow(() => {
  setNavigationBarColor();
});
</script>

<style lang="scss">
@import "@/styles/index.scss";
</style>
