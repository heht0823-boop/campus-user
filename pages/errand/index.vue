<template>
  <view class="page-container">
    <!-- 顶部标签栏（二级切换 强制规范） -->
    <view class="top-tabs">
      <view 
        v-for="(item, index) in tabs" 
        :key="index" 
        class="top-tab" 
        :class="{ active: activeTab === index }"
        @click="switchTab(index)"
      >
        {{ item }}
      </view>
    </view>

    <!-- 全部订单 -->
    <view v-if="activeTab === 0">
      <view class="card" v-for="item in errandList" :key="item.id">
        <view class="flex-between">
          <view class="flex-1">
            <text class="text-title">{{ item.title }}</text>
            <view class="text-desc mt-20">{{ item.time }}</view>
            <view class="text-desc mt-20">地址：{{ item.address }}</view>
          </view>
          <view>
            <text class="tag">{{ item.status }}</text>
          </view>
        </view>
        
        <view class="divider"></view>
        
        <view class="flex-between mt-20" @click="goToErrandDetail">
          <text class="text-main">酬金：¥{{ item.price }}</text>
          <image class="icon-arrow" src="/static/icons/arrow-right.png" mode="aspectFit"></image>
        </view>
      </view>

      <!-- 空数据组件 -->
      <empty v-if="errandList.length === 0" content="暂无跑腿订单" />
    </view>

    <!-- 我的发布 -->
    <view v-if="activeTab === 1">
      <view class="card" v-for="item in myList" :key="item.id">
        <view class="flex-between">
          <view class="flex-1">
            <text class="text-title">{{ item.title }}</text>
            <view class="text-desc mt-20">{{ item.time }}</view>
            <view class="text-desc mt-20">地址：{{ item.address }}</view>
          </view>
          <view>
            <text class="tag">{{ item.status }}</text>
          </view>
        </view>
        
        <view class="divider"></view>
        
        <view class="flex-between mt-20" @click="goToErrandDetail">
          <text class="text-main">酬金：¥{{ item.price }}</text>
          <image class="icon-arrow" src="/static/icons/arrow-right.png" mode="aspectFit"></image>
        </view>
      </view>

      <empty v-if="myList.length === 0" content="暂无发布订单" />
    </view>

    <!-- 发布按钮（全局 btn 样式） -->
    <view class="p-30">
      <view class="btn flex-center" @click="goToPublish">
        <image src="/static/icons/add.png" class="icon-add mr-20"></image>
        发布跑腿代办
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import empty from '@/components/empty.vue'

// 顶部标签
const tabs = ref(['全部订单', '我的发布'])
const activeTab = ref(0)

// 切换标签
const switchTab = (index) => {
  activeTab.value = index
}

// ======================
// 模拟数据（后期直接替换接口）
// ======================
const errandList = ref([
  {
    id: 1,
    title: '代取快递',
    time: '2026-04-05 15:30',
    address: '学校北门快递站',
    price: 5.00,
    status: '待接单'
  },
  {
    id: 2,
    title: '代买奶茶',
    time: '2026-04-05 14:10',
    address: '食堂一楼蜜雪冰城',
    price: 3.00,
    status: '进行中'
  }
])

const myList = ref([
  {
    id: 3,
    title: '代还图书馆书籍',
    time: '2026-04-04 16:20',
    address: '图书馆二楼服务台',
    price: 4.00,
    status: '已完成'
  }
])

// 跳转发布页
const goToPublish = () => {
  uni.navigateTo({
    url: '/pages/errand/publish'
  })
}
//跳转到详情页
const goToErrandDetail=()=>{
	uni.navigateTo({
		url:'/pages/errand/detail'
	})
}
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
@import '@/styles/variables.scss';

.mr-20 {
  margin-right: $spacing-20;
}
</style>