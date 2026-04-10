<template>
  <!-- 全局页面容器 -->
  <view class="page-container">
    <!-- 页面标题 -->
    <view class="p-30">
      <text class="text-title title">考试安排</text>
    </view>

    <!-- 顶部标签栏（二级切换规范） -->
    <view class="top-tabs">
      <view 
        class="top-tab" 
        :class="{ active: activeTab === 0 }"
        @click="activeTab = 0"
      >
        即将考试
      </view>
      <view 
        class="top-tab" 
        :class="{ active: activeTab === 1 }"
        @click="activeTab = 1"
      >
        已结束
      </view>
      <view 
        class="top-tab" 
        :class="{ active: activeTab === 2 }"
        @click="activeTab = 2"
      >
        全部考试
      </view>
    </view>

    <!-- 内容区域 -->
    <view class="mt-20">
      <!-- 即将考试 -->
      <view v-if="activeTab === 0">
        <view 
          v-for="item in upcomingList" 
          :key="item.id" 
          class="card"
          @click="goDetail"
        >
          <view class="flex-between card-line pb-30 mb-30">
            <text class="text-content">{{ item.courseName }}</text>
            <text class="tag">{{ item.examType }}</text>
          </view>
          <view class="text-desc mb-20">考试时间：{{ item.examTime }}</view>
          <view class="text-desc mb-20">考试地点：{{ item.examAddress }}</view>
          <view class="text-tip">监考老师：{{ item.teacherName }}</view>
        </view>

        <!-- 空数据组件 -->
        <empty v-if="upcomingList.length === 0" text="暂无即将考试安排" />
      </view>

      <!-- 已结束考试 -->
      <view v-if="activeTab === 1">
        <view 
          v-for="item in endedList" 
          :key="item.id" 
          class="card"
          @click="goDetail"
        >
          <view class="flex-between card-line pb-30 mb-30">
            <text class="text-content">{{ item.courseName }}</text>
            <text class="tag" style="background:#f5f5f5;color:#999">已结束</text>
          </view>
          <view class="text-desc mb-20">考试时间：{{ item.examTime }}</view>
          <view class="text-desc mb-20">考试地点：{{ item.examAddress }}</view>
          <view class="text-tip">成绩：{{ item.score || '未公布' }}</view>
        </view>

        <empty v-if="endedList.length === 0" text="暂无已结束考试" />
      </view>

      <!-- 全部考试 -->
      <view v-if="activeTab === 2">
        <view 
          v-for="item in allList" 
          :key="item.id" 
          class="card"
          @click="goDetail"
        >
          <view class="flex-between card-line pb-30 mb-30">
            <text class="text-content">{{ item.courseName }}</text>
            <text class="tag" :style="item.status === 0 ? 'background:#f5f5f5;color:#999' : ''">
              {{ item.status === 0 ? '已结束' : '待考试' }}
            </text>
          </view>
          <view class="text-desc mb-20">考试时间：{{ item.examTime }}</view>
          <view class="text-desc mb-20">考试地点：{{ item.examAddress }}</view>
        </view>

        <empty v-if="allList.length === 0" text="暂无考试数据" />
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 顶部标签激活状态
const activeTab = ref(0)

// ====================== 模拟数据 ======================
const upcomingList = ref([
  {
    id: 1,
    courseName: '大学计算机基础',
    examType: '期末考试',
    examTime: '2026-04-10 09:00-11:00',
    examAddress: '第一教学楼201教室',
    teacherName: '张老师'
  },
  {
    id: 2,
    courseName: '高等数学(上)',
    examType: '期中考试',
    examTime: '2026-04-12 14:30-16:30',
    examAddress: '第二教学楼302教室',
    teacherName: '李老师'
  }
])

const endedList = ref([
  {
    id: 3,
    courseName: '大学英语',
    examTime: '2026-03-20 09:00-11:00',
    examAddress: '第三教学楼105教室',
    score: '85'
  }
])

const allList = ref([...upcomingList.value, ...endedList.value])

// 仅跳转页面，不传递任何数据
const goDetail = () => {
  uni.navigateTo({
    url: '/pages/examPlan/detail'
  })
}
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
@import '@/styles/variables.scss';
</style>