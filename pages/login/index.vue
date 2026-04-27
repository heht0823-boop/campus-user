<template>
  <view class="page-container login-page">
    <view class="login-page__safe" :style="safeStyle"></view>
    <view class="page-header login-page__hero flex-col-center">
      <view class="login-page__logo flex-center">
        <text class="login-page__logo-icon">⌂</text>
      </view>
      <text class="login-page__brand">校园一站式服务</text>
    </view>

    <view class="page-body login-page__panel">
      <text class="login-page__title">欢迎回来</text>
      <text class="login-page__desc">请通过校园账号或微信授权登录，开启您的智慧校园之旅。</text>

      <input
        v-model="studentId"
        class="login-page__input"
        placeholder="输入学号或工号"
        placeholder-class="login-page__placeholder"
      />
      <input
        v-model="password"
        class="login-page__input"
        password
        placeholder="输入登录密码"
        placeholder-class="login-page__placeholder"
      />

      <button class="login-page__button login-page__button--primary" :disabled="authStore.isLoading" @tap="handlePasswordLogin">
        校园账号登录
      </button>
      <button class="login-page__button login-page__button--wechat" :disabled="authStore.isLoading" @tap="handleWechatLogin">
        微信一键登录
      </button>

      <view class="login-page__agreement flex-start" @tap="agreed = !agreed">
        <view class="login-page__check" :class="{ 'login-page__check--active': agreed }"></view>
        <text class="login-page__agreement-text">我已阅读并同意《用户协议》与《隐私政策》，并授权程序获取您的公开信息。</text>
      </view>
    </view>

    <view class="page-footer login-page__footer">
      <text>POWERED BY DIGITAL CAMPUS INITIATIVE</text>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useAuthStore } from "@/store/auth";

const authStore = useAuthStore();
const studentId = ref("");
const password = ref("");
const agreed = ref(false);
const statusBarHeight = ref(24);
const safeStyle = computed(() => `height:${statusBarHeight.value}px;`);

onMounted(() => {
  try {
    statusBarHeight.value = uni.getSystemInfoSync().statusBarHeight || statusBarHeight.value;
  } catch (error) {}
});

function ensureAgreement() {
  if (agreed.value) return true;
  uni.showToast({ title: "请先同意用户协议", icon: "none" });
  return false;
}

async function handlePasswordLogin() {
  if (!ensureAgreement()) return;
  if (!studentId.value || !password.value) {
    uni.showToast({ title: "请输入账号和密码", icon: "none" });
    return;
  }
  try {
    await authStore.fetchPasswordLogin({ studentId: studentId.value, password: password.value });
    uni.switchTab({ url: "/pages/home/index" });
  } catch (error) {}
}

async function handleWechatLogin() {
  if (!ensureAgreement()) return;
  try {
    await authStore.fetchWechatLogin();
    uni.switchTab({ url: "/pages/home/index" });
  } catch (error) {}
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.login-page {
  min-height: 100vh;
  padding: 0 $spacing-48 $spacing-32;
  background: $surface;

  &__safe {
    flex-shrink: 0;
  }

  &__hero {
    height: 320rpx;
  }

  &__logo {
    width: 128rpx;
    height: 128rpx;
    margin-bottom: $spacing-40;
    border-radius: $radius-2xl;
    background: rgba(255, 255, 255, 0.86);
    box-shadow: $shadow-ambient;
  }

  &__logo-icon {
    color: $primary;
    font-size: $font-size-3xl-rpx;
  }

  &__brand {
    color: $text-secondary;
    font-size: $font-size-lg-rpx;
  }

  &__panel {
    padding: $spacing-56 $spacing-40;
    border-radius: $radius-2xl;
    background: rgba(246, 246, 255, 0.82);
    box-shadow: $shadow-ambient;
  }

  &__title {
    display: block;
    margin-bottom: $spacing-16;
    color: $text-primary;
    font-size: $font-size-xl-rpx;
    font-weight: $font-weight-bold;
  }

  &__desc {
    display: block;
    margin-bottom: $spacing-32;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.7;
  }

  &__input {
    height: 88rpx;
    margin-bottom: $spacing-20;
    padding: 0 $spacing-28;
    border-radius: $radius-xl;
    background: $surface_container_high;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__button {
    height: 96rpx;
    margin-top: $spacing-24;
    border-radius: $radius-xl;
    color: $on_primary;
    font-size: $font-size-base-rpx;
    box-shadow: $shadow-md;
  }

  &__button--primary {
    background: linear-gradient(135deg, $primary, $primary_container);
  }

  &__button--wechat {
    background: linear-gradient(135deg, $tertiary, $tertiary_container);
  }

  &__agreement {
    margin-top: $spacing-48;
  }

  &__check {
    flex-shrink: 0;
    width: 36rpx;
    height: 36rpx;
    margin-right: $spacing-16;
    border-radius: $radius-sm;
    background: $surface_container_high;
  }

  &__check--active {
    background: $primary;
  }

  &__agreement-text {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    line-height: 1.6;
  }

  &__footer {
    margin-top: $spacing-56;
    color: $text-secondary;
    font-size: 20rpx;
    text-align: center;
    letter-spacing: 2rpx;
  }
}
</style>
