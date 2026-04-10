<template>
  <view class="page-container">
    <!-- 冲突检测卡片 -->
    <view class="card">
      <view class="text-title mb-30">冲突检测</view>
      <view class="text-content">当前已选课程无时间冲突</view>
    </view>

    <!-- 名额刷新卡片 -->
    <view class="card mt-20">
      <view class="text-title mb-30">名额刷新</view>
      <view class="text-content">待抢课程</view>
      <view class="mt-20">
        <view class="list-item" v-for="item in waitList" :key="item.id">
          <view class="flex-between">
            <view>
              <view class="text-content">{{ item.name }}</view>
              <view class="text-tip mt-20">剩余名额 {{ item.quota }}</view>
            </view>
            <view class="btn btn-small">刷新</view>
          </view>
        </view>
      </view>
    </view>

    <empty v-if="!waitList.length" content="暂无待抢课程" />
  </view>
</template>

<script setup>
import { ref } from 'vue'
import empty from '@/components/empty.vue'

// 模拟待抢课程数据
const waitList = ref([
  { id: 1, name: 'Python数据分析', quota: 3 },
  { id: 2, name: 'UI设计基础', quota: 5 }
])
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
.btn-small {
  width: auto;
}
</style>