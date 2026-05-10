<template>
  <view class="page-container settings-page">
    <view class="page-header">
      <AppHeader title="系统设置" show-back>
        <template #right>
          <image class="settings-page__search" src="/static/icons/search.png" mode="aspectFit" />
        </template>
      </AppHeader>
    </view>
    <view class="page-body settings-page__body">
      <view class="settings-page__hero flex-start">
        <view class="settings-page__hero-icon flex-center">
          <image src="/static/icons/system_settings.png" mode="aspectFit" />
        </view>
        <view>
          <text>设置</text>
          <text>定制您的校园一站式服务体验</text>
        </view>
      </view>

      <text class="settings-page__label">账户与个人</text>
      <view class="settings-page__group">
        <view class="settings-page__row" @tap="featureUnavailable">
          <view class="settings-page__row-main flex-start">
            <view class="settings-page__row-icon settings-page__row-icon--blue flex-center">
              <image src="/static/icons/system_safe.png" mode="aspectFit" />
            </view>
            <view class="settings-page__row-copy"><text>账号与安全</text><text>保护您的校园数字身份</text></view>
          </view>
          <image class="settings-page__arrow" src="/static/icons/arrow_right.png" mode="aspectFit" />
        </view>
        <view class="settings-page__row" @tap="featureUnavailable">
          <view class="settings-page__row-main flex-start">
            <view class="settings-page__row-icon settings-page__row-icon--green flex-center">
              <image src="/static/icons/system_profile.png" mode="aspectFit" />
            </view>
            <view class="settings-page__row-copy"><text>个人中心设置</text><text>管理名片、勋章与个人展示</text></view>
          </view>
          <image class="settings-page__arrow" src="/static/icons/arrow_right.png" mode="aspectFit" />
        </view>
      </view>

      <text class="settings-page__label">应用配置</text>
      <view class="settings-page__group">
        <view class="settings-page__row" @tap="featureUnavailable">
          <view class="settings-page__row-main flex-start">
            <view class="settings-page__row-icon settings-page__row-icon--blue-light flex-center">
              <image src="/static/icons/system_common.png" mode="aspectFit" />
            </view>
            <view class="settings-page__row-copy"><text>通用设置</text><text>语言、主题、多端同步</text></view>
          </view>
          <image class="settings-page__arrow" src="/static/icons/arrow_right.png" mode="aspectFit" />
        </view>
        <view class="settings-page__row" @tap="featureUnavailable">
          <view class="settings-page__row-main flex-start">
            <view class="settings-page__row-icon settings-page__row-icon--red flex-center">
              <image src="/static/icons/system_private.png" mode="aspectFit" />
            </view>
            <view class="settings-page__row-copy"><text>隐私管理</text><text>权限可见性与数据脱敏</text></view>
          </view>
          <image class="settings-page__arrow" src="/static/icons/arrow_right.png" mode="aspectFit" />
        </view>
      </view>

      <view class="settings-page__version">
        <view class="settings-page__version-head flex-between">
          <view>
            <text class="settings-page__badge">NEW VERSION AVAILABLE</text>
            <text class="settings-page__version-title">版本更新检测</text>
            <text class="settings-page__version-desc">当前版本: v2.4.8 (Stable)</text>
          </view>
          <view class="settings-page__rocket flex-center">
            <image src="/static/icons/system_rocket.png" mode="aspectFit" />
          </view>
        </view>
        <button @tap="checkVersion">
          <text>立即检查更新</text>
          <image src="/static/icons/export_icon.png" mode="aspectFit" />
        </button>
      </view>

      <button class="settings-page__switch" @tap="featureUnavailable">切换账号</button>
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

function featureUnavailable() {
  uni.showToast({ title: "该功能暂未开通", icon: "none" });
}

function checkVersion() {
  featureUnavailable();
}

function logout() {
  uni.showModal({
    title: "提示",
    content: "确定要退出登录吗？",
    confirmText: "退出登录",
    cancelText: "取消",
    confirmColor: "#ef4444",
    success: (res) => {
      if (res.confirm) {
        authStore.logout();
        uni.reLaunch({ url: "/pages/login/index" });
      }
    },
  });
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.settings-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-48;
  }

  &__search {
    width: 40rpx;
    height: 40rpx;
  }

  &__hero {
    margin-bottom: $spacing-56;
  }

  &__hero-icon {
    width: 112rpx;
    height: 112rpx;
    margin-right: $spacing-32;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, #0b6ead, #63aefe);
    box-shadow: 0 14rpx 28rpx rgba(0, 103, 182, 0.18);
  }

  &__hero-icon image {
    width: 56rpx;
    height: 56rpx;
  }

  &__hero > view text:first-child {
    display: block;
    color: $text-primary;
    font-size: $font-size-2xl-rpx;
    font-weight: $font-weight-bold;
  }

  &__hero > view text:last-child,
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

  &__group {
    margin-bottom: $spacing-40;
  }

  &__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 128rpx;
    padding: 0 $spacing-32;
    box-shadow: inset 0 -1rpx 0 $border-light;
  }

  &__row-main {
    flex: 1;
    min-width: 0;
  }

  &__row-icon {
    width: 64rpx;
    height: 64rpx;
    margin-right: $spacing-24;
    flex-shrink: 0;
    border-radius: $radius-lg;
    background: $surface_container_low;
  }

  &__row-icon image {
    width: 36rpx;
    height: 36rpx;
  }

  &__row-icon--blue {
    background: #e9f2fb;
  }

  &__row-icon--green {
    background: #edf8e9;
  }

  &__row-icon--blue-light {
    background: #eef4ff;
  }

  &__row-icon--red {
    background: #fff0f2;
  }

  &__row-copy {
    flex: 1;
    min-width: 0;
  }

  &__row-copy text:first-child {
    display: block;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__row-copy text:last-child {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__arrow {
    width: 24rpx;
    height: 24rpx;
    margin-left: $spacing-24;
  }

  &__version {
    margin-top: $spacing-56;
    padding: $spacing-40;
    background: #eaf0ff;
  }

  &__version-head {
    align-items: flex-start;
  }

  &__badge,
  &__version-title,
  &__version-desc {
    display: block;
  }

  &__badge {
    width: fit-content;
    padding: $spacing-4 $spacing-16;
    border-radius: $radius-xl;
    background: $primary;
    color: $on_primary;
    font-size: 18rpx;
  }

  &__version-title {
    margin-top: $spacing-20;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__version-desc {
    margin-top: $spacing-12;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__rocket {
    flex-shrink: 0;
    width: 92rpx;
    height: 92rpx;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
  }

  &__rocket image {
    width: 48rpx;
    height: 48rpx;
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
    display: flex;
    align-items: center;
    justify-content: center;
    background: $primary;
    color: $on_primary;
    font-size: $font-size-base-rpx;
  }

  &__version button image {
    width: 24rpx;
    height: 24rpx;
    margin-left: $spacing-10;
    filter: brightness(0) invert(1);
  }

  &__switch {
    background: $surface_container_low;
    color: $text-primary;
  }

  &__logout {
    background: $bg-warning;
    color: $error-color;
  }
}
</style>
