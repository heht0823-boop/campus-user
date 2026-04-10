<template>
  <view class="page-container">
    <view class="card">
      <view class="text-title">{{ info.name }}</view>
      <view class="text-tip mt-20">{{ info.teacher }}｜{{ info.college }}</view>
    </view>

    <view class="card mt-20">
      <view class="text-content">课程时间：{{ info.time }}</view>
      <view class="text-content mt-20">学分：{{ info.credit }}</view>
      <view class="text-content mt-20">地点：{{ info.address }}</view>
      <view class="text-content mt-20">容量：{{ info.count }}人</view>
    </view>

    <view class="p-30">
      <view class="btn" :class="{ 'bg-gray': info.selected }">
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
@import '@/styles/common.scss';
</style>