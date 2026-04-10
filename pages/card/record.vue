<template>
  <view class="page-container">
    <view class="card" v-for="item in recordList" :key="item.id">
      <view class="flex-between">
        <view>
          <text class="text-content">{{ item.title }}</text>
          <view class="text-tip mt-10">{{ item.time }}</view>
        </view>
        <text class="text-main" :style="{ color: item.type == 0 ? '#333' : '#1296db' }">
          {{ item.type == 0 ? '-' : '+' }}¥{{ item.money }}
        </text>
      </view>
    </view>

    <empty v-if="recordList.length === 0" content="暂无交易记录" />
  </view>
</template>

<script setup>
import { ref } from 'vue'
import empty from '@/components/empty.vue'

// 交易记录模拟数据
const recordList = ref([
  { id: 1, title: '一食堂早餐', time: '2026-04-05 07:30', money: '8.00', type: 0 },
  { id: 2, title: '校园超市', time: '2026-04-04 18:20', money: '12.50', type: 0 },
  { id: 3, title: '微信充值', time: '2026-04-03 12:10', money: '100.00', type: 1 },
  { id: 4, title: '二食堂午餐', time: '2026-04-02 12:00', money: '15.00', type: 0 }
])
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
@import '@/styles/variables.scss';

.mt-10 {
  margin-top: 10rpx;
}
</style>