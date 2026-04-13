<template>
  <view class="page-container">
    <!-- 加载状态 -->
    <view v-if="cardStore.isLoading" class="loading-container">
      <text>加载中...</text>
    </view>

    <view v-else>
      <view class="card">
        <text class="text-title">当前余额</text>
        <view class="divider mt-20"></view>
        <text class="text-main mt-30" style="font-size:40rpx;">¥{{ cardStore.cardInfo?.balance || '0.00' }}</text>
      </view>

      <view class="card">
        <text class="text-title">充值金额</text>
        <view class="divider mt-20"></view>
        <view class="flex flex-wrap mt-30">
          <view
            class="btn-small"
            :class="{ 'bg-main text-white': selectMoney === item, 'bg-gray text-desc': selectMoney !== item}"
            v-for="item in moneyList"
            :key="item"
            @click="selectMoney = item"
            style="margin:10rpx;"
          >
            ¥{{ item }}
          </view>
        </view>
      </view>

      <view class="card">
        <text class="text-title">支付方式</text>
        <view class="divider mt-20"></view>
        <view class="list-item" style="border:0;">
          <image class="pay-icon" src="/static/icons/wechat.png" mode="widthFix"></image>
          <text class="text-content">微信支付</text>
        </view>
      </view>

      <view class="p-30">
        <view class="btn" @click="toPay" :disabled="cardStore.isLoading">确认充值 ¥{{ selectMoney }}</view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useCardStore } from '@/store/card'

// 校园卡 store
const cardStore = useCardStore()

const moneyList = ref([10, 20, 50, 100, 200, 500])
const selectMoney = ref(50)

const toPay = async () => {
  try {
    await cardStore.recharge({ amount: selectMoney.value })
    uni.showToast({
      title: '充值成功',
      icon: 'success'
    })
    setTimeout(() => {
      uni.navigateBack()
    }, 1500)
  } catch (error) {
    uni.showToast({
      title: '充值失败',
      icon: 'none'
    })
  }
}

// 页面加载时获取数据
onMounted(async () => {
  try {
    await cardStore.fetchCardInfo()
  } catch (error) {
    console.error('获取校园卡信息失败:', error)
  }
})
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
@import '@/styles/variables.scss';

.list-item {
  display: flex;
  align-items: center;
}
.pay-icon {
  width: 40rpx;
  height: 40rpx;
  margin-right: 16rpx;
  flex-shrink: 0;
}
</style>