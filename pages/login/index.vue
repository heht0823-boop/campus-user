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
        @click="wechatLogin"
      >
        <image src="/static/icons/微信.png" class="btn-icon" />
        <text class="btn-text">微信登录</text>
      </button>
    </view>

    <!-- 底部文字区域 -->
    <view class="bottom-text">
      <text>登录即表示同意</text>
      <text class="link" @click="showAgreement">《用户协议》</text>
      <text>和</text>
      <text class="link" @click="showPrivacy">《隐私政策》</text>
    </view>
  </view>
</template>

<script setup>
import { useAuthStore } from "@/store/index";
import { ref } from "vue";
const isLogging = ref(false);

const wechatLogin = async () => {
    if (isLogging.value) return;

    isLogging.value = true;

    const AuthStore = useAuthStore();
    const code = "123456";

    try {
      console.log("开始登录，code:", code);
      const res = await AuthStore.login(code);
      console.log("登录成功，结果:", res);

      uni.switchTab({ url: "/pages/home/index" });
    } catch (error) {
      console.log("登录失败，错误:", error);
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

<style lang="scss">
.login-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background-color: #f5f5f5;
  padding: 0 30rpx;

  .logo-area {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 100rpx;

    .wechat-logo {
      width: 160rpx;
      height: 160rpx;
      margin-bottom: 30rpx;
    }

    .app-name {
      font-size: 32rpx;
      color: #333;
      font-weight: 500;
    }
  }

  .login-btn-area {
    width: 100%;
    margin-bottom: 150rpx;

    .wechat-login-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 80rpx;
      background-color: #07c160;
      border-radius: 40rpx;
      color: white;
      font-size: 30rpx;
      border: none;

      .btn-icon {
        width: 40rpx;
        height: 40rpx;
        margin-right: 15rpx;
      }

      .btn-text {
        font-weight: 500;
      }
    }
  }

  .bottom-text {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    font-size: 24rpx;
    color: #999;

    .link {
      color: #1296db;
      margin: 0 5rpx;
    }
  }
}
</style>
