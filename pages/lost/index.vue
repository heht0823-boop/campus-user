<template>
  <view class="page-container">
    <!-- 顶部标签栏（二级切换 规范使用） -->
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

    <!-- 我捡到的 -->
    <view v-if="activeTab === 0">
      <!-- 列表有数据 -->
      <view class="card" v-for="item in lostList" :key="item.id">
        <view class="flex-between">
          <view class="flex-1">
            <text class="text-title">{{ item.title }}</text>
            <view class="text-desc mt-20">{{ item.time }}</view>
            <view class="text-desc mt-20">地点：{{ item.place }}</view>
          </view>
          <view>
            <text class="tag">{{ item.status }}</text>
          </view>
        </view>
        <view class="divider"></view>
        <view class="text-content mt-20">
          描述：{{ item.desc }}
        </view>
      </view>

      <!-- 空数据组件 -->
      <empty v-if="lostList.length === 0" content="暂无捡到的物品" />
    </view>

    <!-- 我丢失的 -->
    <view v-if="activeTab === 1">
      <view class="card" v-for="item in foundList" :key="item.id">
        <view class="flex-between">
          <view class="flex-1">
            <text class="text-title">{{ item.title }}</text>
            <view class="text-desc mt-20">{{ item.time }}</view>
            <view class="text-desc mt-20">地点：{{ item.place }}</view>
          </view>
          <view>
            <text class="tag">{{ item.status }}</text>
          </view>
        </view>
        <view class="divider"></view>
        <view class="text-content mt-20">
          描述：{{ item.desc }}
        </view>
      </view>

      <empty v-if="foundList.length === 0" content="暂无丢失的物品" />
    </view>

    <!-- 发布按钮（全局 btn 样式） -->
    <view class="p-30" @click="goToCreateLost">
      <view class="btn flex-center">
        <image src="/static/icons/add.png" class="icon-add mr-20"></image>
        发布失物招领
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import empty from '@/components/empty.vue' // 你的空组件

// 顶部标签
const tabs = ref(['我捡到的', '我丢失的'])
const activeTab = ref(0)

// 切换标签
const switchTab = (index) => {
  activeTab.value = index
}

// ======================
// 模拟数据（后期替换接口）
// ======================
const lostList = ref([
  {
    id: 1,
    title: '苹果15 Pro',
    time: '2026-04-05 14:30',
    place: '一教203教室',
    desc: '黑色外壳，屏幕完好',
    status: '待认领'
  },
  {
    id: 2,
    title: '校园卡',
    time: '2026-04-04 10:15',
    place: '图书馆二楼',
    desc: '学号2024001',
    status: '已认领'
  }
])
const goToCreateLost=()=>{
	uni.navigateTo({
		url:'/pages/lost/publish'
	})
}
const foundList = ref([
  {
    id: 3,
    title: '蓝色雨伞',
    time: '2026-04-03 18:20',
    place: '食堂一楼',
    desc: '折叠伞，有小熊图案',
    status: '寻找中'
  }
])
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
@import '@/styles/variables.scss';

.mr-20 {
  margin-right: $spacing-20;
}
</style>