<template>
  <view class="app">
    <slot></slot>
  </view>
</template>

<script>
export default {
  async onLaunch() {
    console.log("App 启动");
    const token = uni.getStorageSync("token");
    if (!token) {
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
<style lang="scss" scoped>
@import "@/styles/common.scss";
</style>
