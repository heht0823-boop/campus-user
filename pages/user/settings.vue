<template>
  <view class="page-container settings-page">
    <view class="page-header">
      <AppHeader title="系统设置" show-back>
        <template #right>
          <text class="settings-page__search">⌕</text>
        </template>
      </AppHeader>
    </view>
    <view class="page-body settings-page__body">
      <view class="settings-page__hero flex-start">
        <image src="http://default.png" mode="aspectFit" />
        <view>
          <text>设置</text>
          <text>定制您的校园一站式服务体验</text>
        </view>
      </view>

      <text class="settings-page__label">账户与个人</text>
      <view class="settings-page__group">
        <view class="settings-page__row" @tap="go('/pages/user/auth')">
          <image src="http://default.png" mode="aspectFit" />
          <view><text>账号与安全</text><text>保护您的校园数字身份</text></view>
          <text>›</text>
        </view>
        <view class="settings-page__row" @tap="go('/pages/user/profile')">
          <image src="http://default.png" mode="aspectFit" />
          <view><text>个人中心设置</text><text>管理名片、勋章与个人展示</text></view>
          <text>›</text>
        </view>
      </view>

      <text class="settings-page__label">应用配置</text>
      <view class="settings-page__group">
        <view class="settings-page__row" @tap="go('/pages/user/notify')">
          <image src="http://default.png" mode="aspectFit" />
          <view><text>通知设置</text><text>系统公告、订单与互动提醒</text></view>
          <text>›</text>
        </view>
        <view class="settings-page__row" @tap="go('/pages/user/about')">
          <image src="http://default.png" mode="aspectFit" />
          <view><text>关于我们</text><text>应用版本与联系方式</text></view>
          <text>›</text>
        </view>
      </view>

      <view class="settings-page__version">
        <text>版本更新检测</text>
        <text>当前版本: v2.4.8 (Stable)</text>
        <button @tap="checkVersion">立即检查更新</button>
      </view>

      <button class="settings-page__switch">切换账号</button>
      <button class="settings-page__logout" @tap="logout">退出当前登录</button>
    </view>
    <TabShell active="/pages/mine/index" />
  </view>
</template>

<script setup>
import AppHeader from "@/components/AppHeader.vue";
import TabShell from "@/components/TabShell.vue";
import { useAuthStore } from "@/store/auth";

const authStore = useAuthStore();

function go(path) {
  uni.navigateTo({ url: path });
}

function checkVersion() {
  uni.showToast({ title: "当前已是最新版本", icon: "none" });
}

function logout() {
  authStore.logout();
  uni.reLaunch({ url: "/pages/login/index" });
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.settings-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: $spacing-40;
  }

  &__search {
    color: $text-secondary;
    font-size: $font-size-xl-rpx;
  }

  &__hero {
    margin-bottom: $spacing-56;
  }

  &__hero image {
    width: 112rpx;
    height: 112rpx;
    margin-right: $spacing-32;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, $primary, $primary_container);
  }

  &__hero text:first-child {
    display: block;
    color: $text-primary;
    font-size: $font-size-2xl-rpx;
    font-weight: $font-weight-bold;
  }

  &__hero text:last-child,
  &__label {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__label {
    display: block;
    margin: $spacing-40 0 $spacing-16;
  }

  &__group,
  &__version {
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
    overflow: hidden;
  }

  &__row {
    display: flex;
    align-items: center;
    min-height: 128rpx;
    padding: 0 $spacing-32;
    box-shadow: inset 0 -1rpx 0 rgba(74, 85, 104, 0.08);
  }

  &__row image {
    width: 64rpx;
    height: 64rpx;
    margin-right: $spacing-24;
  }

  &__row view {
    flex: 1;
  }

  &__row view text:first-child {
    display: block;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__row view text:last-child {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__row > text {
    color: $text-secondary;
    font-size: $font-size-xl-rpx;
  }

  &__version {
    margin-top: $spacing-56;
    padding: $spacing-40;
    background: $surface_container_low;
  }

  &__version text:first-child {
    display: block;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__version text:nth-child(2) {
    display: block;
    margin-top: $spacing-12;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__version button,
  &__switch,
  &__logout {
    height: 88rpx;
    margin-top: $spacing-24;
    border-radius: $radius-lg;
    font-size: $font-size-sm-rpx;
  }

  &__version button {
    background: $primary;
    color: $on_primary;
  }

  &__switch {
    background: $surface_container_low;
    color: $text-primary;
  }

  &__logout {
    background: rgba(255, 59, 48, 0.08);
    color: $error-color;
  }
}
</style>
