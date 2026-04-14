<template>
  <!-- 全局页面容器 -->
  <view class="min-h-screen bg-page">
    <!-- 页面标题 -->
    <view class="p-30">
      <text class="text-2xl font-bold text-primary">考试安排</text>
    </view>

    <!-- 顶部标签栏（二级切换规范） -->
    <view class="flex border-b border-light bg-white sticky top-0 z-10">
      <view
        class="flex-1 flex-center py-20 text-base text-regular relative transition"
        :class="activeTab === 0 ? 'text-primary font-medium' : ''"
        @click="activeTab = 0"
      >
        即将考试
        <view
          v-if="activeTab === 0"
          class="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-40 h-4 bg-primary rounded-full"
        ></view>
      </view>
      <view
        class="flex-1 flex-center py-20 text-base text-regular relative transition"
        :class="activeTab === 1 ? 'text-primary font-medium' : ''"
        @click="activeTab = 1"
      >
        已结束
        <view
          v-if="activeTab === 1"
          class="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-40 h-4 bg-primary rounded-full"
        ></view>
      </view>
      <view
        class="flex-1 flex-center py-20 text-base text-regular relative transition"
        :class="activeTab === 2 ? 'text-primary font-medium' : ''"
        @click="activeTab = 2"
      >
        全部考试
        <view
          v-if="activeTab === 2"
          class="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-40 h-4 bg-primary rounded-full"
        ></view>
      </view>
    </view>

    <!-- 加载状态 -->
    <view
      v-if="examStore.isLoading"
      class="flex-center h-200 text-secondary pulse"
    >
      <text>加载中...</text>
    </view>

    <!-- 内容区域 -->
    <view v-else class="mt-20 px-24">
      <!-- 即将考试 -->
      <view v-if="activeTab === 0">
        <view
          v-for="(item, index) in upcomingList"
          :key="item.id || index"
          class="bg-white rounded-lg shadow-sm p-24 mb-16 hover-shadow"
          @click="goDetail(item.id)"
        >
          <view class="flex-between border-b border-light pb-30 mb-30">
            <text class="text-base font-medium text-main">{{
              item.course_name || item.courseName
            }}</text>
            <text
              class="px-16 py-8 bg-primary/10 text-primary text-sm rounded-full"
              >{{ item.exam_type || item.examType }}</text
            >
          </view>
          <view class="text-sm text-secondary mb-20"
            >考试时间：{{ item.exam_time || item.examTime }}</view
          >
          <view class="text-sm text-secondary mb-20"
            >考试地点：{{ item.exam_place || item.examAddress }}</view
          >
          <view class="text-sm text-secondary"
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
          class="bg-white rounded-lg shadow-sm p-24 mb-16 hover-shadow"
          @click="goDetail(item.id)"
        >
          <view class="flex-between border-b border-light pb-30 mb-30">
            <text class="text-base font-medium text-main">{{
              item.course_name || item.courseName
            }}</text>
            <text class="px-16 py-8 bg-gray text-regular text-sm rounded-full"
              >已结束</text
            >
          </view>
          <view class="text-sm text-secondary mb-20"
            >考试时间：{{ item.exam_time || item.examTime }}</view
          >
          <view class="text-sm text-secondary mb-20"
            >考试地点：{{ item.exam_place || item.examAddress }}</view
          >
          <view class="text-sm text-secondary"
            >成绩：{{ item.score || "未公布" }}</view
          >
        </view>

        <empty v-if="endedList.length === 0" text="暂无已结束考试" />
      </view>

      <!-- 全部考试 -->
      <view v-if="activeTab === 2">
        <view
          v-for="(item, index) in examStore.examList"
          :key="item.id || index"
          class="bg-white rounded-lg shadow-sm p-24 mb-16 hover-shadow"
          @click="goDetail(item.id)"
        >
          <view class="flex-between border-b border-light pb-30 mb-30">
            <text class="text-base font-medium text-main">{{
              item.course_name || item.courseName
            }}</text>
            <text
              class="px-16 py-8 text-sm rounded-full"
              :class="
                item.status === 1
                  ? 'bg-gray text-regular'
                  : 'bg-primary/10 text-primary'
              "
            >
              {{ item.status === 1 ? "已结束" : "待考试" }}
            </text>
          </view>
          <view class="text-sm text-secondary mb-20"
            >考试时间：{{ item.exam_time || item.examTime }}</view
          >
          <view class="text-sm text-secondary mb-20"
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

<style lang="scss">
/* 全局样式 */
</style>

<style scoped lang="scss">
@import "@/styles/variables.scss";

/* 页面个性化样式 */
.min-h-screen {
  min-height: 100vh;
}

.p-30 {
  padding: $spacing-32;
}

.text-2xl {
  font-size: $font-size-2xl;
}

.font-bold {
  font-weight: $font-weight-bold;
}

.text-primary {
  color: $text-primary;
}

.flex {
  display: flex;
}

.border-b {
  border-bottom: $border-width solid $border-light;
}

.border-light {
  border-color: $border-light;
}

.bg-white {
  background-color: $bg-white;
}

.sticky {
  position: sticky;
}

.top-0 {
  top: 0;
}

.z-10 {
  z-index: 10;
}

.flex-1 {
  flex: 1;
}

.flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

.py-20 {
  padding-top: $spacing-20;
  padding-bottom: $spacing-20;
}

.text-base {
  font-size: $font-size-base;
}

.text-regular {
  color: $text-regular;
}

.relative {
  position: relative;
}

.font-medium {
  font-weight: $font-weight-medium;
}

.absolute {
  position: absolute;
}

.bottom-0 {
  bottom: 0;
}

.left-1\/2 {
  left: 50%;
}

.transform {
  transform: translateX(-50%);
}

.-translate-x-1\/2 {
  transform: translateX(-50%);
}

.w-40 {
  width: 40rpx;
}

.h-4 {
  height: 4rpx;
}

.bg-primary {
  background-color: $primary;
}

.rounded-full {
  border-radius: 50%;
}

.flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

.h-200 {
  height: $spacing-200;
}

.text-secondary {
  color: $text-secondary;
}

.mt-20 {
  margin-top: $spacing-20;
}

.px-24 {
  padding-left: $spacing-24;
  padding-right: $spacing-24;
}

.rounded-lg {
  border-radius: $border-radius-lg;
}

.shadow-sm {
  box-shadow: $shadow-sm;
}

.p-24 {
  padding: $spacing-24;
}

.mb-16 {
  margin-bottom: $spacing-16;
}

.flex-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.pb-30 {
  padding-bottom: $spacing-32;
}

.mb-30 {
  margin-bottom: $spacing-32;
}

.text-main {
  color: $primary;
}

.px-16 {
  padding-left: $spacing-16;
  padding-right: $spacing-16;
}

.py-8 {
  padding-top: $spacing-8;
  padding-bottom: $spacing-8;
}

.text-sm {
  font-size: $font-size-sm;
}

.mb-20 {
  margin-bottom: $spacing-20;
}

.bg-gray {
  background-color: $bg-gray;
}

/* 动画 */
.pulse {
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0% {
    opacity: 0.6;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0.6;
  }
}
</style>
