<template>
  <view class="page-container">
    <!-- 顶部标签栏（全局规范） -->
    <view class="top-tabs">
      <view 
        class="top-tab" 
        :class="{ active: activeTab === 0 }"
        @click="switchTab(0)"
      >
        全部反馈
      </view>
      <view 
        class="top-tab" 
        :class="{ active: activeTab === 1 }"
        @click="switchTab(1)"
      >
        我的反馈
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="feedbackStore.isLoading" class="loading-container">
      <text>加载中...</text>
    </view>

    <!-- 全部反馈列表 -->
    <view v-else-if="activeTab === 0">
      <view 
        v-for="(item, index) in feedbackStore.feedbackList" 
        :key="item.id || index"
        class="list-item"
        @click="goDetail(item.id)"
      >
        <view class="flex-between">
          <view class="text-title flex-1">{{ item.title }}</view>
          <view class="tag" :style="{ background: item.status === 'replied' ? '#e8f4f8' : '#f5f5f5' }">
            {{ item.status === 'replied' ? '已回复' : '待处理' }}
          </view>
        </view>
        <view class="text-desc mt-20">{{ item.content }}</view>
        <view class="text-tip mt-20 flex-between">
          <text>{{ item.created_at || item.time }}</text>
          <text>点击查看详情</text>
        </view>
      </view>
      <!-- 空数据 -->
      <empty v-if="feedbackStore.feedbackList.length === 0" text="暂无公开反馈" />
    </view>

    <!-- 我的反馈列表 -->
    <view v-else>
      <view 
        v-for="(item, index) in feedbackStore.myFeedbackList" 
        :key="item.id || index"
        class="list-item"
        @click="goDetail(item.id)"
      >
        <view class="flex-between">
          <view class="text-title flex-1">{{ item.title }}</view>
          <view class="tag" :style="{ background: item.status === 'replied' ? '#e8f4f8' : '#f5f5f5' }">
            {{ item.status === 'replied' ? '已回复' : '待处理' }}
          </view>
        </view>
        <view class="text-desc mt-20">{{ item.content }}</view>
        <view class="text-tip mt-20 flex-between">
          <text>{{ item.created_at || item.time }}</text>
          <text>点击查看详情</text>
        </view>
      </view>
      <!-- 空数据 -->
      <empty v-if="feedbackStore.myFeedbackList.length === 0" text="你还未提交任何反馈" />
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
import { ref, onMounted } from 'vue'
import empty from '@/components/empty.vue'
import { useFeedbackStore } from '@/store/feedback'

// 顶部标签激活状态
const activeTab = ref(0)

// 反馈 store
const feedbackStore = useFeedbackStore()

// 切换标签
const switchTab = async (tab) => {
  activeTab.value = tab
  if (tab === 0) {
    await feedbackStore.fetchFeedbackList()
  } else {
    await feedbackStore.fetchMyFeedbackList()
  }
}

// 跳转详情页
const goDetail = (id) => {
  uni.navigateTo({ url: `/pages/feedback/detail?id=${id}` })
}

// 跳转提交页
const goPublish = () => {
  uni.navigateTo({ url: '/pages/feedback/publish' })
}

// 页面加载时获取数据
onMounted(async () => {
  try {
    await feedbackStore.fetchFeedbackList()
  } catch (error) {
    console.error('获取反馈列表失败:', error)
  }
})
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
@import '@/styles/variables.scss';
</style>