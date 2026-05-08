<template>
  <view class="page-container login-page">
    <view class="login-page__safe" :style="safeStyle"></view>

    <view class="login-page__hero flex-col-center">
      <view class="login-page__logo flex-center">
        <image src="/static/icons/login_deraction.png" mode="aspectFit" />
      </view>
      <text class="login-page__brand">校园一站式服务</text>
    </view>

    <view class="login-page__panel">
      <text class="login-page__title">欢迎回来</text>
      <text class="login-page__desc">请通过校园账号或微信授权登录，开启您的智慧校园之旅。</text>

      <button class="login-page__button login-page__button--wechat" :disabled="authStore.isLoading" @tap="handleWechatLogin">
        <image src="/static/icons/login_wechat.png" mode="aspectFit" />
        <text>{{ authStore.isLoading ? "登录中..." : "微信一键登录" }}</text>
      </button>

      <button class="login-page__button login-page__button--campus" :disabled="authStore.isLoading" @tap="handleCampusAuth">
        <image src="/static/icons/login_campus.png" mode="aspectFit" />
        <text>校园统一身份认证</text>
      </button>
    </view>

    <image class="login-page__photo" src="/static/images/login_photo.png" mode="aspectFill" />

    <view class="login-page__agreement flex-start" @tap="agreed = !agreed">
      <image :src="agreed ? '/static/icons/login_choice.png' : '/static/icons/login_no_choice.png'" mode="aspectFit" />
      <text>
        我已阅读并同意
        <text class="login-page__link" @tap.stop="goProtocol">《用户协议》</text>
        与
        <text class="login-page__link" @tap.stop="goProtocol">《隐私政策》</text>
        ，并授权程序获取您的公开信息。
      </text>
    </view>

    <view class="login-page__footer">
      <text>POWERED BY DIGITAL CAMPUS INITIATIVE</text>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useAuthStore } from "@/store/auth";
import { getStatusBarHeight } from "@/utils/system";

const authStore = useAuthStore();
const agreed = ref(false);
const statusBarHeight = ref(24);
const safeStyle = computed(() => `height:${statusBarHeight.value}px;`);

onMounted(() => {
  try {
    statusBarHeight.value = getStatusBarHeight(statusBarHeight.value);
  } catch (error) {}
});

function ensureAgreement() {
  if (agreed.value) return true;
  uni.showToast({ title: "请先同意用户协议", icon: "none" });
  return false;
}

async function handleWechatLogin() {
  if (!ensureAgreement()) return;
  try {
    await authStore.fetchWechatLogin();
    uni.switchTab({ url: "/pages/home/index" });
  } catch (error) {}
}

function handleCampusAuth() {
  if (!ensureAgreement()) return;
  uni.navigateTo({ url: "/pages/login/campus" });
}

function goProtocol() {
  uni.navigateTo({ url: "/pages/user/protocol" });
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.login-page {
  min-height: 100vh;
  padding: 0 $spacing-48 $spacing-40;
  background: $surface;

  &__safe {
    flex-shrink: 0;
  }

  &__hero {
    height: 388rpx;
  }

  &__logo {
    width: 136rpx;
    height: 136rpx;
    margin-bottom: $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 18rpx 44rpx rgba(42, 78, 148, 0.08);
  }

  &__logo image {
    width: 74rpx;
    height: 74rpx;
    filter: invert(27%) sepia(83%) saturate(1709%) hue-rotate(187deg) brightness(87%) contrast(101%);
  }

  &__brand {
    color: $text-secondary;
    font-size: $font-size-lg-rpx;
  }

  &__panel {
    padding: $spacing-56 $spacing-40 $spacing-48;
    border-radius: $radius-2xl;
    background: rgba(246, 246, 255, 0.86);
    box-shadow: 0 18rpx 44rpx rgba(42, 78, 148, 0.08);
  }

  &__title {
    display: block;
    margin-bottom: $spacing-16;
    color: $text-primary;
    font-size: $font-size-xl-rpx;
    font-weight: $font-weight-medium;
  }

  &__desc {
    display: block;
    margin-bottom: $spacing-56;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.7;
  }

  &__button {
    height: 96rpx;
    border-radius: $radius-lg;
    font-size: $font-size-base-rpx;
  }

  &__button image {
    width: 34rpx;
    height: 34rpx;
    margin-right: $spacing-16;
  }

  &__button--wechat {
    background: linear-gradient(135deg, #1b7c00, #65dd39);
    color: $on_primary;
    box-shadow: 0 18rpx 36rpx rgba(36, 105, 0, 0.2);
  }

  &__button--campus {
    margin-top: $spacing-24;
    background: $surface_container_lowest;
    color: $primary;
    box-shadow: none;
  }

  &__photo {
    width: 100%;
    height: 282rpx;
    margin-top: $spacing-48;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__agreement {
    align-items: flex-start;
    margin-top: $spacing-64;
    padding: 0 $spacing-10;
  }

  &__agreement image {
    flex-shrink: 0;
    width: 32rpx;
    height: 32rpx;
    margin-top: $spacing-4;
    margin-right: $spacing-16;
  }

  &__agreement text {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    line-height: 1.7;
  }

  &__link {
    color: $primary !important;
  }

  &__footer {
    margin-top: $spacing-56;
    color: $text-secondary;
    font-size: 20rpx;
    text-align: center;
    letter-spacing: 3rpx;
  }
}
</style>
