<template>
  <view class="login-container flex flex-col flex-center">
    <!-- 顶部logo区域 -->
    <view class="logo-area flex-col flex-center mb-64 hover-scale">
      <image src="/static/icons/wechat.png" class="wechat-logo mb-32" />
      <text class="app-name text-2xl font-bold text-primary"
        >校园一站式服务</text
      >
    </view>

    <!-- 登录按钮区域 -->
    <view class="login-btn-area w-full mb-64">
      <button
        class="wechat-login-btn flex-center w-full rounded-full bg-success text-white text-lg font-medium hover-scale"
        :loading="isLogging"
        @click="wechatLogin"
      >
        <image src="/static/icons/微信.png" class="btn-icon mr-16" />
        <text class="btn-text">微信登录</text>
      </button>
    </view>

    <!-- 底部文字区域 -->
    <view class="bottom-text flex-wrap flex-center text-sm text-secondary">
      <text>登录即表示同意</text>
      <text class="link text-primary mx-8 hover-scale" @click="showAgreement"
        >《用户协议》</text
      >
      <text>和</text>
      <text class="link text-primary mx-8 hover-scale" @click="showPrivacy"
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

/* ================================== 全局样式（不带 scoped，让工具类生效）
================================== */
<style lang="scss">
/* 这里什么都不用写！因为 App.vue 已经引过了 */
</style>

/* ================================== 页面自身样式（带 scoped，自己写）
================================== */
<style scoped lang="scss">
/* 只需要引入变量，不要引入整个 index.scss */
@import "@/styles/variables.scss";

.login-container {
  height: 100vh;
  padding: 0 $spacing-32;
  background: linear-gradient(135deg, #f8fafc 0%, #e3f2fd 100%);
}

.logo-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: all $transition-base;
}

.wechat-logo {
  width: $spacing-160;
  height: $spacing-160;
  margin-bottom: $spacing-32;
  border-radius: $radius-xl;
  box-shadow: $shadow-md;
  transition: all $transition-base;
}

.app-name {
  font-size: $font-2xl;
  font-weight: $font-weight-bold;
  color: $text-primary;
  text-align: center;
  text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.1);
}

.login-btn-area {
  width: 100%;
}

.wechat-login-btn {
  height: $spacing-88;
  line-height: $spacing-88;
  background-color: $success-color;
  color: $text-white;
  border-radius: $spacing-44;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: $font-lg;
  font-weight: $font-weight-medium;
  transition: all $transition-base;
  box-shadow: $shadow-md;
}

.wechat-login-btn:active {
  background-color: darken($success-color, 5%);
  transform: scale(0.98);
  box-shadow: $shadow-sm;
}

.btn-icon {
  width: $spacing-40;
  height: $spacing-40;
  margin-right: $spacing-16;
  filter: brightness(0) invert(1);
}

.bottom-text {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  font-size: $font-sm;
  color: $text-secondary;
  line-height: 1.4;
  padding: 0 $spacing-16;
}

.link {
  color: $primary;
  margin: 0 $spacing-8;
  transition: all $transition-base;
  cursor: pointer;
}

.link:active {
  text-decoration: underline;
}
</style>
