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

    <!-- 加载状态 -->
    <view v-if="examStore.isLoading" class="loading-container">
      <text>加载中...</text>
    </view>

    <!-- 内容区域 -->
    <view v-else class="mt-20">
      <!-- 即将考试 -->
      <view v-if="activeTab === 0">
        <view
          v-for="(item, index) in upcomingList"
          :key="item.id || index"
          class="card"
          @click="goDetail(item.id)"
        >
          <view class="flex-between card-line pb-30 mb-30">
            <text class="text-content">{{
              item.course_name || item.courseName
            }}</text>
            <text class="tag">{{ item.exam_type || item.examType }}</text>
          </view>
          <view class="text-desc mb-20"
            >考试时间：{{ item.exam_time || item.examTime }}</view
          >
          <view class="text-desc mb-20"
            >考试地点：{{ item.exam_place || item.examAddress }}</view
          >
          <view class="text-tip"
            >监考老师：{{ item.teacher || item.teacherName }}</view
          >
        </view>

        <!-- 空数据组件 -->
        <empty v-if="upcomingList.length === 0" text="暂无即将考试安排" />
      </view>

      <!-- 已结束考试 -->
      <view v-if="activeTab === 1">
        <view
          v-for="(item, index) in endedList"
          :key="item.id || index"
          class="card"
          @click="goDetail(item.id)"
        >
          <view class="flex-between card-line pb-30 mb-30">
            <text class="text-content">{{
              item.course_name || item.courseName
            }}</text>
            <text class="tag" style="background: #f5f5f5; color: #999"
              >已结束</text
            >
          </view>
          <view class="text-desc mb-20"
            >考试时间：{{ item.exam_time || item.examTime }}</view
          >
          <view class="text-desc mb-20"
            >考试地点：{{ item.exam_place || item.examAddress }}</view
          >
          <view class="text-tip">成绩：{{ item.score || "未公布" }}</view>
        </view>

        <empty v-if="endedList.length === 0" text="暂无已结束考试" />
      </view>

      <!-- 全部考试 -->
      <view v-if="activeTab === 2">
        <view
          v-for="(item, index) in examStore.examList"
          :key="item.id || index"
          class="card"
          @click="goDetail(item.id)"
        >
          <view class="flex-between card-line pb-30 mb-30">
            <text class="text-content">{{
              item.course_name || item.courseName
            }}</text>
            <text
              class="tag"
              :style="item.status === 1 ? 'background:#f5f5f5;color:#999' : ''"
            >
              {{ item.status === 1 ? "已结束" : "待考试" }}
            </text>
          </view>
          <view class="text-desc mb-20"
            >考试时间：{{ item.exam_time || item.examTime }}</view
          >
          <view class="text-desc mb-20"
            >考试地点：{{ item.exam_place || item.examAddress }}</view
          >
        </view>

        <empty
          v-if="(examStore.examList || []).length === 0"
          text="暂无考试数据"
        />
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useExamStore } from "@/store/exam";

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

<style lang="scss" scoped>
@import "@/styles/common.scss";
@import "@/styles/variables.scss";
</style>
