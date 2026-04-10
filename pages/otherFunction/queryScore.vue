<template>
  <view class="page-container">
    <!-- 统计卡片 -->
    <view class="card">
      <view class="text-content">加权平均分</view>
      <view class="text-title mt-20">{{ scoreData.avgScore }}</view>
      <view class="text-tip mt-20">已修课程 {{ scoreData.total }} 门</view>
    </view>

    <!-- 成绩列表 -->
    <view class="mt-20">
      <view class="card" v-for="item in scoreData.list" :key="item.id">
        <view class="flex-between">
          <view>
            <view class="text-content">{{ item.name }}</view>
            <view class="text-tip mt-20">{{ item.credit }} 学分</view>
          </view>
          <view class="text-title">{{ item.score }}</view>
        </view>
      </view>
    </view>

    <empty v-if="!scoreData.list.length" content="暂无成绩数据" />
  </view>
</template>

<script setup>
import { ref } from 'vue'
import empty from '@/components/empty.vue'

// 模拟成绩数据
const scoreData = ref({
  avgScore: '85.6',
  total: 6,
  list: [
    { id: 1, name: '大学英语', credit: 2, score: '90' },
    { id: 2, name: '高等数学', credit: 4, score: '82' },
    { id: 3, name: '大学物理', credit: 3, score: '88' },
    { id: 4, name: '程序设计', credit: 4, score: '85' }
  ]
})
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
</style>