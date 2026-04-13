<template>
  <view class="page-container">
    <!-- 加载状态 -->
    <view v-if="cardStore.isLoading" class="loading-container">
      <text>加载中...</text>
    </view>

    <view v-else>
      <view class="card" v-for="(item, index) in cardStore.records" :key="item.id || index">
        <view class="flex-between">
          <view>
            <text class="text-content">{{ item.description || item.title }}</text>
            <view class="text-tip mt-10">{{ item.created_at || item.time }}</view>
          </view>
          <text class="text-main" :style="{ color: item.type == 0 ? '#333' : '#1296db' }">
            {{ item.type == 0 ? '-' : '+' }}¥{{ item.amount || item.money }}
          </text>
        </view>
      </view>

      <empty v-if="cardStore.records.length === 0" content="暂无交易记录" />
    </view>
  </view>
</template>

<script setup>
import { onMounted } from 'vue'
import empty from '@/components/empty.vue'
import { useCardStore } from '@/store/card'

// 校园卡 store
const cardStore = useCardStore()

// 页面加载时获取数据
onMounted(async () => {
  try {
    await cardStore.fetchCardRecords({ page: 1, limit: 20 })
  } catch (error) {
    console.error('获取交易记录失败:', error)
  }
})
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
@import '@/styles/variables.scss';

.mt-10 {
  margin-top: 10rpx;
}
</style>