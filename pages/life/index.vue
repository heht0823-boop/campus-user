<template>
	<view class="page-container">
	  <view class="top-tabs">
	    <view class="top-tab" :class="activeTab===0?'active':''" @click="switchTab" :data-index="0">全部</view>
	    <view class="top-tab" :class="activeTab===1?'active':''" @click="switchTab" :data-index="1">失物招领</view>
	    <view class="top-tab" :class="activeTab===2?'active':''" @click="switchTab" :data-index="2">校园跑腿</view>
	    <view class="top-tab" :class="activeTab===3?'active':''" @click="switchTab" :data-index="3">二手交易</view>
	  </view>
	
	  <view class="mt-20">
	    <view v-if="lifeList.length === 0">
	      <empty content='暂未更多内容推荐'/>
	    </view>
	
	    <view v-else>
	      <view class="card" v-for="item in lifeList" :key="item.id" @click="goDetail" :data-id="item.id">
	        <view class="flex justify-between align-center">
	          <view class="flex align-center">
	            <text class="text-main text-desc">{{item.type}}</text>
	            <text class="text-title ml-20">{{item.title}}</text>
	          </view>
	          <text v-if="item.price" class="text-main">¥{{item.price}}</text>
	        </view>
	
	        <text class="text-content mt-20">{{item.desc}}</text>
	
	        <view class="flex align-center mt-30">
	          <image class="user-avatar" :src="item.avatar"></image>
	          <view class="ml-20">
	            <text class="text-desc">{{item.nickname}}</text>
	            <text class="text-tip ml-20">{{item.time}}</text>
	          </view>
	        </view>
	      </view>
	    </view>
	  </view>
	
	  <view class="publish-btn" @click="goPublish">
	    <image src="/static/icons/add.png" class="icon-add"></image>
	  </view>
	</view>
</template>

<script setup>
import { ref, computed } from 'vue'
import empty from '@/components/empty.vue'

const activeTab = ref(0)

// ================================
// 增强字段（数据库标准结构）
// 支持：多图上传、联系方式、位置、状态
// ================================
const sourceList = ref([
  {
    id: 1,
    type: "失物招领",
    title: "捡到校园卡一张",
    desc: "在一教捡到校园卡，姓名：张三，请联系领取",
    price: "",
    avatar: "/static/icons/avatar.png",
    nickname: "热心同学",
    time: "3分钟前",
    // 新增数据库字段
    images: [], // 单图
    contact: "13800138000",
    location: "第一教学楼",
    status: 1 // 1=正常 0=已结束
  },
  {
    id: 2,
    type: "校园跑腿",
    title: "代取快递",
    desc: "西门驿站代取到宿舍，价格可议",
    price: 5,
    avatar: "/static/icons/avatar.png",
    nickname: "跑腿小哥",
    time: "10分钟前",
    images: [],
    contact: "13800138001",
    location: "西门驿站",
    status: 1
  },
  {
    id: 3,
    type: "二手交易",
    title: "出专业课本",
    desc: "大二课本全套，几乎全新",
    price: 80,
    avatar: "/static/icons/avatar.png",
    nickname: "学姐",
    time: "30分钟前",
    images: [], // 多图
    contact: "13800138002",
    location: "宿舍区",
    status: 1
  },
  {
    id: 4,
    type: "失物招领",
    title: "寻找耳机",
    desc: "在食堂遗失白色耳机一副，找到重谢",
    price: "",
    avatar: "/static/icons/avatar.png",
    nickname: "李华",
    time: "1小时前",
    images: [],
    contact: "13800138003",
    location: "食堂二楼",
    status: 1
  },
  {
    id: 5,
    type: "校园跑腿",
    title: "代买奶茶",
    desc: "校门口奶茶店代买",
    price: 3,
    avatar: "/static/icons/avatar.png",
    nickname: "小王",
    time: "2小时前",
    images: [],
    contact: "13800138004",
    location: "校门口",
    status: 1
  },
  {
    id: 6,
    type: "二手交易",
    title: "出台灯",
    desc: "宿舍台灯，亮度可调",
    price: 25,
    avatar: "/static/icons/avatar.png",
    nickname: "小张",
    time: "3小时前",
    images: [],
    contact: "13800138005",
    location: "宿舍",
    status: 1
  }
])

const lifeList = computed(() => {
  const tab = activeTab.value
  if (tab === 0) return sourceList.value
  if (tab === 1) return sourceList.value.filter(item => item.type === "失物招领")
  if (tab === 2) return sourceList.value.filter(item => item.type === "校园跑腿")
  if (tab === 3) return sourceList.value.filter(item => item.type === "二手交易")
  return []
})

const switchTab = (e) => {
  const index = parseInt(e.currentTarget.dataset.index)
  activeTab.value = index
}

const goDetail = (e) => {
  const id = e.currentTarget.dataset.id
 if(activeTab.value===2){
	 uni.navigateTo({
	 	url:'/pages/life/runDetail'
	 })
 }
 if(activeTab.value===3){
	 uni.navigateTo({
	 	url:'/pages/life/goodsDetail'
	 })
 }
 uni.navigateTo({
 	url:'/pages/life/lostDetail'
 })
}

const goPublish = () => {
  uni.navigateTo({
  	url:'/pages/life/publish'
  })
}
</script>

<style scoped>
	.publish-btn {
	  position: fixed;
	  right: 30rpx;
	  bottom: 160rpx;
	  width: 100rpx;
	  height: 100rpx;
	  background-color: #1296db;
	  border-radius: 50%;
	  display: flex;
	  align-items: center;
	  justify-content: center;
	}
	.flex { display: flex; }
	.justify-between { justify-content: space-between; }
	.align-center { align-items: center; }
	.ml-20 { margin-left: 20rpx; }
</style>