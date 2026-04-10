<template>
  <view class="page-container">
    <!-- 顶部标签栏（全局规范） -->
    <view class="top-tabs">
      <view 
        class="top-tab" 
        :class="{ active: activeTab === 0 }"
        @click="activeTab = 0"
      >
        全部反馈
      </view>
      <view 
        class="top-tab" 
        :class="{ active: activeTab === 1 }"
        @click="activeTab = 1"
      >
        我的反馈
      </view>
    </view>

    <!-- 全部反馈列表 -->
    <view v-if="activeTab === 0">
      <view 
        v-for="item in allList" 
        :key="item.id"
        class="list-item"
        @click="goDetail(item.id)"
      >
        <view class="flex-between">
          <view class="text-title flex-1">{{ item.title }}</view>
          <view class="tag" :style="{ background: item.status === '已回复' ? '#e8f4f8' : '#f5f5f5' }">
            {{ item.status }}
          </view>
        </view>
        <view class="text-desc mt-20">{{ item.content }}</view>
        <view class="text-tip mt-20 flex-between">
          <text>{{ item.time }}</text>
          <text>点击查看详情</text>
        </view>
      </view>
      <!-- 空数据 -->
      <empty v-if="allList.length === 0" text="暂无公开反馈" />
    </view>

    <!-- 我的反馈列表 -->
    <view v-else>
      <view 
        v-for="item in myList" 
        :key="item.id"
        class="list-item"
        @click="goDetail(item.id)"
      >
        <view class="flex-between">
          <view class="text-title flex-1">{{ item.title }}</view>
          <view class="tag" :style="{ background: item.status === '已回复' ? '#e8f4f8' : '#f5f5f5' }">
            {{ item.status }}
          </view>
        </view>
        <view class="text-desc mt-20">{{ item.content }}</view>
        <view class="text-tip mt-20 flex-between">
          <text>{{ item.time }}</text>
          <text>点击查看详情</text>
        </view>
      </view>
      <!-- 空数据 -->
      <empty v-if="myList.length === 0" text="你还未提交任何反馈" />
    </view>

    <!-- 固定提交按钮（悬浮底部） -->
    <view class="p-30" style="position: fixed; bottom: 120rpx; left: 0; right: 0; background: #f5f5f5;">
      <button class="btn" @click="goPublish">
		<text>提交反馈</text>
      </button>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 顶部标签激活状态
const activeTab = ref(0)

// 模拟数据：全部反馈列表
const allList = ref([
  { id: 1, title: '校园网络卡顿问题', content: '宿舍区晚间网络经常掉线，希望尽快修复', status: '已回复', time: '2026-04-01' },
  { id: 2, title: '食堂菜品建议', content: '希望增加清淡菜品，满足不同口味需求', status: '待处理', time: '2026-04-02' }
])

// 模拟数据：我的反馈列表
const myList = ref([
  { id: 3, title: '图书馆座位不足', content: '期末复习座位紧张，建议增加座位', status: '已回复', time: '2026-04-03' }
])

// 跳转详情页
const goDetail = (id) => {
  uni.navigateTo({ url: `/pages/feedback/detail?id=${id}` })
}

// 跳转提交页
const goPublish = () => {
  uni.navigateTo({ url: '/pages/feedback/publish' })
}
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
@import '@/styles/variables.scss';
</style>