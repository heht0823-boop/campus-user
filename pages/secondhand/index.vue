<template>
  <view class="page-container">
    <!-- 顶部标签栏 -->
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

    <!-- 全部商品 -->
    <view v-if="activeTab === 0">
      <view class="card" v-for="item in goodsList" :key="item.id" @click="goDetail(item.id)">
        <view class="flex">
          <image class="goods-img" :src="item.cover" mode="aspectFill"></image>
          <view class="flex-1 ml-30">
            <text class="text-title">{{ item.name }}</text>
            <view class="text-desc mt-20">{{ item.time }}</view>
            <view class="flex-between mt-20">
              <text class="text-main">¥{{ item.price }}</text>
              <text class="text-tip">{{ item.status }}</text>
            </view>
          </view>
        </view>
      </view>

      <empty v-if="goodsList.length === 0" content="暂无二手商品" />
    </view>

    <!-- 我的发布 -->
    <view v-if="activeTab === 1">
      <view class="card" v-for="item in myGoods" :key="item.id" @click="goDetail(item.id)">
        <view class="flex">
          <image class="goods-img" :src="item.cover" mode="aspectFill"></image>
          <view class="flex-1 ml-30">
            <text class="text-title">{{ item.name }}</text>
            <view class="text-desc mt-20">{{ item.time }}</view>
            <view class="flex-between mt-20">
              <text class="text-main">¥{{ item.price }}</text>
              <text class="text-tip">{{ item.status }}</text>
            </view>
          </view>
        </view>
      </view>

      <empty v-if="myGoods.length === 0" content="暂无发布商品" />
    </view>

    <!-- 发布按钮 -->
    <view class="p-30">
      <view class="btn flex-center" @click="goPublish">
        <image src="/static/icons/add.png" class="icon-add mr-20"></image>
        发布二手商品
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import empty from '@/components/empty.vue'

const tabs = ref(['全部商品', '我的发布'])
const activeTab = ref(0)

const switchTab = (index) => {
  activeTab.value = index
}

// 模拟数据
const goodsList = ref([
  {
    id: 1,
    name: '九成新游戏本',
    cover: '/static/goods/default.png',
    price: 2800,
    time: '2026-04-05',
    status: '可出售'
  },
  {
    id: 2,
    name: '全新教材全套',
    cover: '/static/goods/default.png',
    price: 120,
    time: '2026-04-04',
    status: '可出售'
  }
])

const myGoods = ref([
  {
    id: 3,
    name: '闲置蓝牙耳机',
    cover: '/static/goods/default.png',
    price: 89,
    time: '2026-04-03',
    status: '已售出'
  }
])

// 跳转详情
const goDetail = (id) => {
  uni.navigateTo({
    url: '/pages/secondhand/detail'
  })
}

// 跳转发布
const goPublish = () => {
  uni.navigateTo({
    url: '/pages/secondhand/publish'
  })
}
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
@import '@/styles/variables.scss';

.goods-img {
  width: 120rpx;
  height: 120rpx;
  border-radius: 16rpx;
  background: $bg-gray;
}

.ml-30 {
  margin-left: $spacing-30;
}
.mr-20 {
  margin-right: $spacing-20;
}
</style>