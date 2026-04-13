<template>
  <view class="page-container">
    <!-- 标题卡片 -->
    <view class="card">
      <text class="text-title title">反馈标题</text>
      <input 
        v-model="form.title" 
        class="input mt-20" 
        placeholder="请输入反馈标题（1-20字）"
      />
    </view>

    <!-- 内容卡片 -->
    <view class="card mt-20">
      <text class="text-title title">反馈内容</text>
      <textarea 
        v-model="form.content" 
        class="input mt-20" 
        style="min-height: 300rpx;"
        placeholder="请详细描述问题或建议，我们会尽快处理"
      ></textarea>
    </view>

    <!-- 图片上传占位 -->
    <view class="card mt-20">
      <text class="text-title title">上传图片（选填）</text>
      <view class="flex mt-20">
        <view class="input flex-center" style="width: 120rpx; height: 120rpx;">
         <image class='icon-add' src="/static/icons/addDark.png" mode="aspectFit"></image>
        </view>
      </view>
      <text class="text-tip mt-20">最多上传3张，支持jpg/png格式</text>
    </view>

    <!-- 提交按钮 -->
    <view class="p-30 mt-30">
      <button class="btn" @click="submitFeedback" :disabled="feedbackStore.isLoading">
        {{ feedbackStore.isLoading ? '提交中...' : '确认提交' }}
      </button>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { useFeedbackStore } from '@/store/feedback'

// 表单数据
const form = ref({
  title: '',
  content: '',
  images: [] // 图片数组占位
})

// 反馈 store
const feedbackStore = useFeedbackStore()

// 提交反馈
const submitFeedback = async () => {
  if (!form.value.title.trim()) {
    return uni.showToast({ title: '请输入反馈标题', icon: 'none' })
  }
  if (!form.value.content.trim()) {
    return uni.showToast({ title: '请输入反馈内容', icon: 'none' })
  }

  try {
    await feedbackStore.createFeedback({
      title: form.value.title,
      content: form.value.content,
      images: form.value.images
    })
    uni.showToast({ title: '提交成功' })
    uni.navigateBack()
  } catch (error) {
    console.error('提交反馈失败:', error)
    uni.showToast({ title: '提交失败', icon: 'none' })
  }
}
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
@import '@/styles/variables.scss';
</style>