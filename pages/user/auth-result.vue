<template>
  <view class="page-container auth-result">
    <view class="page-header">
      <AppHeader title="认证成功" show-back />
    </view>
    <view class="page-body auth-result__body">
      <view class="auth-result__check flex-center">✓</view>
      <text class="auth-result__title">认证成功</text>
      <text class="auth-result__desc">您的身份已通过学术系统校验</text>

      <view v-if="userStore.detail" class="auth-result__card">
        <view class="auth-result__row flex-between">
          <text>真实姓名</text>
          <text>{{ userStore.detail.name }}</text>
        </view>
        <view class="auth-result__row flex-between">
          <text>学号</text>
          <text>{{ userStore.detail.studentId }}</text>
        </view>
        <view v-if="userStore.detail.college" class="auth-result__row">
          <text>所在院系</text>
          <view>{{ userStore.detail.college }}</view>
        </view>
        <view v-if="userStore.detail.major" class="auth-result__row">
          <text>修读专业</text>
          <view>{{ userStore.detail.major }}</view>
        </view>
      </view>

      <button class="auth-result__button" @tap="backMine">返回个人中心 ›</button>
    </view>
  </view>
</template>

<script setup>
import { onMounted } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import { useUserStore } from "@/store/user";

const userStore = useUserStore();

function backMine() {
  uni.switchTab({ url: "/pages/mine/index" });
}

onMounted(() => userStore.fetchProfile(true));
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.auth-result {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-56 $spacing-32;
    text-align: center;
  }

  &__check {
    width: 128rpx;
    height: 128rpx;
    margin: 0 auto $spacing-48;
    border-radius: $radius-full;
    background: $tertiary_container;
    color: $tertiary;
    font-size: $font-size-4xl-rpx;
  }

  &__title {
    display: block;
    color: $text-primary;
    font-size: $font-size-xl-rpx;
  }

  &__desc {
    display: block;
    margin-top: $spacing-16;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__card {
    margin-top: $spacing-56;
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
    text-align: left;
  }

  &__row {
    padding: $spacing-24 0;
    box-shadow: inset 0 -1rpx 0 $border-light;
  }

  &__row text:first-child {
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__row text:last-child,
  &__row view {
    margin-top: $spacing-12;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__button {
    height: 104rpx;
    margin-top: $spacing-48;
    border-radius: $radius-2xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-base-rpx;
  }
}
</style>
