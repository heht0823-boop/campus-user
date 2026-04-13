<template>
  <view class="page-container flex-center">
    <view class="success-card">
      <!-- 成功图标 -->
      <image src="/static/icons/success.png" class="success-icon"></image>
      
      <view class="text-title mt-30">身份认证成功</view>
      
      <view class="text-desc mt-20">
        恭喜你已完成身份验证，现已解锁全部校园专属服务。
      </view>

      <!-- 信息展示卡片 -->
      <view class="info-card mt-30">
        <view class="text-title mb-20">你的认证信息</view>
        
        <view class="info-item flex-between">
          <text class="text-tip">学号</text>
          <text class="text-content">20240001</text>
        </view>
        
        <view class="info-item flex-between mt-20">
          <text class="text-tip">姓名</text>
          <text class="text-content">张三</text>
        </view>
        
        <view class="info-item flex-between mt-20">
          <text class="text-tip">院系</text>
          <text class="text-content">计算机学院</text>
        </view>
        
        <view class="info-item flex-between mt-20">
          <text class="text-tip">专业</text>
          <text class="text-content">软件工程</text>
        </view>
      </view>

      <!-- 底部按钮 -->
      <view class="mt-40">
        <button class="btn" @click="goHome">返回首页</button>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const goHome = () => {
  // 跳转到底部tab的首页
  uni.switchTab({ url: '/pages/index/index' })
}
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
@import '@/styles/variables.scss';

.success-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: $spacing-40;
  width: 100%;
}

.success-icon {
  width: 160rpx;
  height: 160rpx;
}

.info-card {
  width: 100%;
  background: $bg-white;
  border-radius: $border-radius-lg;
  padding: $spacing-30;
}

.info-item {
  padding-bottom: $spacing-15;
  border-bottom: $border-width solid $border-color;
}
</style>