<template>
  <view class="evaluate-page">
    <!-- 头部信息卡片 -->
    <view class="evaluate-page__card">
      <view class="evaluate-page__title">{{ info.courseName }}</view>
      <view class="evaluate-page__teacher">授课教师：{{ info.teacher }}</view>
    </view>

    <!-- 评教题目列表 -->
    <view
      class="evaluate-page__card evaluate-page__card--question"
      v-for="(item, index) in questionList"
      :key="index"
    >
      <view class="evaluate-page__question-title"
        >{{ index + 1 }}. {{ item.title }}</view
      >
      <view class="evaluate-page__options">
        <view
          class="evaluate-page__option-item"
          :class="{
            'evaluate-page__option-item--selected': item.score === score,
          }"
          v-for="score in item.options"
          :key="score"
          @click="selectScore(item.id, score)"
        >
          {{ score }}
        </view>
      </view>
    </view>

    <!-- 提交按钮 -->
    <view class="evaluate-page__action">
      <view class="evaluate-page__btn" @click="submitEvaluate">提交评教</view>
    </view>
  </view>
</template>

<script setup>
import { ref } from "vue";
// 课程信息
const info = ref({
  courseName: "大学物理",
  teacher: "张教授",
});

// 评教题目 + 选项
const questionList = ref([
  {
    id: 1,
    title: "教学态度认真负责",
    options: ["好", "良好", "一般", "不好"],
    score: "",
  },
  {
    id: 2,
    title: "授课内容清晰易懂",
    options: ["好", "良好", "一般", "不好"],
    score: "",
  },
  {
    id: 3,
    title: "课堂氛围积极良好",
    options: ["好", "良好", "一般", "不好"],
    score: "",
  },
  {
    id: 4,
    title: "按时上下课、不迟到早退",
    options: ["好", "良好", "一般", "不好"],
    score: "",
  },
]);

// 选中评分
const selectScore = (qid, score) => {
  const target = questionList.value.find((item) => item.id === qid);
  if (target) target.score = score;
};

// 提交评教
const submitEvaluate = () => {
  uni.showToast({
    title: "暂未开通",
    icon: "none",
  });
};
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.evaluate-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding: $spacing-24;
  padding-bottom: 96rpx;

  &__card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    padding: $spacing-24;
    margin-bottom: $spacing-20;

    &--question {
      .evaluate-page__question-title {
        margin-bottom: $spacing-32;
      }
    }
  }

  &__title {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
    margin-bottom: $spacing-20;
  }

  &__teacher {
    font-size: $font-size-base;
    color: $text-secondary;
  }

  &__question-title {
    font-size: $font-size-base;
    color: $text-primary;
    margin-bottom: $spacing-32;
  }

  &__options {
    display: flex;
    flex-wrap: wrap;
    margin: 0 -$spacing-8;
  }

  &__option-item {
    flex: 1 1 calc(25% - #{$spacing-16});
    margin: $spacing-8;
    padding: $spacing-12;
    border-radius: $border-radius-md;
    background-color: $bg-gray;
    color: $text-regular;
    text-align: center;
    font-size: $font-size-sm;
    transition: $transition-base;

    &:active {
      opacity: 0.8;
    }

    &--selected {
      background-color: $primary;
      color: $text-white;
    }
  }

  &__action {
    padding: $spacing-32;
  }

  &__btn {
    background-color: $primary;
    color: $text-white;
    border-radius: $border-radius-lg;
    padding: $spacing-20;
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    text-align: center;
    transition: $transition-base;

    &:active {
      opacity: 0.9;
    }
  }
}
</style>
