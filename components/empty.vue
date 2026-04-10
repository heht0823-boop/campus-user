<template>
  <view class="empty-box">
    <image 
      src="/static/icons/empty.png" 
      class="empty-img" 
      mode="aspectFit"
    />
    <view class="empty-text">{{ content }}</view>
  </view>
</template>

<script setup>
const props = defineProps({
  content: {
    type: String,
    default: '暂无数据'
  }
})
</script>

<style lang="scss" scoped>

.empty-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 100rpx 0;
  color: #999;
}
.empty-img {
  width: 120rpx;
  height: 120rpx;
}
.empty-text {
  font-size: 28rpx;
  margin-top: 20rpx;
  color: #999;
}
</style>