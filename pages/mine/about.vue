<template>
  <view class="min-h-screen bg-page">
    <!-- 顶部导航栏 -->
    <view class="navbar">
      <view class="back-btn" @click="goBack">
        <image src="/static/icons/arrow-left.png" class="icon-size"></image>
      </view>
      <text class="navbar-title">关于我们</text>
      <view class="placeholder"></view>
    </view>

    <!-- 内容区域 -->
    <view class="content">
      <!-- Logo 和名称 -->
      <view class="logo-section">
        <view class="logo-wrap">
          <text class="logo-text">加里敦</text>
        </view>
        <text class="app-name">加里敦大学校园服务平台</text>
        <text class="app-version">Version 1.0.0</text>
      </view>

      <!-- 功能介绍 -->
      <view class="info-section">
        <text class="section-title">平台介绍</text>
        <text class="section-text">
          加里敦大学校园服务平台是为全校师生提供的一站式校园服务应用，涵盖课表查询、成绩查询、失物招领、跑腿代办、二手交易等多项功能，致力于提升校园生活便利性。
        </text>
      </view>

      <!-- 联系方式 -->
      <view class="info-section">
        <text class="section-title">联系我们</text>
        <view class="contact-item">
          <text class="contact-label">客服电话：</text>
          <text class="contact-value">400-123-4567</text>
        </view>
        <view class="contact-item">
          <text class="contact-label">电子邮箱：</text>
          <text class="contact-value">service@jialidun.edu.cn</text>
        </view>
        <view class="contact-item">
          <text class="contact-label">办公地址：</text>
          <text class="contact-value">加里敦大学行政楼 101 室</text>
        </view>
      </view>

      <!-- 版权信息 -->
      <view class="footer">
        <text class="footer-text">Copyright © 2024 加里敦大学</text>
        <text class="footer-text">All Rights Reserved</text>
      </view>
    </view>
  </view>
</template>

<script setup>
const goBack = () => {
  uni.navigateBack();
};
</script>

<style scoped lang="scss">
@import "@/styles/variables.scss";

.min-h-screen {
  min-height: 100vh;
}

.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $spacing-24;
  border-bottom: $border-width solid $border-light;
  background-color: $bg-white;
  position: sticky;
  top: 0;
  z-index: 10;
}

.back-btn {
  width: 60rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.back-btn:active {
  opacity: 0.7;
}

.navbar-title {
  font-size: $font-size-lg;
  font-weight: $font-weight-bold;
  color: $text-primary;
}

.placeholder {
  width: 60rpx;
}

.content {
  padding: $spacing-32;
}

.logo-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: $spacing-48 0;
  margin-bottom: $spacing-32;
}

.logo-wrap {
  width: 160rpx;
  height: 160rpx;
  border-radius: $border-radius-lg;
  background: linear-gradient(135deg, $primary, $accent-blue);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: $spacing-24;
  box-shadow: $shadow-md;
}

.logo-text {
  font-size: $font-size-2xl;
  font-weight: $font-weight-bold;
  color: $text-white;
}

.app-name {
  font-size: $font-size-lg;
  color: $text-primary;
  font-weight: $font-weight-medium;
  margin-bottom: $spacing-12;
}

.app-version {
  font-size: $font-size-sm;
  color: $text-secondary;
}

.info-section {
  background-color: $bg-white;
  border-radius: $border-radius-lg;
  box-shadow: $shadow-sm;
  padding: $spacing-24;
  margin-bottom: $spacing-20;
}

.section-title {
  font-size: $font-size-base;
  color: $text-primary;
  font-weight: $font-weight-bold;
  margin-bottom: $spacing-16;
  display: block;
}

.section-text {
  font-size: $font-size-base;
  color: $text-regular;
  line-height: $line-height;
  display: block;
}

.contact-item {
  display: flex;
  align-items: center;
  margin-bottom: $spacing-16;
}

.contact-item:last-child {
  margin-bottom: 0;
}

.contact-label {
  font-size: $font-size-base;
  color: $text-secondary;
  min-width: 160rpx;
}

.contact-value {
  font-size: $font-size-base;
  color: $text-primary;
  flex: 1;
}

.footer {
  text-align: center;
  padding: $spacing-48 0;
}

.footer-text {
  font-size: $font-size-sm;
  color: $text-secondary;
  display: block;
  margin-bottom: $spacing-8;
}
</style>
