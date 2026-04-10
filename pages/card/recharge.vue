<template>
  <view class="page-container">
    <view class="card">
      <text class="text-title">当前余额</text>
      <view class="divider mt-20"></view>
      <text class="text-main mt-30" style="font-size:40rpx;">¥{{ balance }}</text>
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
      <view class="btn" @click="toPay">确认充值 ¥{{ selectMoney }}</view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const balance = ref('128.50')
const moneyList = ref([10, 20, 50, 100, 200, 500])
const selectMoney = ref(50)

const toPay = () => {
  uni.showToast({
    title: '充值成功',
    icon: 'success'
  })
  setTimeout(() => {
    uni.navigateBack()
  }, 1500)
}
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