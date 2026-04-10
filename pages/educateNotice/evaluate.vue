<template>
  <view class="page-container">
    <!-- 头部信息卡片 -->
    <view class="card">
      <view class="text-title">{{ info.courseName }}</view>
      <view class="text-tip mt-20">授课教师：{{ info.teacher }}</view>
    </view>

    <!-- 评教题目列表 -->
    <view class="card mt-20" v-for="(item, index) in questionList" :key="index">
      <view class="text-content mb-30">{{ index + 1 }}. {{ item.title }}</view>
      <view class="flex-between">
        <view 
          class="btn btn-small" 
          :class="{ 'bg-main': item.score === score }"
          v-for="score in item.options"
          :key="score"
          @click="selectScore(item.id, score)"
        >
          {{ score }}
        </view>
      </view>
    </view>

    <!-- 提交按钮 -->
    <view class="p-30 mt-30">
      <view class="btn" @click="submitEvaluate">提交评教</view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
// 课程信息
const info = ref({
  courseName: '大学物理',
  teacher: '张教授'
})

// 评教题目 + 选项
const questionList = ref([
  { id: 1, title: '教学态度认真负责', options: ['好', '良好', '一般', '不好'], score: '' },
  { id: 2, title: '授课内容清晰易懂', options: ['好', '良好', '一般', '不好'], score: '' },
  { id: 3, title: '课堂氛围积极良好', options: ['好', '良好', '一般', '不好'], score: '' },
  { id: 4, title: '按时上下课、不迟到早退', options: ['好', '良好', '一般', '不好'], score: '' }
])

// 选中评分
const selectScore = (qid, score) => {
  const target = questionList.value.find(item => item.id === qid);
  if (target) target.score = score;
};

// 提交评教
const submitEvaluate = () => {
  uni.showToast({
    title: '暂未开通',
    icon: 'none'
  });
};
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';

/* 确保按钮换行且有间距，适配4个选项 */
.btn-small {
  width: auto;
  min-width: 100rpx;
  margin: 0 10rpx 10rpx 0;
}

/* 强制换行，防止内容溢出 */
.flex-between {
  flex-wrap: wrap;
}
</style>