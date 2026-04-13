<template>
  <view class="page-container">
    <!-- 加载状态 -->
    <view v-if="feedbackStore.isLoading" class="loading-container">
      <text>加载中...</text>
    </view>

    <view v-else>
      <!-- 反馈信息卡片 -->
      <view class="card">
        <view class="flex-between">
          <text class="text-title">{{ feedbackStore.feedbackDetail?.title || '加载中' }}</text>
          <view class="tag" :style="{ background: feedbackStore.feedbackDetail?.status === 'replied' ? '#e8f4f8' : '#f5f5f5' }">
            {{ feedbackStore.feedbackDetail?.status === 'replied' ? '已回复' : '待处理' }}
          </view>
        </view>
        <view class="divider mt-20 mb-20"></view>
        <text class="text-content">{{ feedbackStore.feedbackDetail?.content || '加载中' }}</text>
        <view class="text-tip mt-30" style="text-align: right;">
          提交时间：{{ feedbackStore.feedbackDetail?.created_at || '加载中' }}
        </view>
      </view>

      <!-- 管理员回复（有则展示，无则隐藏） -->
      <view class="card mt-20" v-if="feedbackStore.feedbackDetail?.admin_reply">
        <text class="text-title main">官方回复</text>
        <view class="divider mt-20 mb-20"></view>
        <text class="text-content">{{ feedbackStore.feedbackDetail?.admin_reply }}</text>
        <view class="text-tip mt-30" style="text-align: right;">
          回复时间：{{ feedbackStore.feedbackDetail?.reply_time || '加载中' }}
        </view>
      </view>

      <!-- 无回复提示 -->
      <view class="card mt-20" v-else>
        <text class="text-desc" style="text-align: center;">暂无回复，请耐心等待</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { onMounted } from 'vue'
import { useFeedbackStore } from '@/store/feedback'

// 反馈 store
const feedbackStore = useFeedbackStore()

// 页面加载时获取数据
onMounted(async () => {
  try {
    const feedbackId = uni.getLaunchOptionsSync().query.id
    if (feedbackId) {
      await feedbackStore.fetchFeedbackDetail(feedbackId)
    }
  } catch (error) {
    console.error('获取反馈详情失败:', error)
  }
})
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
@import '@/styles/variables.scss';
</style>