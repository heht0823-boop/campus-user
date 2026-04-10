<template>
  <view class="page-container">
    <view class="p-30">
      <text class="text-title title">考试详情</text>
    </view>

    <view class="card mt-20">
      <!-- 课程名称 -->
      <view class="card-line pb-30 mb-30">
        <text class="text-content">{{ detail.courseName }}</text>
        <view class="tag mt-20">{{ detail.examType }}</view>
      </view>

      <!-- 详情列表 -->
      <view class="list-item">
        <view class="flex-between">
          <text class="text-desc">考试时间</text>
          <text class="text-title">{{ detail.examTime }}</text>
        </view>
      </view>
      <view class="list-item">
        <view class="flex-between">
          <text class="text-desc">考试地点</text>
          <text class="text-title">{{ detail.examAddress }}</text>
        </view>
      </view>
      <view class="list-item">
        <view class="flex-between">
          <text class="text-desc">监考老师</text>
          <text class="text-title">{{ detail.teacherName }}</text>
        </view>
      </view>
      <view class="list-item">
        <view class="flex-between">
          <text class="text-desc">考试时长</text>
          <text class="text-title">{{ detail.duration }}</text>
        </view>
      </view>

      <!-- 考试须知 -->
      <view class="p-30 bg-light mt-20" style="border-radius: 16rpx;">
        <text class="text-desc mb-20" style="display:block;font-weight:bold">考试须知</text>
        <text class="text-tip" style="white-space:pre-line;line-height:1.6">{{ detail.notice }}</text>
      </view>
    </view>

    <!-- 操作按钮 -->
    <view class="p-30 mt-30">
      <view class="btn">查看考场分布图</view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 固定模拟数据，后期你自己替换成接口/传参
const detail = ref({
  id: 1,
  courseName: '大学计算机基础',
  examType: '期末考试',
  examTime: '2026-04-10 09:00-11:00',
  examAddress: '第一教学楼201教室',
  teacherName: '张老师',
  duration: '120分钟',
  notice: '1. 携带学生证、身份证\n2. 禁止携带手机、智能手表\n3. 开考15分钟后禁止入场\n4. 考试结束前不得提前交卷'
})
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
@import '@/styles/variables.scss';
</style>