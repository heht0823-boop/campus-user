<template>
  <view class="page-container publish-page">
    <view class="page-header publish-page__header flex-between">
      <image class="publish-page__avatar" src="http://default.png" mode="aspectFill" />
      <text class="publish-page__title">发布信息</text>
      <text class="publish-page__close" @tap="back">×</text>
    </view>
    <view class="page-body publish-page__body">
      <text class="publish-page__label">选择发布类型</text>
      <view class="publish-page__types flex-wrap">
        <view
          v-for="item in types"
          :key="item.path"
          class="publish-page__type"
          :class="{ 'publish-page__type--active': activePath === item.path }"
          @tap="activePath = item.path"
        >
          <image src="http://default.png" mode="aspectFit" />
          <text>{{ item.title }}</text>
          <text>{{ item.subtitle }}</text>
        </view>
      </view>

      <view class="publish-page__form">
        <view class="publish-page__field">
          <text>标题*</text>
          <input v-model="preview.title" placeholder="给你的发布起个吸引人的标题..." />
        </view>
        <view class="publish-page__field">
          <text>详情描述*</text>
          <textarea v-model="preview.content" placeholder="描述一下具体情况、时间或具体要求..." />
        </view>
        <view class="publish-page__field">
          <text>地点*</text>
          <input v-model="preview.location" placeholder="输入相关地点或从地图选择" />
        </view>
      </view>

      <button class="publish-page__button" @tap="goNext">立即发布</button>
    </view>
  </view>
</template>

<script setup>
import { reactive, ref } from "vue";

const activePath = ref("/pages/life/publish-lost");
const preview = reactive({ title: "", content: "", location: "" });
const types = [
  { title: "失物招领", subtitle: "Lost & Found", path: "/pages/life/publish-lost" },
  { title: "校园跑腿", subtitle: "Campus Runner", path: "/pages/life/publish-errand" },
  { title: "二手交易", subtitle: "Pre-loved", path: "/pages/life/publish-second" },
];

function goNext() {
  uni.navigateTo({ url: activePath.value });
}

function back() {
  uni.navigateBack({ delta: 1 });
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.publish-page {
  min-height: 100vh;
  background: $surface;

  &__header {
    height: 96rpx;
    padding: 0 $spacing-40;
  }

  &__avatar {
    width: 64rpx;
    height: 64rpx;
    border-radius: $radius-full;
  }

  &__title {
    flex: 1;
    margin-left: $spacing-24;
    color: $text-primary;
    font-size: $font-size-xl-rpx;
  }

  &__close {
    color: $primary;
    font-size: $font-size-3xl-rpx;
  }

  &__body {
    padding: $spacing-32 $spacing-40;
  }

  &__label {
    display: block;
    margin-bottom: $spacing-24;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__type {
    width: 48%;
    min-height: 192rpx;
    margin-right: 4%;
    margin-bottom: $spacing-24;
    padding: $spacing-32;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__type:nth-child(2n) {
    margin-right: 0;
  }

  &__type--active {
    background: $primary;
    box-shadow: inset 0 0 0 4rpx $primary_container;
  }

  &__type image {
    width: 56rpx;
    height: 56rpx;
    margin-bottom: $spacing-20;
  }

  &__type text:nth-child(2) {
    display: block;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__type text:last-child {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__type--active text {
    color: $on_primary !important;
  }

  &__form {
    margin-top: $spacing-16;
    padding: $spacing-32;
    border-radius: $radius-2xl;
    background: $surface_container_low;
  }

  &__field {
    margin-bottom: $spacing-28;
  }

  &__field text {
    display: block;
    margin-bottom: $spacing-12;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__field input,
  &__field textarea {
    width: 100%;
    padding: 0 $spacing-28;
    border-radius: $radius-lg;
    background: $surface_container_lowest;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__field input {
    height: 88rpx;
  }

  &__field textarea {
    height: 180rpx;
    padding-top: $spacing-24;
  }

  &__button {
    height: 104rpx;
    margin-top: $spacing-56;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-base-rpx;
  }
}
</style>
