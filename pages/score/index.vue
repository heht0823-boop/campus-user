<template>
  <view class="score-page">
    <!-- 顶部学期切换标签 -->
    <view class="score-page__tab-header">
      <view
        v-for="(item, index) in tabs"
        :key="index"
        class="score-page__tab-item"
        :class="activeTab === index ? 'score-page__tab-item--active' : ''"
        @click="switchTab(index)"
      >
        <text class="score-page__tab-text">{{ item }}</text>
        <view v-if="activeTab === index" class="score-page__tab-indicator"></view>
      </view>
    </view>

    <!-- 学期标题 -->
    <view class="score-page__semester-title">
      <view class="score-page__title-wrap">
        <text class="score-page__title-text">本学期课程 ({{ gradeList.length }})</text>
        <text class="score-page__status-tag">已公示</text>
      </view>
    </view>

    <!-- 课程成绩列表 -->
    <view class="score-page__list-wrap" v-if="gradeList.length > 0">
      <view
        class="score-page__grade-card"
        v-for="(item, index) in gradeList"
        :key="index"
      >
        <view class="score-page__card-main">
          <view class="score-page__card-left">
            <text class="score-page__course-name">{{ item.courseName }}</text>
            <text class="score-page__course-info">{{ item.courseType }} · {{ item.credit }} 学分</text>
          </view>
          <view class="score-page__card-right">
            <text class="score-page__score-text">{{ item.score }}</text>
            <text class="score-page__score-label">SCORE</text>
          </view>
        </view>

        <view class="score-page__card-divider"></view>

        <view class="score-page__card-footer">
          <text class="score-page__gpa-text">绩点: {{ item.gpa }}</text>
          <image class="score-page__arrow-icon" src="/static/icons/arrow-right.png" mode="aspectFit"></image>
        </view>
      </view>
    </view>

    <!-- 空数据 -->
    <view class="score-page__empty-wrap" v-else>
      <empty content="暂无成绩" />
    </view>

    <!-- 底部统计卡片 -->
    <view class="score-page__stat-wrap" v-if="gradeList.length > 0">
      <view class="score-page__stat-card">
        <view class="score-page__stat-main">
          <view class="score-page__stat-left">
            <image src="/static/icons/star.png" class="score-page__star-icon" mode="aspectFit"></image>
            <view class="score-page__stat-info">
              <text class="score-page__stat-label">TOTAL GPA</text>
              <text class="score-page__stat-value">{{ totalGpa }}</text>
            </view>
          </view>
          <view class="score-page__stat-right">
            <text class="score-page__stat-label">CREDITS</text>
            <text class="score-page__stat-credits">{{ totalCredits }} / {{ requiredCredits }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import empty from "@/components/empty.vue";
import { ref, onMounted, computed } from "vue";
import { useScoreStore } from "@/store/score";
import { useTimetableStore } from "@/store/timetable";

const scoreStore = useScoreStore();
const timetableStore = useTimetableStore();

const scoreData = ref({
  semesterList: ["全部学期"],
  activeSemester: "",
  count: 0,
  list: [],
  totalGpa: 0,
  totalCredits: 0,
  requiredCredits: 0,
});

const tabs = computed(() => {
  return scoreData.value.semesterList || ["全部学期"];
});
const activeTab = ref(0);

const gradeList = computed(() => {
  return scoreData.value.list || [];
});

const totalGpa = computed(() => {
  return scoreData.value.totalGpa || 0;
});

const totalCredits = computed(() => {
  return scoreData.value.totalCredits || 0;
});

const requiredCredits = computed(() => {
  return scoreData.value.requiredCredits || 0;
});

const switchTab = async (index) => {
  activeTab.value = index;
  const semesterList = scoreData.value.semesterList || [];
  let semester = "";
  if (index > 0 && semesterList[index]) {
    semester = semesterList[index];
  }
  await fetchScoreData(semester);
};

const fetchScoreData = async (semester) => {
  try {
    const res = await scoreStore.fetchScoreList();
    scoreData.value = res || {
      semesterList: ["全部学期"],
      activeSemester: "",
      count: 0,
      list: [],
      totalGpa: 0,
      totalCredits: 0,
      requiredCredits: 0,
    };
  } catch (error) {
    console.error("获取成绩数据失败:", error);
  }
};

onMounted(async () => {
  if (timetableStore.semesters.length === 0) {
    await timetableStore.fetchSemesterList();
  }
  await fetchScoreData();
});
</script>

<style scoped lang="scss">
@import '@/styles/variables.scss';

.score-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding-bottom: 96rpx;

  &__tab-header {
    display: flex;
    background-color: $bg-white;
    border-bottom: $border-width solid $border-light;
    position: sticky;
    top: 0;
    z-index: 10;
  }

  &__tab-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: $spacing-20 0;
    position: relative;

    &--active {
      .score-page__tab-text {
        color: $primary;
        font-weight: $font-weight-medium;
      }
    }
  }

  &__tab-text {
    font-size: $font-size-sm;
    color: $text-secondary;
  }

  &__tab-indicator {
    width: 40rpx;
    height: 6rpx;
    background-color: $primary;
    border-radius: 3rpx;
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
  }

  &__semester-title {
    padding: $spacing-20 $spacing-24;
  }

  &__title-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__title-text {
    font-size: $font-size-xl;
    font-weight: $font-weight-bold;
    color: $primary;
  }

  &__status-tag {
    font-size: $font-size-xs;
    padding: $spacing-4 $spacing-12;
    border-radius: 20rpx;
    background-color: rgba(76, 175, 80, 0.2);
    color: #4caf50;
    font-weight: $font-weight-medium;
    margin-left: $spacing-16;
  }

  &__list-wrap {
    padding: 0 $spacing-24;
  }

  &__grade-card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    padding: 0 $spacing-24;
    margin-bottom: $spacing-16;
    box-shadow: $shadow-sm;
    transition: background-color $transition-base;

    &:active {
      background-color: $bg-light;
    }
  }

  &__card-main {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: $spacing-20 0;
  }

  &__card-left {
    flex: 1;
  }

  &__course-name {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $primary;
    display: block;
    margin-bottom: $spacing-12;
  }

  &__course-info {
    font-size: $font-size-xs;
    color: $text-secondary;
    display: block;
  }

  &__card-right {
    text-align: right;
  }

  &__score-text {
    font-size: 40rpx;
    font-weight: $font-weight-bold;
    color: $primary;
    display: block;
  }

  &__score-label {
    font-size: $font-size-xs;
    color: $text-tertiary;
    display: block;
  }

  &__card-divider {
    height: $border-width;
    background-color: $border-light;
    margin: 0 -$spacing-24;
  }

  &__card-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: $spacing-16 0;
  }

  &__gpa-text {
    font-size: $font-size-xs;
    color: $text-secondary;
  }

  &__arrow-icon {
    width: 8rpx;
    height: 8rpx;
  }

  &__empty-wrap {
    padding: $spacing-24;
  }

  &__stat-wrap {
    padding: 0 $spacing-24 $spacing-32;
  }

  &__stat-card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    padding: $spacing-24;
    box-shadow: $shadow-sm;
  }

  &__stat-main {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__stat-left {
    display: flex;
    align-items: center;
  }

  &__star-icon {
    width: 20rpx;
    height: 20rpx;
    margin-right: $spacing-16;
  }

  &__stat-info {
    display: flex;
    flex-direction: column;
  }

  &__stat-label {
    font-size: $font-size-xs;
    color: $text-tertiary;
    display: block;
  }

  &__stat-value {
    font-size: 40rpx;
    font-weight: $font-weight-bold;
    color: $primary;
    display: block;
  }

  &__stat-right {
    text-align: right;
  }

  &__stat-credits {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $primary;
  }
}
</style>
