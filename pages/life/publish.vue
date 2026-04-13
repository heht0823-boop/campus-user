<template>
  <view class="page-container">
    <!-- 1. 发布类型选择 -->
    <view class="card">
      <view class="text-title mb-20">选择发布类型</view>
      <view class="type-tabs flex">
        <view 
          v-for="(type, index) in typeList" 
          :key="index"
          class="type-tab flex-center"
          :class="{ active: activeType === index }"
          @click="activeType = index"
        >
          <!-- 图标占位，去 iconfont 替换 -->
          <image :src="type.icon" class="tab-icon"></image>
          <text class="tab-text">{{ type.name }}</text>
        </view>
      </view>
    </view>

    <!-- 2. 表单卡片 -->
    <view class="card">
      <!-- 标题 -->
      <view class="form-item">
        <view class="text-title mb-20">标题</view>
        <input 
          class="input" 
          v-model="form.title" 
          placeholder="请输入标题..."
        />
      </view>

      <!-- 描述 -->
      <view class="form-item mt-30">
        <view class="text-title mb-20">详情描述</view>
        <textarea 
          class="input" 
          v-model="form.desc" 
          placeholder="请详细描述..."
          auto-height
        ></textarea>
      </view>

      <!-- 地点 → 改为输入框 -->
      <view class="form-item mt-30">
        <view class="text-title mb-20">地点</view>
        <input 
          class="input" 
          v-model="form.location" 
          placeholder="请输入地点，例如：一教、宿舍、食堂..."
        />
      </view>

      <!-- 图片上传 -->
      <view class="form-item mt-30">
        <view class="flex-between mb-20">
          <text class="text-title">上传图片 (最多3张)</text>
          <text class="text-tip">{{ form.images.length }}/3</text>
        </view>
        <view class="image-list flex">
          <view 
            v-for="(img, index) in form.images" 
            :key="index"
            class="image-item"
          >
            <image :src="img" class="upload-img"></image>
            <view class="delete-btn" @click="removeImage(index)">×</view>
          </view>

          <view 
            v-if="form.images.length < 3" 
            class="image-item add-btn flex-center"
            @click="chooseImage"
          >
            <image src="/static/icons/addDark.png" class="add-icon"></image>
          </view>
        </view>
      </view>
    </view>

    <!-- 协议 -->
    <view class="agreement-tip text-tip mt-30">
      发布即代表您已阅读并同意《校园社区文明公约》，请确保信息真实有效。
    </view>

    <!-- 发布按钮 -->
    <view class="publish-btn mt-30">
      <button class="btn" @click="handlePublish">立即发布</button>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 发布类型（你要的 4 个）
const typeList = ref([
  { name: '失物招领', icon: '/static/icons/functionIcon/失物招领.png' },
  { name: '校园跑腿', icon: '/static/icons/functionIcon/跑腿代办.png' },
  { name: '二手交易', icon: '/static/icons/functionIcon/二手交易.png' },
  { name: '其他', icon: '/static/icons/functionIcon/其他.png' }
])
const activeType = ref(0)

// 表单数据
const form = ref({
  title: '',
  desc: '',
  location: '',
  images: [],
  contact: '',
  price: ''
})

// 选择图片
const chooseImage = () => {
  uni.chooseImage({
    count: 3 - form.value.images.length,
    sizeType: ['compressed'],
    success: (res) => {
      form.value.images.push(...res.tempFilePaths)
    }
  })
}

// 删除图片
const removeImage = (index) => {
  form.value.images.splice(index, 1)
}

// 发布
const handlePublish = () => {
  // if (!form.value.title) {
  //   uni.showToast({ title: '请输入标题', icon: 'none' })
  //   return
  // }
  // if (!form.value.desc) {
  //   uni.showToast({ title: '请输入详情', icon: 'none' })
  //   return
  // }
  if(typeList.value[activeType.value].name==='校园跑腿'){
	   uni.navigateTo({
	  	url:'/pages/life/runConfirm'
	  })
  }
  if(typeList.value[activeType.value].name==='二手交易'){
	  uni.navigateTo({
	  	url:'/pages/life/goosdConfirm'
	  })
  }
 uni.showToast({
 	title:'发布成功',
	icon:'none',
	duration:1500
 })
}
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
@import '@/styles/variables.scss';

.type-tabs {
  gap: 20rpx;
}
.type-tab {
  flex: 1;
  height: 120rpx;
  background: $bg-light;
  border-radius: 16rpx;
  flex-direction: column;
  gap: 10rpx;
  color: $text-desc;

  &.active {
    background: $main-color;
    color: #fff;
  }
}
.tab-icon {
  width: 40rpx;
  height: 40rpx;
}

.form-item {
  width: 100%;
}

.image-list {
  gap: 20rpx;
  flex-wrap: wrap;
}
.image-item {
  width: 180rpx;
  height: 180rpx;
  border-radius: 12rpx;
  overflow: hidden;
  position: relative;
}
.upload-img {
  width: 100%;
  height: 100%;
}
.delete-btn {
  position: absolute;
  top: -10rpx;
  right: -10rpx;
  width: 36rpx;
  height: 36rpx;
  background: rgba(0,0,0,0.6);
  border-radius: 50%;
  color: #fff;
  text-align: center;
  line-height: 36rpx;
}
.add-btn {
  background: $bg-gray;
  border: 2rpx dashed #ddd;
  flex-direction: column;
  gap: 10rpx;
}
.add-icon {
  width: 48rpx;
  height: 48rpx;
  opacity: 0.5;
}

.agreement-tip {
  text-align: center;
  line-height: 1.5;
  padding: 0 $spacing-24;
}

.publish-btn {
  padding: 0 $spacing-24;
  margin-bottom: 40rpx;
}
</style>