<template>
  <view class="app">
    <slot></slot>
  </view>
</template>

<script>
import { useAuthStore } from "@/store/index";
export default {
  async onLaunch() {
    console.log("App 启动");
    const AuthStore = useAuthStore();
    if (!AuthStore.token) {
      uni.navigateTo({
        url: "/pages/login/index",
      });
    }
  },
  onShow() {
    console.log("App Show");
  },
  onHide() {
    console.log("App Hide");
  },
};
</script>
<style lang="scss">
@import "@/styles/common.scss";
</style>
