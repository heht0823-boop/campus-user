<template>
  <view class="min-h-screen flex-col-center bg-gradient px-32">
    <!-- 顶部logo区域 -->
    <view class="flex-col-center mb-64">
      <image src="/static/icons/wechat.png" class="w-160 h-160 mb-32 rounded-xl shadow-md transition-transform" />
      <text class="text-lg font-bold text-primary text-center">校园一站式服务</text>
    </view>

    <!-- 登录按钮区域 -->
    <view class="w-full mb-64">
      <button
        class="btn-wechat w-full h-96 rounded-full flex-center text-white text-base font-medium"
        :loading="isLogging"
        @touchstart="isPressed = true"
        @touchend="isPressed = false"
        @click="wechatLogin"
      >
        <image src="/static/icons/微信.png" class="w-40 h-40 mr-16 filter-white" />
        <text>微信登录</text>
      </button>
    </view>

    <!-- 底部文字区域 -->
    <view class="flex flex-wrap items-center justify-center text-xs text-secondary px-16">
      <text>登录即表示同意</text>
      <text class="text-green mx-8 transition-colors" @click="showAgreement">《用户协议》</text>
      <text>和</text>
      <text class="text-green mx-8 transition-colors" @click="showPrivacy">《隐私政策》</text>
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

<style scoped lang="scss">
@import "@/styles/variables.scss";

/* 页面个性化样式 */
.min-h-screen {
  min-height: 100vh;
}

.bg-gradient {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
}

.w-160 {
  width: 160rpx;
}

.h-160 {
  height: 160rpx;
}

.mb-32 {
  margin-bottom: $spacing-32;
}

.mb-64 {
  margin-bottom: $spacing-64;
}

.w-40 {
  width: 40rpx;
}

.h-40 {
  height: 40rpx;
}

.mr-16 {
  margin-right: $spacing-16;
}

.mx-8 {
  margin-left: $spacing-8;
  margin-right: $spacing-8;
}

.px-16 {
  padding-left: $spacing-16;
  padding-right: $spacing-16;
}

.h-96 {
  height: 96rpx;
}

/* 微信登录按钮 */
.btn-wechat {
  background: #07c160;
  box-shadow: 0 4rpx 16rpx rgba(7, 193, 96, 0.3);
  transition: all $transition-base;
  border: none;

  &:active {
    background: #06b055;
    box-shadow: 0 2rpx 8rpx rgba(7, 193, 96, 0.4);
    transform: translateY(2rpx);
  }
}

/* 图片滤镜 */
.filter-white {
  filter: brightness(0) invert(1);
}

/* 文字颜色 */
.text-green {
  color: #07c160;

  &:active {
    color: #06b055;
  }
}

/* 过渡动画 */
.transition-transform {
  transition: transform $transition-base;

  &:active {
    transform: scale(0.95);
  }
}

.transition-colors {
  transition: color $transition-base;
}
</style>
