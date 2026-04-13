<template>
  <view class="page-container">
    <view class="card">
      <view class="text-title">确认购买</view>
      <view class="text-desc mt-20">请确认订单信息，提交后联系卖家交易</view>
    </view>

    <view class="card">
      <view class="text-content">商品：{{ data.title }}</view>
      <view class="text-desc mt-10">类型：{{ data.type }}</view>
      <view class="text-desc mt-10">价格：¥{{ data.price }}</view>
      <view class="text-desc mt-10">地点：{{ data.location }}</view>
    </view>

    <view class="card">
      <view class="text-title mb-20">我的联系方式</view>
      <input class="input" v-model="myContact" placeholder="请输入手机号" />
    </view>

    <view class="fixed-bottom-btn">
      <button class="btn" @click="submit">确认购买</button>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
const data = ref({
  title: "出专业课本",
  type: "二手交易",
  price: 80,
  location: "宿舍区"
})
const myContact = ref('13899998888')
const submit = () => {
  uni.showToast({ title: "购买成功", icon: "success" })
  setTimeout(() => uni.navigateBack(), 1500)
}
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
@import '@/styles/variables.scss';

.fixed-bottom-btn {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  padding: $spacing-16;
  background: $bg-white;
}
</style>