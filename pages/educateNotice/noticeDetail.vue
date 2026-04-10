<template>
  <view class="page-container">
    <view class="card">
      <view class="text-title">{{ info.title }}</view>
      <view class="text-tip mt-20">{{ info.date }}｜教务处</view>
    </view>
    <view class="card mt-20">
      <view class="text-content">{{ info.content }}</view>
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
@import '@/styles/common.scss';
</style>