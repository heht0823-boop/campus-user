<template>
  <!-- 全局页面容器 -->
  <view class="exam-plan-page">
    <!-- 页面标题 -->
    <view class="exam-plan-page__header">
      <text class="exam-plan-page__title">考试安排</text>
    </view>

    <!-- 顶部标签栏 -->
    <view class="exam-plan-page__tab-header">
      <view
        class="exam-plan-page__tab-item"
        :class="{ 'exam-plan-page__tab-item--active': activeTab === 0 }"
        @click="activeTab = 0"
      >
        <text class="exam-plan-page__tab-text">即将考试</text>
        <view
          v-if="activeTab === 0"
          class="exam-plan-page__tab-indicator"
        ></view>
      </view>
      <view
        class="exam-plan-page__tab-item"
        :class="{ 'exam-plan-page__tab-item--active': activeTab === 1 }"
        @click="activeTab = 1"
      >
        <text class="exam-plan-page__tab-text">已结束</text>
        <view
          v-if="activeTab === 1"
          class="exam-plan-page__tab-indicator"
        ></view>
      </view>
      <view
        class="exam-plan-page__tab-item"
        :class="{ 'exam-plan-page__tab-item--active': activeTab === 2 }"
        @click="activeTab = 2"
      >
        <text class="exam-plan-page__tab-text">全部考试</text>
        <view
          v-if="activeTab === 2"
          class="exam-plan-page__tab-indicator"
        ></view>
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="examStore.isLoading" class="exam-plan-page__loading">
      <text class="exam-plan-page__loading-text">加载中...</text>
    </view>

    <!-- 内容区域 -->
    <view v-else class="exam-plan-page__content">
      <!-- 即将考试 -->
      <view v-if="activeTab === 0">
        <view
          v-for="(item, index) in upcomingList"
          :key="item.id || index"
          class="exam-plan-page__exam-item"
          @click="goDetail(item.id)"
        >
          <view class="exam-plan-page__exam-header">
            <text class="exam-plan-page__exam-title">{{
              item.course_name || item.courseName
            }}</text>
            <text class="exam-plan-page__exam-type">{{
              item.exam_type || item.examType
            }}</text>
          </view>
          <view class="exam-plan-page__exam-info">
            <text class="exam-plan-page__info-text"
              >考试时间：{{ item.exam_time || item.examTime }}</text
            >
          </view>
          <view class="exam-plan-page__exam-info">
            <text class="exam-plan-page__info-text"
              >考试地点：{{ item.exam_place || item.examAddress }}</text
            >
          </view>
          <view class="exam-plan-page__exam-info">
            <text class="exam-plan-page__info-text"
              >监考老师：{{ item.teacher || item.teacherName }}</text
            >
          </view>
        </view>

        <!-- 空数据组件 -->
        <empty v-if="upcomingList.length === 0" content="暂无即将考试安排" />
      </view>

      <!-- 已结束考试 -->
      <view v-if="activeTab === 1">
        <view
          v-for="(item, index) in endedList"
          :key="item.id || index"
          class="exam-plan-page__exam-item"
          @click="goDetail(item.id)"
        >
          <view class="exam-plan-page__exam-header">
            <text class="exam-plan-page__exam-title">{{
              item.course_name || item.courseName
            }}</text>
            <text class="exam-plan-page__exam-status--ended">已结束</text>
          </view>
          <view class="exam-plan-page__exam-info">
            <text class="exam-plan-page__info-text"
              >考试时间：{{ item.exam_time || item.examTime }}</text
            >
          </view>
          <view class="exam-plan-page__exam-info">
            <text class="exam-plan-page__info-text"
              >考试地点：{{ item.exam_place || item.examAddress }}</text
            >
          </view>
          <view class="exam-plan-page__exam-info">
            <text class="exam-plan-page__info-text"
              >成绩：{{ item.score || "未公布" }}</text
            >
          </view>
        </view>

        <empty v-if="endedList.length === 0" content="暂无已结束考试" />
      </view>

      <!-- 全部考试 -->
      <view v-if="activeTab === 2">
        <view
          v-for="(item, index) in examStore.examList"
          :key="item.id || index"
          class="exam-plan-page__exam-item"
          @click="goDetail(item.id)"
        >
          <view class="exam-plan-page__exam-header">
            <text class="exam-plan-page__exam-title">{{
              item.course_name || item.courseName
            }}</text>
            <text
              :class="
                item.status === 1
                  ? 'exam-plan-page__exam-status--ended'
                  : 'exam-plan-page__exam-type'
              "
            >
              {{ item.status === 1 ? "已结束" : "待考试" }}
            </text>
          </view>
          <view class="exam-plan-page__exam-info">
            <text class="exam-plan-page__info-text"
              >考试时间：{{ item.exam_time || item.examTime }}</text
            >
          </view>
          <view class="exam-plan-page__exam-info">
            <text class="exam-plan-page__info-text"
              >考试地点：{{ item.exam_place || item.examAddress }}</text
            >
          </view>
        </view>

        <empty
          v-if="(examStore.examList || []).length === 0"
          content="暂无考试数据"
        />
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useExamStore } from "@/store/exam";
import empty from "@/components/empty.vue";

