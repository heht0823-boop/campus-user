<template>
  <view class="login-container">
    <!-- 顶部logo区域 -->
    <view class="logo-area">
      <image src="/static/icons/wechat.png" class="wechat-logo" />
      <text class="app-name">校园一站式服务</text>
    </view>

    <!-- 登录按钮区域 -->
    <view class="login-btn-area">
      <button
        class="wechat-login-btn"
        :loading="isLogging"
        @touchstart="isPressed = true"
        @touchend="isPressed = false"
        @click="wechatLogin"
      >
        <image src="/static/icons/微信.png" class="wechat-icon" />
        <text>微信登录</text>
      </button>
    </view>

    <!-- 底部文字区域 -->
    <view class="footer-text">
      <text>登录即表示同意</text>
      <text class="link-text" @click="showAgreement">《用户协议》</text>
      <text>和</text>
      <text class="link-text" @click="showPrivacy">《隐私政策》</text>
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

<style scoped>
/* 微信登录页面样式 */
.login-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  padding: 0 32rpx;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
}

.logo-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 64rpx;
  animation: fadeIn 0.8s ease-in-out;
}

.wechat-logo {
  width: 160rpx;
  height: 160rpx;
  margin-bottom: 32rpx;
  border-radius: 24rpx;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.wechat-logo:active {
  transform: scale(0.95);
}

.app-name {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  text-align: center;
}

.login-btn-area {
  width: 100%;
  margin-bottom: 64rpx;
  animation: slideUp 0.8s ease-in-out 0.2s both;
}

.wechat-login-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 96rpx;
  background: #07c160;
  color: white;
  font-size: 30rpx;
  font-weight: 500;
  border-radius: 48rpx;
  border: none;
  box-shadow: 0 4rpx 16rpx rgba(7, 193, 96, 0.3);
  transition: all 0.3s ease;
}

.wechat-login-btn:active {
  background: #06b055;
  box-shadow: 0 2rpx 8rpx rgba(7, 193, 96, 0.4);
  transform: translateY(2rpx);
}

.wechat-icon {
  width: 40rpx;
  height: 40rpx;
  margin-right: 16rpx;
  filter: brightness(0) invert(1);
}

.footer-text {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  font-size: 24rpx;
  color: #666;
  padding: 0 16rpx;
  animation: fadeIn 0.8s ease-in-out 0.4s both;
}

.link-text {
  color: #07c160;
  margin: 0 8rpx;
  transition: color 0.3s ease;
}

.link-text:active {
  color: #06b055;
}

/* 动画效果 */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
