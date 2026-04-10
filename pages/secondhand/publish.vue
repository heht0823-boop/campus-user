<template>
  <view class="page-container">
    <view class="card mt-30">
      <!-- 商品名称 -->
      <view class="mb-30">
        <text class="text-title">商品名称</text>
        <input class="input mt-20" v-model="form.name" placeholder="请输入商品名称" />
      </view>

      <!-- 价格 -->
      <view class="mb-30">
        <text class="text-title">出售价格</text>
        <input class="input mt-20" v-model="form.price" type="digit" placeholder="请输入价格" />
      </view>

      <!-- 商品描述 -->
      <view class="mb-30">
        <text class="text-title">商品描述</text>
        <textarea class="input mt-20" v-model="form.desc" placeholder="成色/使用情况/配件等" auto-height></textarea>
      </view>

      <!-- 上传图片 -->
      <view class="mb-30">
        <text class="text-title">上传图片</text>
        <view class="upload-box flex-center mt-20">
          <image src="/static/icons/add.png" class="icon-add"></image>
        </view>
      </view>
    </view>

    <view class="p-30">
      <view class="btn" @click="submit">发布商品</view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({
  name: '',
  price: '',
  desc: '',
  cover: '/static/goods/default.png'
})

const submit = () => {
  if (!form.value.name || !form.value.price || !form.value.desc) {
    uni.showToast({ title: '请完善信息', icon: 'none' })
    return
  }
  console.log('发布：', form.value)
  uni.showToast({ title: '发布成功' })
  setTimeout(() => uni.navigateBack(), 1500)
}
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
@import '@/styles/variables.scss';

.upload-box {
  width: 160rpx;
  height: 160rpx;
  background: $bg-gray;
  border-radius: 16rpx;
  border: 1rpx dashed #999;
}
</style>