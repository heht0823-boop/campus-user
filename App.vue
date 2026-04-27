<template>
  <view class="app">
    <slot></slot>
  </view>
</template>

<script>
export default {
  async onLaunch() {
    console.log("App 启动"); // 设置导航栏颜色，确保状态栏文字为黑色
    uni.setNavigationBarColor({
      frontColor: "#000000",
      backgroundColor: "#ffffff",
      animation: {
        duration: 0,
      },
    });
    const token = uni.getStorageSync("token");
    if (!token) {
      uni.navigateTo({
        url: "/pages/login/index",
      });
    }
  },
  onShow() {
    console.log("App Show");
    // 每次应用显示时都设置导航栏颜色，确保状态栏文字为黑色
    uni.setNavigationBarColor({
      frontColor: "#000000",
      backgroundColor: "#ffffff",
      animation: {
        duration: 0,
      },
    });
  },
  onHide() {
    console.log("App Hide");
  },
};
</script>
<style lang="scss">
@import "@/styles/index.scss";
</style>