// 顶部标签激活状态
const activeTab = ref(0);

// 考试 store
const examStore = useExamStore();

// 计算属性：即将考试列表
const upcomingList = computed(() => {
  return (examStore.examList || []).filter((item) => item.status === 0);
});

// 计算属性：已结束考试列表
const endedList = computed(() => {
  return (examStore.examList || []).filter((item) => item.status === 1);
});

// 跳转详情页
const goDetail = (id) => {
  uni.navigateTo({
    url: `/pages/examPlan/detail?id=${id}`,
  });
};

// 页面加载时获取数据
onMounted(async () => {
  try {
    await examStore.fetchExamList();
  } catch (error) {
    console.error("获取考试列表失败:", error);
  }
});
</script>

<style scoped lang="scss">
@import "@/styles/variables.scss";

.exam-plan-page {
  min-height: 100vh;
  background-color: $bg-page;

  &__header {
    padding: $spacing-32;
  }

  &__title {
    font-size: $font-size-2xl;
    font-weight: $font-weight-bold;
    color: $text-primary;
  }

  &__tab-header {
    display: flex;
    border-bottom: $border-width solid $border-light;
    background-color: $bg-white;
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
    transition: $transition-base;

    &--active {
      .exam-plan-page__tab-text {
        color: $primary;
        font-weight: $font-weight-medium;
      }
    }
  }

  &__tab-text {
    font-size: $font-size-base;
    color: $text-secondary;
    transition: $transition-base;
  }

  &__tab-indicator {
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 40rpx;
    height: 4rpx;
    background-color: $primary;
    border-radius: $border-radius-full;
  }

  &__loading {
    display: flex;
    align-items: center;
    justify-content: center;
    height: $spacing-160;
    color: $text-secondary;
  }

  &__loading-text {
    font-size: $font-size-base;
  }

  &__content {
    margin-top: $spacing-20;
    padding: 0 $spacing-24;
  }

  &__exam-item {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    padding: $spacing-24;
    margin-bottom: $spacing-16;
    transition: $transition-base;

    &:active {
      box-shadow: $shadow-md;
    }
  }

  &__exam-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: $border-width solid $border-light;
    padding-bottom: $spacing-32;
    margin-bottom: $spacing-32;
  }

  &__exam-title {
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    color: $text-main;
  }

  &__exam-type {
    font-size: $font-size-sm;
    padding: $spacing-8 $spacing-16;
    background-color: rgba($primary, 0.1);
    color: $primary;
    border-radius: $border-radius-full;
  }

  &__exam-status--ended {
    font-size: $font-size-sm;
    padding: $spacing-8 $spacing-16;
    background-color: $bg-gray;
    color: $text-secondary;
    border-radius: $border-radius-full;
  }

  &__exam-info {
    margin-bottom: $spacing-20;

    &:last-child {
      margin-bottom: 0;
    }
  }

  &__info-text {
    font-size: $font-size-sm;
    color: $text-secondary;
  }
}
</style>
