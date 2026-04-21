<template>
  <view class="flex-col-center px-32">
    <!-- 顶部logo区域 -->
    <view class="flex-col-center">
      <image src="/static/icons/wechat.png" class="mb-32 rounded-xl shadow-md" />
      <text class="text-lg font-bold text-primary text-center">校园一站式服务</text>
    </view>

    <!-- 登录按钮区域 -->
    <view class="w-full">
      <button
        class="w-full h-96 rounded-full flex-center text-white text-base font-medium"
        :loading="isLogging"
        @touchstart="isPressed = true"
        @touchend="isPressed = false"
        @click="wechatLogin"
      >
        <image src="/static/icons/微信.png" class="mr-16" />
        <text>微信登录</text>
      </button>
    </view>

    <!-- 底部文字区域 -->
    <view class="flex flex-wrap flex-center text-xs text-secondary px-16">
      <text>登录即表示同意</text>
      <text class="mx-8" @click="showAgreement">《用户协议》</text>
      <text>和</text>
      <text class="mx-8" @click="showPrivacy">《隐私政策》</text>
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

@import "@/styles/variables.scss";

/* 页面个性化样式 */
.h-96 {
  height: 96rpx;
}

button {
  background: #07c160;
  box-shadow: 0 4rpx 16rpx rgba(7, 193, 96, 0.3);
  transition: all $transition-base;
  border: none;

  &:active {
    background: #06b055;
    box-shadow: 0 2rpx 8rpx rgba(7, 193, 96, 0.4);
  }
}

</style>
