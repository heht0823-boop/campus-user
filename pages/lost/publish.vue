<template>
  <view class="page-container">
    <!-- 顶部二级标签：捡到物品 / 丢失物品 -->
    <view class="top-tabs">
      <view 
        v-for="(item, index) in tabs" 
        :key="index"
        class="top-tab"
        :class="{ active: activeType === index }"
        @click="activeType = index"
      >
        {{ item }}
      </view>
    </view>

    <!-- 表单卡片 -->
    <view class="card mt-30">
      <!-- 物品名称 -->
      <view class="mb-20">
        <text class="text-title">物品名称</text>
        <input 
          class="input mt-20"
          v-model="form.title"
          placeholder="请输入物品名称"
        />
      </view>

      <!-- 丢失/捡到地点 -->
      <view class="mb-20">
        <text class="text-title">事发地点</text>
        <input 
          class="input mt-20"
          v-model="form.place"
          placeholder="请输入详细地点"
        />
      </view>

      <!-- 详情描述 -->
      <view class="mb-20">
        <text class="text-title">物品描述</text>
        <textarea 
          class="input mt-20"
          v-model="form.desc"
          placeholder="填写物品特征、颜色、记号、特殊标识等"
          auto-height
        ></textarea>
      </view>

      <!-- 上传图片占位 -->
      <view class="mb-20">
        <text class="text-title">上传图片（可选）</text>
        <view class="flex mt-20">
          <view class="upload-box flex-center">
            <image src="/static/icons/add.png" class="icon-add"></image>
          </view>
        </view>
        <text class="text-tip mt-20">支持实拍图，方便他人辨认</text>
      </view>
    </view>

    <!-- 提交按钮（全局btn） -->
    <view class="p-30">
      <view class="btn" @click="submitPublish">
        立即发布
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 顶部类型标签
const tabs = ref(['捡到物品', '丢失物品'])
const activeType = ref(0)

// 表单数据（预留字段，后端/云开发直接对接）
const form = ref({
  type: 0,       // 0捡到 1丢失
  title: '',     // 物品名
  place: '',     // 地点
  desc: '',      // 描述
  imgList: [],   // 图片数组
  time: ''       // 发布时间（接口回填）
})

// 提交发布
const submitPublish = () => {
  // 同步当前选中类型
  form.value.type = activeType.value
  
  // 基础校验（极简）
  if(!form.value.title) {
    uni.showToast({ title: '请输入物品名称', icon: 'none' })
    return
  }
  if(!form.value.place) {
    uni.showToast({ title: '请输入事发地点', icon: 'none' })
    return
  }

  // 后续：这里直接对接云开发/后端接口，视图完全不用改
  console.log('提交表单数据：', form.value)
  uni.showToast({ title: '发布成功' })
  
  // 发布后清空/返回可自行加
}
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
@import '@/styles/variables.scss';

// 上传图片占位框（贴合全局配色）
.upload-box {
  width: 160rpx;
  height: 160rpx;
  background: #f5f5f5;
  border-radius: 16rpx;
  border: 1rpx dashed #999;
}
</style>