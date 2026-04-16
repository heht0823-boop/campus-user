<template>
  <view class="login-page">
    <!-- 顶部logo区域 -->
    <view class="login-page__logo-area">
      <image src="/static/icons/wechat.png" class="login-page__wechat-logo" />
      <text class="login-page__app-name">校园一站式服务</text>
    </view>

    <!-- 登录按钮区域 -->
    <view class="login-page__login-btn-area">
      <button
        class="login-page__wechat-login-btn"
        :loading="isLogging"
        @touchstart="isPressed = true"
        @touchend="isPressed = false"
        @click="wechatLogin"
      >
        <image src="/static/icons/微信.png" class="login-page__wechat-icon" />
        <text>微信登录</text>
      </button>
    </view>

    <!-- 底部文字区域 -->
    <view class="login-page__footer-text">
      <text>登录即表示同意</text>
      <text class="login-page__link-text" @click="showAgreement"
        >《用户协议》</text
      >
      <text>和</text>
      <text class="login-page__link-text" @click="showPrivacy"
        >《隐私政策》</text
      >
    </view>
  </view>
</template>

<script setup>
import { useAuthStore } from "@/store/auth";
import { ref } from "vue";
const isLogging = ref(false);
const isPressed = ref(false);

const wechatLogin = async () => {
  if (isLogging.value) return;

  isLogging.value = true;
  const code = "123456";
  const AuthStore = useAuthStore();
  try {
    await AuthStore.login(code);
    console.log("登录成功token:", AuthStore.token);
    uni.switchTab({ url: "/pages/home/index" });
  } catch (error) {
    uni.showToast({
      title: error.message || "登录失败",
      icon: "none",
    });
  } finally {
    isLogging.value = false;
  }
};
const showAgreement = () => {
  // 显示用户协议
  uni.showModal({
    title: "用户协议",
    content: "用户协议内容...",
    showCancel: false,
  });
};
const showPrivacy = () => {
  // 显示隐私政策
  uni.showModal({
    title: "隐私政策",
    content: "隐私政策内容...",
    showCancel: false,
  });
};
</script>

<style scoped lang="scss">
@import "@/styles/variables.scss";

.login-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  padding: 0 $spacing-32;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);

  &__logo-area {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: $spacing-64;
    opacity: 1;
  }

  &__wechat-logo {
    width: 160rpx;
    height: 160rpx;
    margin-bottom: $spacing-32;
    border-radius: $border-radius-xl;
    box-shadow: $shadow-md;
    transition: transform $transition-base;

    &:active {
      transform: scale(0.95);
    }
  }

  &__app-name {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
    text-align: center;
  }

  &__login-btn-area {
    width: 100%;
    margin-bottom: $spacing-64;
    opacity: 1;
  }

  &__wechat-login-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 96rpx;
    background: #07c160;
    color: $text-white;
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    border-radius: 48rpx;
    border: none;
    box-shadow: 0 4rpx 16rpx rgba(7, 193, 96, 0.3);
    transition: all $transition-base;

    &:active {
      background: #06b055;
      box-shadow: 0 2rpx 8rpx rgba(7, 193, 96, 0.4);
      transform: translateY(2rpx);
    }
  }

  &__wechat-icon {
    width: 40rpx;
    height: 40rpx;
    margin-right: $spacing-16;
    filter: brightness(0) invert(1);
  }

  &__footer-text {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    font-size: $font-size-xs;
    color: $text-secondary;
    padding: 0 $spacing-16;
    opacity: 1;
  }

  &__link-text {
    color: #07c160;
    margin: 0 $spacing-8;
    transition: color $transition-base;

    &:active {
      color: #06b055;
    }
  }
}
</style>
