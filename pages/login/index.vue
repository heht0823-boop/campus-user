<template>
  <view
    class="flex flex-col flex-center h-screen px-32"
    style="background: linear-gradient(135deg, #f8fafc 0%, #e3f2fd 100%)"
  >
    <!-- 顶部logo区域 -->
    <view class="flex-col flex-center mb-64 hover-scale">
      <image
        src="/static/icons/wechat.png"
        class="w-160 h-160 mb-32 rounded-xl shadow-md hover-scale"
      />
      <text class="text-2xl font-bold text-primary text-center"
        >校园一站式服务</text
      >
    </view>

    <!-- 登录按钮区域 -->
    <view class="w-full mb-64">
      <button
        class="flex-center w-full h-96 rounded-full bg-success text-white text-lg font-medium shadow-md hover-scale transition"
        :loading="isLogging"
        @click="wechatLogin"
      >
        <image
          src="/static/icons/微信.png"
          class="w-40 h-40 mr-16"
          style="filter: brightness(0) invert(1)"
        />
        <text>微信登录</text>
      </button>
    </view>

    <!-- 底部文字区域 -->
    <view class="flex-wrap flex-center text-sm text-secondary px-16">
      <text>登录即表示同意</text>
      <text class="text-primary mx-8 hover-scale pointer" @click="showAgreement"
        >《用户协议》</text
      >
      <text>和</text>
      <text class="text-primary mx-8 hover-scale pointer" @click="showPrivacy"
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

<style lang="scss">
/* 全局样式 */
</style>

<style scoped lang="scss">
@import "@/styles/variables.scss";

/* 页面个性化样式 */
.h-screen {
  height: 100vh;
}

.w-160 {
  width: $spacing-160;
}

.h-160 {
  height: $spacing-160;
}

.h-96 {
  height: $spacing-96;
  line-height: $spacing-96;
}

.w-40 {
  width: $spacing-40;
}

.h-40 {
  height: $spacing-40;
}
</style>
