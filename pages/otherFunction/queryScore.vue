<template>
  <view class="page-container">
    <!-- 加载状态 -->
    <view v-if="scoreStore.isLoading" class="loading-container">
      <text>加载中...</text>
    </view>

    <view v-else>
      <!-- 统计卡片 -->
      <view class="card">
        <view class="text-content">加权平均分</view>
        <view class="text-title mt-20">{{ scoreStore.scoreSummary?.average || '0.0' }}</view>
        <view class="text-tip mt-20">已修课程 {{ scoreStore.scoreSummary?.course_count || 0 }} 门</view>
      </view>

      <!-- 成绩列表 -->
      <view class="mt-20">
        <view class="card" v-for="(item, index) in scoreStore.scoreList" :key="item.id || index">
          <view class="flex-between">
            <view>
              <view class="text-content">{{ item.course_name || item.name }}</view>
              <view class="text-tip mt-20">{{ item.credit || 0 }} 学分</view>
            </view>
            <view class="text-title">{{ item.score || 0 }}</view>
          </view>
        </view>
      </view>

      <empty v-if="scoreStore.scoreList.length === 0" content="暂无成绩数据" />
    </view>
  </view>
</template>

<script setup>
import { onMounted } from 'vue'
import empty from '@/components/empty.vue'
import { useScoreStore } from '@/store/score'

// 成绩 store
const scoreStore = useScoreStore()

// 页面加载时获取数据
onMounted(async () => {
  try {
    await scoreStore.fetchScoreSummary()
    await scoreStore.fetchScoreList()
  } catch (error) {
    console.error('获取成绩数据失败:', error)
  }
})
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
</style>