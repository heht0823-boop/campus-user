<template>
  <view class="app">
    <slot></slot>
  </view>
</template>

<script>
export default {
 async  onLaunch() {
    console.log('App 启动')
	},
  onShow () {
    console.log("App Show");
  },
  onHide () {
    console.log("App Hide");
  },
};
</script>
<style lang="scss">
@import '@/styles/common.scss';
</style>