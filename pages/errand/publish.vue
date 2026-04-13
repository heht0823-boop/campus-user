<template>
  <view class="page-container">
    <!-- 加载状态 -->
    <view v-if="errandStore.isLoading" class="loading-container">
      <text>发布中...</text>
    </view>

    <view v-else>
      <view class="card mt-30">
        <!-- 标题 -->
        <view class="mb-20">
          <text class="text-title">服务类型</text>
          <view class="top-tabs mt-20 p-0">
            <view 
              v-for="(item, index) in types" 
              :key="index"
              class="top-tab"
              :class="{ active: form.type === index }"
              @click="form.type = index"
            >
              {{ item }}
            </view>
          </view>
        </view>

        <!-- 内容 -->
        <view class="mb-20">
          <text class="text-title">任务描述</text>
          <textarea 
            class="input mt-20"
            v-model="form.content"
            placeholder="请详细描述需求（物品/时间/要求）"
            auto-height
          ></textarea>
        </view>

        <!-- 地址 -->
        <view class="mb-20">
          <text class="text-title">服务地址</text>
          <input 
            class="input mt-20"
            v-model="form.address"
            placeholder="请输入详细地点"
          />
        </view>

        <!-- 酬金 -->
        <view class="mb-20">
          <text class="text-title">酬金（元）</text>
          <input 
            class="input mt-20"
            v-model="form.price"
            type="digit"
            placeholder="请输入合理酬金"
          />
        </view>
      </view>

      <!-- 提交 -->
      <view class="p-30">
        <view class="btn" @click="submit" :disabled="errandStore.isLoading">
          {{ errandStore.isLoading ? '发布中...' : '立即发布' }}
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { useErrandStore } from '@/store/errand'

const types = ref(['代取', '代买', '代办', '其他'])
const form = ref({
  type: 0,
  content: '',
  address: '',
  price: ''
})

// 跑腿 store
const errandStore = useErrandStore()

const submit = async () => {
  if(!form.value.content || !form.value.address || !form.value.price){
    uni.showToast({ title: '请完善信息', icon: 'none' })
    return
  }
  
  try {
    await errandStore.createErrand({
      title: types.value[form.value.type],
      content: form.value.content,
      address: form.value.address,
      price: parseFloat(form.value.price)
    })
    uni.showToast({ title: '发布成功' })
    setTimeout(() => uni.navigateBack(), 1500)
  } catch (error) {
    console.error('发布失败:', error)
    uni.showToast({ title: error.message || '发布失败', icon: 'none' })
  }
}
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
@import '@/styles/variables.scss';
</style>