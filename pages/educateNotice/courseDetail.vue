<template>
  <view class="course-detail-page">
    <view class="course-detail-page__card">
      <view class="course-detail-page__title">{{ info.name }}</view>
      <view class="course-detail-page__subtitle">{{ info.teacher }}｜{{ info.college }}</view>
    </view>

    <view class="course-detail-page__card course-detail-page__card--info">
      <view class="course-detail-page__info-item">课程时间：{{ info.time }}</view>
      <view class="course-detail-page__info-item">学分：{{ info.credit }}</view>
      <view class="course-detail-page__info-item">地点：{{ info.address }}</view>
      <view class="course-detail-page__info-item">容量：{{ info.count }}人</view>
    </view>

    <view class="course-detail-page__action">
      <view class="course-detail-page__btn" :class="{ 'course-detail-page__btn--selected': info.selected }">
        {{ info.selected ? '已选该课程' : '确认选课' }}
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
const info = ref({
  name: '高等数学',
  teacher: '李教授',
  college: '数理学院',
  time: '周三 3-4节',
  credit: 4,
  address: '一教203',
  count: 120,
  selected: false
})
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.course-detail-page {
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

    &--info {
      .course-detail-page__info-item {
        margin-bottom: $spacing-20;

        &:last-child {
          margin-bottom: 0;
        }
      }
    }
  }

  &__title {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
    margin-bottom: $spacing-20;
  }

  &__subtitle {
    font-size: $font-size-base;
    color: $text-secondary;
  }

  &__info-item {
    font-size: $font-size-base;
    color: $text-primary;
  }

  &__action {
    padding: $spacing-32;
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

    &--selected {
      background-color: $bg-gray;
      color: $text-regular;
    }
  }
}
</style>