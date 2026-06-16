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
   // 延迟等待性能指标生成
      setTimeout(() => {
        const perf = uni.getPerformance()
        const entries = perf.getEntries()
        entries.forEach(item => {
          // 小程序整体冷启动耗时
          if (item.name === 'appLaunch') {
            console.log('【标准冷启动耗时】', item.duration + ' ms')
          }
          // 代码包加载耗时（分包优化核心指标）
          if (item.name === 'loadPackage') {
            console.log('【代码包加载耗时】', item.duration + ' ms')
          }
        })
      }, 100)
});

onShow(() => {
  setNavigationBarColor();
});
</script>

<style lang="scss">
@import "@/styles/index.scss";
</style>
