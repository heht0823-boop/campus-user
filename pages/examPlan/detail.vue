<template>
  <view class="">
    <!-- 加载状态 -->
    <view v-if="examStore.isLoading" class="">
      <text class="">加载中...</text>
    </view>

    <view v-else class="">
      <view class="">
        <!-- 课程名称 -->
        <view class="">
          <text class="">{{
            examStore.examDetail?.course_name || "加载中"
          }}</text>
          <view class="">{{
            examStore.examDetail?.exam_type || "加载中"
          }}</view>
        </view>

        <!-- 详情列表 -->
        <view class="">
          <view class="">
            <text class="">考试时间</text>
            <text class="">{{
              examStore.examDetail?.exam_time || "加载中"
            }}</text>
          </view>
          <view class="">
            <text class="">考试地点</text>
            <text class="">{{
              examStore.examDetail?.exam_place || "加载中"
            }}</text>
          </view>
          <view class="">
            <text class="">监考老师</text>
            <text class="">{{
              examStore.examDetail?.teacher || "加载中"
            }}</text>
          </view>
          <view class="">
            <text class="">考试时长</text>
            <text class="">{{
              examStore.examDetail?.duration || "加载中"
            }}</text>
          </view>
        </view>

        <!-- 考试须知 -->
        <view class="">
          <text class="">考试须知</text>
          <text class="">{{
            examStore.examDetail?.exam_notice || "加载中"
          }}</text>
        </view>
      </view>

      <!-- 操作按钮 -->
      <view class="">
        <view class="">查看考场分布图</view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { onLoad } from "@dcloudio/uni-app";
import { useExamStore } from "@/store/exam";

// 考试 store
const examStore = useExamStore();

// 页面加载时获取数据
onLoad((options) => {
  const id = options.id;
  if (id) {
    examStore.fetchExamDetail(id);
  }
});
</script>

<style scoped>

@import "@/styles/variables.scss";

  min-height: 100vh;
  background-color: $bg-page;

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
