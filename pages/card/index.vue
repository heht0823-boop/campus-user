<template>
  <view class="page-container">
    <!-- 顶部标签栏 -->
    <view class="top-tabs">
      <view
        v-for="(item, index) in tabs"
        :key="index"
        class="top-tab"
        :class="{ active: activeTab === index }"
        @click="switchTab(index)"
      >
        {{ item }}
      </view>
    </view>

    <!-- 卡片信息 -->
    <view v-if="activeTab === 0" class="card card-main">
      <view class="flex-between">
        <text class="text-title" style="color:#fff;">校园卡余额</text>
        <text class="text-content" style="color:#fff;">{{ cardNo }}</text>
      </view>
      <view class="mt-30">
        <text style="font-size:60rpx; font-weight:bold; color:#fff;">¥{{ balance }}</text>
      </view>
      <view class="flex-between mt-30">
        <view class="btn-small bg-white text-main" @click="goRecharge">
          立即充值
        </view>
        <text class="text-content" style="color:#fff;">{{ status }}</text>
      </view>
    </view>

    <!-- 常用功能 -->
    <view v-if="activeTab === 0" class="card">
      <text class="text-title">常用功能</text>
      <view class="divider mt-20"></view>
      <view class="flex-between mt-30">
        <view class="flex-center flex-1" @click="goRecord">
          <image src="/static/icons/functionIcon/交易记录.png" class="icon-add"></image>
          <text class="text-desc ml-10">交易记录</text>
        </view>
        <view class="flex-center flex-1">
          <image src="/static/icons/functionIcon/付款码.png" class="icon-add"></image>
          <text class="text-desc ml-10">付款码</text>
        </view>
        <view class="flex-center flex-1">
          <image src="/static/icons/functionIcon/挂失卡.png" class="icon-add"></image>
          <text class="text-desc ml-10">挂失卡</text>
        </view>
      </view>
    </view>

    <!-- 消费统计 -->
    <view v-if="activeTab === 1" class="card">
      <text class="text-title">本月消费</text>
      <view class="divider mt-20"></view>
      <view class="flex-between mt-30">
        <text class="text-desc">总支出</text>
        <text class="text-main">¥{{ monthCost }}</text>
      </view>
      <view class="flex-between mt-20">
        <text class="text-desc">食堂消费</text>
        <text class="text-content">¥{{ eatCost }}</text>
      </view>
      <view class="flex-between mt-20">
        <text class="text-desc">超市消费</text>
        <text class="text-content">¥{{ marketCost }}</text>
      </view>

      <empty v-if="monthCost == 0" content="本月暂无消费" />
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import empty from '@/components/empty.vue'

// 标签
const tabs = ref(['卡片信息', '消费统计'])
const activeTab = ref(0)

// 校园卡信息（模拟数据）
const cardNo = ref('2024001001')
const balance = ref('128.50')
const status = ref('正常使用')

// 消费统计
const monthCost = ref('186.00')
const eatCost = ref('142.00')
const marketCost = ref('44.00')

// 切换
const switchTab = (index) => {
  activeTab.value = index
}

// 跳转充值
const goRecharge = () => {
  uni.navigateTo({
    url: '/pages/card/recharge'
  })
}

// 跳转记录
const goRecord = () => {
  uni.navigateTo({
    url: '/pages/card/record'
  })
}
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
@import '@/styles/variables.scss';
.card-main{
	background-color: #1296db;
}
</style>