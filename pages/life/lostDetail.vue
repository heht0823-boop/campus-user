<template>
  <view class="page-container pb-120">
    <!-- 主内容卡片 -->
    <view class="card">
      <view class="tag mb-20">{{ data.type }}</view>
      <view class="flex align-center mb-30">
        <image class="user-avatar mr-20" :src="data.avatar"></image>
        <view>
          <view class="text-title">{{ data.title }}</view>
          <view class="text-tip mt-10">{{ data.nickname }} · {{ data.time }}</view>
        </view>
      </view>
      <view class="text-desc mb-30">{{ data.desc }}</view>
      <view class="flex flex-wrap mb-30" v-if="data.images.length">
        <image class="post-img" v-for="(img, idx) in data.images" :key="idx" :src="img" mode="aspectFill"></image>
      </view>
      <view class="flex-between align-center">
        <view class="flex align-center">
          <image class="icon mr-10" src="/static/icons/location.png"></image>
          <text class="text-tip">{{ data.location }}</text>
        </view>
        <view class="flex align-center">
          <image class="icon mr-10" src="/static/icons/phone.png"></image>
          <text class="text-tip">{{ data.contact }}</text>
        </view>
      </view>
    </view>

    <!-- 评论区 -->
    <view class="card mt-20">
      <!-- 去掉了标题右边的评论图标 -->
      <view class="text-title mb-30">评论 ({{ commentList.length }})</view>

      <view v-for="item in commentList" :key="item.id" class="mb-30">
        <view class="flex align-center mb-20">
          <image class="small-avatar" :src="item.avatar"></image>
          <view class="ml-20">
            <view class="text-content">{{ item.nickname }}</view>
            <view class="text-tip mt-10">{{ item.time }}</view>
          </view>
        </view>
        <view class="text-desc mb-20">{{ item.content }}</view>
        <!-- 点赞、收藏、回复 横向排列 -->
        <view class="flex align-center">
          <view class="flex align-center mr-30" @click="toLike(item.id)">
            <image class="icon mr-10" src="/static/icons/like.png"></image>
            <text class="text-tip">{{ item.likeCount }}</text>
          </view>
          <view class="flex align-center mr-30" @click="toCollect(item.id)">
            <image class="icon mr-10" src="/static/icons/collect.png"></image>
            <text class="text-tip">{{ item.collectCount }}</text>
          </view>
          <view class="flex align-center" @click="toReply(item.id)">
            <image class="icon mr-10" src="/static/icons/comment.png"></image>
            <text class="text-tip">回复</text>
          </view>
        </view>
        <view class="divider mt-30"></view>
      </view>
      <empty v-if="!commentList.length" content="暂无评论" />
    </view>

    <!-- 底部评论栏 -->
    <view class="flex align-center p-20 bg-white" style="position: fixed; bottom: 0; left: 0; right: 0; box-shadow: 0 -2rpx 10rpx rgba(0,0,0,0.05);">
      <input class="input flex-1" v-model="content" placeholder="说点什么..." style="margin-right: 20rpx;" />
      <view class="btn btn-small mt-10" style="width: auto; padding: 0 30rpx;" @click="sendComment">发送</view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import empty from '@/components/empty.vue'

const data = ref({
  id: 1,
  type: "失物招领",
  title: "捡到校园卡一张",
  desc: "在一教捡到校园卡，姓名：张三，请联系本人领取，非常感谢！",
  price: "",
  avatar: "/static/icons/avatar.png",
  nickname: "热心同学",
  time: "3分钟前",
  images: [],
  contact: "13800138000",
  location: "第一教学楼",
  status: 1
})

const commentList = ref([
  { 
    id: 1, 
    nickname:"张三", 
    avatar:"/static/icons/avatar.png", 
    content:"已找回，非常感谢！", 
    time:"2分钟前",
    likeCount: 12,
    collectCount: 3,
    replyCount: 2
  }
])

const content = ref('')

const sendComment = () => {
  if(!content.value){
    uni.showToast({ title:'请输入内容', icon:'none' })
    return
  }
  uni.showToast({ title:'评论功能暂未开发', icon:'none' })
  content.value = ''
}

const toLike = () => {
  uni.showToast({ title: '点赞功能暂未开发', icon: 'none' })
}
const toReply = () => {
  uni.showToast({ title: '回复功能暂未开发', icon: 'none' })
}
const toCollect = () => {
  uni.showToast({ title: '收藏功能暂未开发', icon: 'none' })
}
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
.post-img { 
  width: 140rpx; 
  height: 140rpx; 
  border-radius: 16rpx; 
  margin-right: 10rpx; 
  margin-bottom: 10rpx; 
}
.icon { 
  width: 32rpx; 
  height: 32rpx; 
}
</style>