<template>
  <view class="page-container">
    <view class="p-30">
      <text class="text-title title">考试详情</text>
    </view>

    <!-- 加载状态 -->
    <view v-if="examStore.isLoading" class="loading-container">
      <text>加载中...</text>
    </view>

    <view v-else>
      <view class="card mt-20">
        <!-- 课程名称 -->
        <view class="card-line pb-30 mb-30">
          <text class="text-content">{{ examStore.examDetail?.course_name || '加载中' }}</text>
          <view class="tag mt-20">{{ examStore.examDetail?.exam_type || '加载中' }}</view>
        </view>

        <!-- 详情列表 -->
        <view class="list-item">
          <view class="flex-between">
            <text class="text-desc">考试时间</text>
            <text class="text-title">{{ examStore.examDetail?.exam_time || '加载中' }}</text>
          </view>
        </view>
        <view class="list-item">
          <view class="flex-between">
            <text class="text-desc">考试地点</text>
            <text class="text-title">{{ examStore.examDetail?.exam_place || '加载中' }}</text>
          </view>
        </view>
        <view class="list-item">
          <view class="flex-between">
            <text class="text-desc">监考老师</text>
            <text class="text-title">{{ examStore.examDetail?.teacher || '加载中' }}</text>
          </view>
        </view>
        <view class="list-item">
          <view class="flex-between">
            <text class="text-desc">考试时长</text>
            <text class="text-title">{{ examStore.examDetail?.duration || '加载中' }}</text>
          </view>
        </view>

        <!-- 考试须知 -->
        <view class="p-30 bg-light mt-20" style="border-radius: 16rpx;">
          <text class="text-desc mb-20" style="display:block;font-weight:bold">考试须知</text>
          <text class="text-tip" style="white-space:pre-line;line-height:1.6">{{ examStore.examDetail?.exam_notice || '加载中' }}</text>
        </view>
      </view>

      <!-- 操作按钮 -->
      <view class="p-30 mt-30">
        <view class="btn">查看考场分布图</view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useExamStore } from '@/store/exam'

// 考试 store
const examStore = useExamStore()

// 页面加载时获取数据
onMounted(async () => {
  try {
    const examId = uni.getStorageSync('examId') || uni.getLaunchOptionsSync().query.id
    if (examId) {
      await examStore.fetchExamDetail(examId)
    }
  } catch (error) {
    console.error('获取考试详情失败:', error)
  }
})
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
@import '@/styles/variables.scss';
</style>