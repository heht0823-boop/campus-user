<template>
  <view class="exam-detail-page">
    <!-- 页面标题 -->
    <view class="exam-detail-page__header">
      <text class="exam-detail-page__title">考试详情</text>
    </view>

    <!-- 加载状态 -->
    <view v-if="examStore.isLoading" class="exam-detail-page__loading">
      <text class="exam-detail-page__loading-text">加载中...</text>
    </view>

    <view v-else class="exam-detail-page__content">
      <view class="exam-detail-page__card">
        <!-- 课程名称 -->
        <view class="exam-detail-page__course-header">
          <text class="exam-detail-page__course-name">{{
            examStore.examDetail?.course_name || "加载中"
          }}</text>
          <view class="exam-detail-page__exam-type">{{
            examStore.examDetail?.exam_type || "加载中"
          }}</view>
        </view>

        <!-- 详情列表 -->
        <view class="exam-detail-page__info-list">
          <view class="exam-detail-page__info-item">
            <text class="exam-detail-page__info-label">考试时间</text>
            <text class="exam-detail-page__info-value">{{
              examStore.examDetail?.exam_time || "加载中"
            }}</text>
          </view>
          <view class="exam-detail-page__info-item">
            <text class="exam-detail-page__info-label">考试地点</text>
            <text class="exam-detail-page__info-value">{{
              examStore.examDetail?.exam_place || "加载中"
            }}</text>
          </view>
          <view class="exam-detail-page__info-item">
            <text class="exam-detail-page__info-label">监考老师</text>
            <text class="exam-detail-page__info-value">{{
              examStore.examDetail?.teacher || "加载中"
            }}</text>
          </view>
          <view class="exam-detail-page__info-item">
            <text class="exam-detail-page__info-label">考试时长</text>
            <text class="exam-detail-page__info-value">{{
              examStore.examDetail?.duration || "加载中"
            }}</text>
          </view>
        </view>

        <!-- 考试须知 -->
        <view class="exam-detail-page__notice">
          <text class="exam-detail-page__notice-title">考试须知</text>
          <text class="exam-detail-page__notice-content">{{
            examStore.examDetail?.exam_notice || "加载中"
          }}</text>
        </view>
      </view>

      <!-- 操作按钮 -->
      <view class="exam-detail-page__action">
        <view class="exam-detail-page__btn">查看考场分布图</view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useExamStore } from "@/store/exam";

// 考试 store
const examStore = useExamStore();

// 页面加载时获取数据
onMounted(async () => {
  try {
    const examId =
      uni.getStorageSync("examId") || uni.getLaunchOptionsSync().query.id;
    if (examId) {
      await examStore.fetchExamDetail(examId);
    }
  } catch (error) {
    console.error("获取考试详情失败:", error);
  }
});
</script>

<style scoped lang="scss">
@import "@/styles/variables.scss";

.exam-detail-page {
  min-height: 100vh;
  background-color: $bg-page;

  &__header {
    padding: $spacing-32;
  }

  &__title {
    font-size: $font-size-2xl;
    font-weight: $font-weight-bold;
    color: $text-primary;
  }

  &__loading {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 100rpx;

    &-text {
      color: $text-secondary;
      font-size: $font-size-base;
    }
  }

  &__content {
    padding: 0 $spacing-24;
  }

  &__card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    padding: $spacing-24;
    margin-top: $spacing-20;
  }

  &__course-header {
    padding-bottom: $spacing-32;
    margin-bottom: $spacing-32;
    border-bottom: $border-width solid $border-light;
  }

  &__course-name {
    font-size: $font-size-lg;
    font-weight: $font-weight-medium;
    color: $text-main;
    display: block;
    margin-bottom: $spacing-20;
  }

  &__exam-type {
    display: inline-block;
    font-size: $font-size-sm;
    padding: $spacing-8 $spacing-16;
    background-color: rgba($primary, 0.1);
    color: $primary;
    border-radius: $border-radius-full;
  }

  &__info-list {
    margin-bottom: $spacing-20;
  }

  &__info-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-20;

    &:last-child {
      margin-bottom: 0;
    }
  }

  &__info-label {
    font-size: $font-size-sm;
    color: $text-desc;
  }

  &__info-value {
    font-size: $font-size-sm;
    color: $text-title;
  }

  &__notice {
    background-color: $bg-light;
    border-radius: $border-radius-lg;
    padding: $spacing-32;
    margin-top: $spacing-20;
  }

  &__notice-title {
    font-size: $font-size-sm;
    font-weight: $font-weight-bold;
    color: $text-desc;
    display: block;
    margin-bottom: $spacing-20;
  }

  &__notice-content {
    font-size: $font-size-sm;
    color: $text-tip;
    line-height: $line-height-base;
    white-space: pre-line;
  }

  &__action {
    padding: $spacing-32;
    margin-top: $spacing-32;
  }

  &__btn {
    background-color: $primary;
    color: $text-white;
    border-radius: $border-radius-lg;
    padding: $spacing-20;
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    text-align: center;
    transition: $transition-base;

    &:active {
      opacity: 0.9;
    }
  }
}
</style>
