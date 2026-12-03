<template>
  <view class="page-container protocol-page">
    <view class="page-header">
      <AppHeader title="用户协议与隐私" show-back />
    </view>

    <view class="page-body protocol-page__body">
      <view class="protocol-page__hero">
        <text>协议说明</text>
        <text>校园一站式服务用户协议与隐私说明</text>
        <text>更新日期：2026-04-29</text>
      </view>

      <view class="protocol-page__card">
        <text class="protocol-page__section">一、服务范围</text>
        <text class="protocol-page__text">
          校园一站式服务为用户提供课程、成绩、课表、校园生活信息、消息通知及个人资料管理等功能。您在使用本服务时，应遵守学校管理规范及相关法律法规。
        </text>
      </view>

      <view class="protocol-page__card">
        <text class="protocol-page__section">二、账号与安全</text>
        <text class="protocol-page__text">
          您应妥善保管账号、登录凭证及设备安全。因您主动泄露、转借账号或在非可信环境中使用服务导致的风险，由您自行承担。
        </text>
      </view>

      <view class="protocol-page__card">
        <text class="protocol-page__section">三、信息收集与使用</text>
        <text class="protocol-page__text">
          为实现基础校园服务，我们会依据功能需要处理您的姓名、学号、联系方式、地址、课程与订单相关信息。相关信息仅用于身份核验、服务展示、订单履约和安全审计。
        </text>
      </view>

      <view class="protocol-page__card">
        <text class="protocol-page__section">四、隐私保护</text>
        <text class="protocol-page__text">
          我们会采取合理的技术与管理措施保护您的个人信息，不会在未经授权的情况下向无关第三方公开、出售或非法提供您的个人信息。
        </text>
      </view>

      <view class="protocol-page__card">
        <text class="protocol-page__section">五、用户行为规范</text>
        <text class="protocol-page__text">
          您不得发布违法、欺诈、侵权、骚扰或干扰校园秩序的信息。平台可根据实际情况对违规内容进行限制展示、移除或上报处理。
        </text>
      </view>

      <view class="protocol-page__card">
        <text class="protocol-page__section">六、协议更新</text>
        <text class="protocol-page__text">
          我们可能根据服务变化更新本协议。更新后继续使用本服务，即视为您已阅读并接受更新后的协议内容。
        </text>
      </view>
    </view>
  </view>
</template>

<script setup>
import AppHeader from "@/components/AppHeader.vue";
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.protocol-page {
  min-height: 100vh;
  color: $text-primary;

  &__body {
    display: block;
    min-height: calc(100vh - 44px);
    padding: $spacing-16 $spacing-32 $spacing-64;
  }

  &__icon {
    width: 38rpx;
    height: 38rpx;
  }

  &__hero {
    margin-bottom: $spacing-40;
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: linear-gradient(135deg, #eaf0ff, #f8fbff);
  }

  &__hero text {
    display: block;
  }

  &__hero text:first-child {
    color: $primary;
    font-size: $font-size-xs-rpx;
    letter-spacing: 4rpx;
  }

  &__hero text:nth-child(2) {
    margin-top: $spacing-16;
    color: $text-primary;
    font-size: $font-size-2xl-rpx;
    line-height: 1.35;
  }

  &__hero text:last-child {
    margin-top: $spacing-16;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__card {
    margin-bottom: $spacing-28;
    padding: $spacing-36;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 16rpx 40rpx rgba(56, 80, 130, 0.06);
  }

  &__section,
  &__text {
    display: block;
  }

  &__section {
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__text {
    margin-top: $spacing-20;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.6;
  }
}
</style>
