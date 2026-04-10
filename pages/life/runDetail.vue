<template>
  <view class="page-container">
    <view class="card">
      <!-- 统一排版：标签 + 头像+标题+昵称+时间 -->
      <view class="tag mb-20">{{ data.type }}</view>
      <view class="flex align-center mb-30">
        <image class="user-avatar mr-20" :src="data.avatar"></image>
        <view>
          <view class="text-title">{{ data.title }}</view>
          <view class="text-tip mt-10">{{ data.nickname }} · {{ data.time }}</view>
        </view>
      </view>

      <view class="text-desc mt-30">{{ data.desc }}</view>

      <view class="divider mt-30"></view>

      <view class="flex-between mt-20">
        <view class="flex-center">
          <image src="/static/icons/money.png" class="icon-arrow"></image>
          <text class="text-content ml-10">酬金</text>
        </view>
        <text class="text-main font-bold">¥{{ data.price }}</text>
      </view>

      <view class="flex-between mt-20">
        <view class="flex-center">
          <image src="/static/icons/location.png" class="icon-arrow"></image>
          <text class="text-content ml-10">地点</text>
        </view>
        <text class="text-desc">{{ data.location }}</text>
      </view>

      <view class="flex-between mt-20">
        <view class="flex-center">
          <image src="/static/icons/phone.png" class="icon-arrow"></image>
          <text class="text-content ml-10">联系方式</text>
        </view>
        <text class="text-desc">{{ data.contact }}</text>
      </view>
    </view>

    <view class="fixed-bottom-btn">
      <button class="btn" @click="goConfirm">立即接单</button>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const data = ref({
  id: 2,
  type: "校园跑腿",
  title: "代取快递",
  desc: "西门驿站代取到宿舍，价格可议",
  price: 5,
  avatar: "/static/icons/avatar.png",
  nickname: "跑腿小哥",
  time: "10分钟前",
  contact: "13800138001",
  location: "西门驿站",
  status: 1
})

const goConfirm = () => {
  uni.navigateTo({ url: "/pages/life/runConfirm" })
}
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
.fixed-bottom-btn {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 20rpx;
  background: #fff;
}
.font-bold { font-weight: bold; }
</style>