<template>
  <view class="page-container">
    <!-- 反馈信息卡片 -->
    <view class="card">
      <view class="flex-between">
        <text class="text-title">{{ detail.title }}</text>
        <view class="tag" :style="{ background: detail.status === '已回复' ? '#e8f4f8' : '#f5f5f5' }">
          {{ detail.status }}
        </view>
      </view>
      <view class="divider mt-20 mb-20"></view>
      <text class="text-content">{{ detail.content }}</text>
      <view class="text-tip mt-30" style="text-align: right;">
        提交时间：{{ detail.time }}
      </view>
    </view>

    <!-- 管理员回复（有则展示，无则隐藏） -->
    <view class="card mt-20" v-if="detail.reply">
      <text class="text-title main">官方回复</text>
      <view class="divider mt-20 mb-20"></view>
      <text class="text-content">{{ detail.reply }}</text>
      <view class="text-tip mt-30" style="text-align: right;">
        回复时间：{{ detail.replyTime }}
      </view>
    </view>

    <!-- 无回复提示 -->
    <view class="card mt-20" v-else>
      <text class="text-desc" style="text-align: center;">暂无回复，请耐心等待</text>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 详情数据（预留接口字段）
const detail = ref({})

// 模拟获取详情数据
const getDetailData = (id) => {
  // 模拟接口返回
  detail.value = {
    id: id,
    title: '图书馆座位不足',
    content: '期末复习座位紧张，建议增加座位，优化预约系统',
    status: '已回复',
    time: '2026-04-03 14:30',
    reply: '同学你好，已收到你的建议，我们会尽快优化图书馆座位管理系统',
    replyTime: '2026-04-03 16:20'
  }
}
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
@import '@/styles/variables.scss';
</style>