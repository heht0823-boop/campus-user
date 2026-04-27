export default {
  onShow() {
    // 每次页面显示时都设置状态栏文字为黑色，背景为白色
    uni.setNavigationBarColor({
      frontColor: '#000000',
      backgroundColor: '#ffffff',
      animation: {
        duration: 0
      }
    });
  }
}
