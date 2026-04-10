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

      <view class="text-main text-lg font-bold mt-20">¥{{ data.price }}</view>
      <view class="text-desc mt-20">{{ data.desc }}</view>

      <view class="divider mt-30"></view>

      <view class="flex-between mt-20">
        <view class="flex-center">
          <image src="/static/icons/location.png" class="icon-arrow"></image>
          <text class="text-content ml-10">交易地点</text>
        </view>
        <text class="text-desc">{{ data.location }}</text>
      </view>

      <view class="flex-between mt-20">
        <view class="flex-center">
          <image src="/static/icons/phone.png" class="icon-arrow"></image>
          <text class="text-content ml-10">卖家联系方式</text>
        </view>
        <text class="text-desc">{{ data.contact }}</text>
      </view>
    </view>

    <view class="fixed-bottom-btn">
      <button class="btn" @click="goConfirm">立即购买</button>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
const data = ref({
  id: 3,
  type: "二手交易",
  title: "出专业课本",
  desc: "大二课本全套，几乎全新",
  price: 80,
  avatar: "/static/icons/avatar.png",
  nickname: "学姐",
  time: "30分钟前",
  contact: "13800138002",
  location: "宿舍区",
  status: 1
})
const goConfirm = () => uni.navigateTo({ url: "/pages/life/goodsConfirm" })
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
.fixed-bottom-btn {
  position: fixed; left:0; right:0; bottom:0; padding:20rpx; background:#fff;
}
.text-lg { font-size: 40rpx; }
.font-bold { font-weight: bold; }
</style>