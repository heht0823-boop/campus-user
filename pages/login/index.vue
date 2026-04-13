<template>
  <view class="login-container flex flex-column items-center justify-center">
    <!-- 顶部logo区域 -->
    <view class="logo-area flex flex-column items-center mb-50">
      <image src="/static/icons/wechat.png" class="wechat-logo mb-30" />
      <text class="app-name text-content font-weight-medium"
        >校园一站式服务</text
      >
    </view>

    <!-- 登录按钮区域 -->
    <view class="login-btn-area w-full mb-50">
      <button
        class="wechat-login-btn flex items-center justify-center w-full h-80 rounded-full bg-success text-white font-content font-weight-medium"
        :loading="isLogging"
        @click="wechatLogin"
      >
        <image src="/static/icons/微信.png" class="btn-icon mr-20" />
        <text class="btn-text">微信登录</text>
      </button>
    </view>

    <!-- 底部文字区域 -->
    <view class="bottom-text flex flex-wrap justify-center text-tip">
      <text>登录即表示同意</text>
      <text class="link text-main mx-10" @click="showAgreement"
        >《用户协议》</text
      >
      <text>和</text>
      <text class="link text-main mx-10" @click="showPrivacy"
        >《隐私政策》</text
      >
    </view>
  </view>
</template>

<script setup>
import { useAuthStore } from "@/store/auth";
import { ref } from "vue";
const isLogging = ref(false);

const wechatLogin = async () => {
  if (isLogging.value) return;

  isLogging.value = true;

  try {
    // 调用微信登录API获取code
    uni.login({
      provider: "weixin",
      success: async (res) => {
        if (res.code) {
          const AuthStore = useAuthStore();
          try {
            await AuthStore.login(res.code);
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
        } else {
          uni.showToast({
            title: "获取登录凭证失败",
            icon: "none",
          });
          isLogging.value = false;
        }
      },
      fail: (err) => {
        uni.showToast({
          title: "微信登录失败",
          icon: "none",
        });
        isLogging.value = false;
      },
    });
  } catch (error) {
    uni.showToast({
      title: error.message || "登录失败",
      icon: "none",
    });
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
.login-container {
  height: 100vh;
  background-color: #f5f5f5;
  padding: 0 30rpx;
}

.wechat-logo {
  width: 160rpx;
  height: 160rpx;
}

.btn-icon {
  width: 40rpx;
  height: 40rpx;
}

.w-full {
  width: 100%;
}

.h-80 {
  height: 80rpx;
}

.mx-10 {
  margin: 0 10rpx;
}
</style>
