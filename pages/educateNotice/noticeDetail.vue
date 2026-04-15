<template>
  <view class="notice-detail-page">
    <view class="notice-detail-page__card">
      <view class="notice-detail-page__title">{{ info.title }}</view>
      <view class="notice-detail-page__meta">{{ info.date }}｜教务处</view>
    </view>
    <view class="notice-detail-page__card notice-detail-page__card--content">
      <view class="notice-detail-page__content">{{ info.content }}</view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
const info = ref({
  title: '2026春季学期选课时间通知',
  date: '2026-04-06',
  content: '各位同学：\n\n2026春季选课将于4月10日 08:00开启，4月15日 18:00关闭。\n请按时登录系统选课，逾期不予补选。'
})
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.notice-detail-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding: $spacing-24;
  padding-bottom: 96rpx;

  &__card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    padding: $spacing-24;
    margin-bottom: $spacing-20;

    &--content {
      .notice-detail-page__content {
        line-height: $line-height-lg;
        white-space: pre-wrap;
      }
    }
  }

  &__title {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
    margin-bottom: $spacing-20;
  }

  &__meta {
    font-size: $font-size-sm;
    color: $text-secondary;
  }

  &__content {
    font-size: $font-size-base;
    color: $text-primary;
    line-height: $line-height-lg;
  }
}
</style>