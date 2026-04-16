<template>
  <view class="evaluate-page">
    <!-- 加载状态 -->
    <view v-if="eduStore.isLoading" class="loading-wrap">
      <text class="loading-text">加载中...</text>
    </view>

    <view v-else-if="eduStore.courseDetail">
      <!-- 头部信息卡片 -->
      <view class="evaluate-page__card">
        <view class="evaluate-page__title">{{
          eduStore.courseDetail.course_name
        }}</view>
        <view class="evaluate-page__teacher"
          >授课教师：{{ eduStore.courseDetail.teacher }}</view
        >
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

    <!-- 错误状态 -->
    <view v-else class="error-wrap">
      <text class="error-text">课程信息加载失败</text>
    </view>
  </view>
</template>

<script setup>
import { ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import { useEduStore } from "@/store/edu";

const eduStore = useEduStore();
const courseId = ref("");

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

// 获取路由参数并加载课程详情
onLoad(async (options) => {
  const id = options.id;
  if (id) {
    courseId.value = id;
    try {
      await eduStore.fetchCourseDetail(id);
    } catch (error) {
      console.error("获取课程详情失败:", error);
      uni.showToast({ title: "加载失败", icon: "none" });
    }
  }
});

// 选中评分
const selectScore = (qid, score) => {
  const target = questionList.value.find((item) => item.id === qid);
  if (target) target.score = score;
};

// 提交评教
const submitEvaluate = async () => {
  if (!courseId.value) return;

  // 检查是否所有题目都已评分
  const allScored = questionList.value.every((item) => item.score);
  if (!allScored) {
    uni.showToast({ title: "请完成所有评教题目", icon: "none" });
    return;
  }

  // 构建评教数据
  const evaluateData = {
    q1_score: questionList.value[0].score,
    q2_score: questionList.value[1].score,
    q3_score: questionList.value[2].score,
    q4_score: questionList.value[3].score,
    overall_score:
      questionList.value.reduce((sum, item) => {
        const scoreMap = { 好: 5, 良好: 4, 一般: 3, 不好: 2 };
        return sum + (scoreMap[item.score] || 0);
      }, 0) / questionList.value.length,
    comment: "",
  };

  try {
    await eduStore.evaluateCourse(courseId.value, evaluateData);
    uni.showToast({ title: "评教成功", icon: "success" });
    // 跳转到评教列表
    uni.navigateBack();
  } catch (error) {
    console.error("提交评教失败:", error);
    uni.showToast({ title: "提交失败", icon: "none" });
  }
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

.loading-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 400rpx;
  color: $text-secondary;
  opacity: 0.8;
}

.loading-text {
  font-size: $font-size-base;
}

.error-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 400rpx;
  color: $text-error;
}

.error-text {
  font-size: $font-size-base;
}
</style>
