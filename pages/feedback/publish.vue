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
      <button class="btn" @click="submitFeedback" :disabled="loading">
        {{ loading ? '提交中...' : '确认提交' }}
      </button>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 表单数据（预留字段，后期直接对接接口）
const form = ref({
  title: '',
  content: '',
  images: [] // 图片数组占位
})

const loading = ref(false)

// 提交反馈
const submitFeedback = async () => {
  if (!form.value.title.trim()) {
    return showToast({ title: '请输入反馈标题', icon: 'none' })
  }
  if (!form.value.content.trim()) {
    return showToast({ title: '请输入反馈内容', icon: 'none' })
  }

  loading.value = true
  // 模拟接口请求
  setTimeout(() => {
    showToast({ title: '提交成功' })
    loading.value = false
    navigateBack()
  }, 1000)
}
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
@import '@/styles/variables.scss';
</style>