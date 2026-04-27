<template>
  <view class="page-container about-page">
    <view class="page-header">
      <AppHeader title="关于我们" show-back>
        <template #right>
          <text class="about-page__share">⌯</text>
        </template>
      </AppHeader>
    </view>
    <view class="page-body about-page__body">
      <view class="about-page__logo flex-center">
        <text>□</text>
      </view>
      <text class="about-page__title">校园一站式服务</text>
      <text class="about-page__version">Version 2.4.0 (Build 2024)</text>

      <view class="about-page__intro">
        <view class="about-page__intro-title flex-start">
          <view></view>
          <text>应用介绍</text>
        </view>
        <text class="about-page__intro-text">
          Academic Atelier 致力于为校园学习与生活提供统一入口，将学术进度、校园社交与生活服务组织在同一套轻量体验中。
        </text>
      </view>

      <view class="about-page__developer flex-between">
        <view class="flex-start">
          <IconBox class="about-page__developer-icon" glyph="人" />
          <view>
            <text>一个小菜鸡</text>
            <text>个人独立开发</text>
          </view>
        </view>
        <text>›</text>
      </view>

      <view class="about-page__features flex-between">
        <view>
          <IconBox class="about-page__feature-icon" glyph="✓" tone="green" />
          <text>安全认证</text>
          <text>多重加密防护</text>
        </view>
        <view>
          <IconBox class="about-page__feature-icon" glyph="○" />
          <text>全球同步</text>
          <text>支持 12 种语言</text>
        </view>
      </view>

      <text class="about-page__contact-title">联系我们</text>
      <view class="about-page__contact">
        <view class="flex-between">
          <text>官方邮箱</text>
          <text>hi@atelier.edu</text>
        </view>
        <view class="flex-between">
          <text>官方网站</text>
          <text>www.atelier.edu</text>
        </view>
        <view class="flex-between">
          <text>用户协议与隐私</text>
          <text>□</text>
        </view>
      </view>

      <text class="about-page__quote">"Academic life, curated with intention."</text>
    </view>
    <TabShell active="/pages/mine/index" />
  </view>
</template>

<script setup>
import AppHeader from "@/components/AppHeader.vue";
import IconBox from "@/components/IconBox.vue";
import TabShell from "@/components/TabShell.vue";
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.about-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-48;
    text-align: center;
  }

  &__share {
    color: $text-primary;
    font-size: $font-size-xl-rpx;
  }

  &__logo {
    width: 144rpx;
    height: 144rpx;
    margin: 0 auto $spacing-40;
    border-radius: $radius-2xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    box-shadow: $shadow-md;
  }

  &__logo text {
    color: $on_primary;
    font-size: $font-size-3xl-rpx;
  }

  &__title {
    display: block;
    color: $text-primary;
    font-size: $font-size-3xl-rpx;
  }

  &__version {
    display: block;
    width: 300rpx;
    margin: $spacing-24 auto $spacing-56;
    color: $text-secondary;
    font-size: $font-size-base-rpx;
    line-height: 1.4;
  }

  &__intro,
  &__developer,
  &__contact {
    border-radius: $radius-xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__intro {
    padding: $spacing-40;
    text-align: left;
  }

  &__intro-title view {
    width: 8rpx;
    height: 48rpx;
    margin-right: $spacing-20;
    border-radius: $radius-sm;
    background: $primary;
  }

  &__intro-title text {
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__intro-text {
    display: block;
    margin-top: $spacing-32;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.8;
  }

  &__developer {
    margin-top: $spacing-32;
    padding: $spacing-32;
    text-align: left;
  }

  &__developer-icon {
    width: 80rpx;
    height: 80rpx;
    margin-right: $spacing-24;
  }

  &__developer view view text:first-child {
    display: block;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__developer view view text:last-child {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__features {
    margin-top: $spacing-32;
  }

  &__features view {
    width: 47%;
    padding: $spacing-32;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
    text-align: left;
  }

  &__feature-icon {
    width: 48rpx;
    height: 48rpx;
    margin-bottom: $spacing-20;
  }

  &__features text:nth-child(2) {
    display: block;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__features text:last-child {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__contact-title {
    display: block;
    margin: $spacing-40 0 $spacing-16;
    color: $text-primary;
    font-size: $font-size-base-rpx;
    text-align: left;
  }

  &__contact {
    overflow: hidden;
  }

  &__contact view {
    min-height: 96rpx;
    padding: 0 $spacing-32;
    box-shadow: inset 0 -1rpx 0 $border-light;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__contact view text:last-child {
    color: $text-secondary;
    max-width: 260rpx;
    text-align: right;
  }

  &__quote {
    display: block;
    margin-top: $spacing-40;
    color: $text-placeholder;
    font-size: $font-size-xs-rpx;
  }
}
</style>
