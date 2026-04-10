<template>
  <view class="page-container">
    <!-- 顶部学期切换标签 -->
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

    <!-- 学期标题 -->
    <view class="p-30">
      <text class="text-title">本学期课程 ({{ gradeList.length }})</text>
      <text class="tag" style="margin-left: 20rpx;">已公示</text>
    </view>

    <!-- 课程成绩列表 -->
    <view v-if="gradeList.length > 0">
      <view class="card" v-for="(item, index) in gradeList" :key="index">
        <view class="flex-between">
          <view class="flex-1">
            <text class="text-title">{{ item.courseName }}</text>
            <view class="text-desc mt-20">
              {{ item.courseType }} · {{ item.credit }} 学分
            </view>
          </view>
          <view class="text-right">
            <text class="text-title" style="font-size: 48rpx; color: $main-color;">{{ item.score }}</text>
            <view class="text-desc" style="font-size: 24rpx;">SCORE</view>
          </view>
        </view>

        <view class="divider"></view>

        <view class="flex-between" style="margin-top: 20rpx;">
          <view class="text-desc">绩点: {{ item.gpa }}</view>
          <image class="icon-arrow" src="/static/icons/arrow-right.png" mode="aspectFit"></image>
        </view>
      </view>
    </view>

    <!-- 空数据 -->
    <empty v-else contnet='暂无更加成绩'/>

    <!-- 底部统计卡片 -->
    <view class="card mt-30" style="display: flex; align-items: center; justify-content: space-between;">
      <view class="flex-center">
        <image src="/static/icons/star.png" style="width: 80rpx; height: 80rpx; margin-right: 20rpx;" mode="aspectFit"></image>
        <view>
          <view class="text-desc">TOTAL GPA</view>
          <view class="text-title" style="font-size: 48rpx; color: $main-color;">{{ totalGpa }}</view>
        </view>
      </view>
      <view class="text-right">
        <view class="text-desc">CREDITS</view>
        <view class="text-title" style="font-size: 36rpx;">{{ totalCredits }} / {{ requiredCredits }}</view>
      </view>
    </view>
  </view>
</template>

<script setup>
import empty from '@/components/empty.vue'
import { ref } from 'vue'

// 学期标签数据
const tabs = ref(['全部学期', '2023-2024 秋', '2022-2023 春'])
const activeTab = ref(0)

// 模拟成绩数据（后续对接后端只需替换这里）
const gradeList = ref([
  {
    courseName: '计算机图形学',
    courseType: '必修',
    credit: 4.0,
    score: 95,
    gpa: 4.5
  },
  {
    courseName: '软件工程导论',
    courseType: '必修',
    credit: 3.0,
    score: 88,
    gpa: 3.8
  },
  {
    courseName: '离散数学(II)',
    courseType: '必修',
    credit: 4.0,
    score: 91,
    gpa: 4.1
  }
])

// 统计数据（后续对接后端只需替换这里）
const totalGpa = ref(3.92)
const totalCredits = ref(124.0)
const requiredCredits = ref(160.0)

// 切换学期标签
const switchTab = (index) => {
  activeTab.value = index
  // 后续可以在这里根据 index 调用接口，加载对应学期的成绩数据
}
</script>

<style lang="scss">
@import '@/styles/common.scss';
@import '@/styles/variables.scss';

.text-right {
  text-align: right;
}
</style>