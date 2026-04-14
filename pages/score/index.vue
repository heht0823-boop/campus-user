<template>
  <view class="page-container bg-page">
    <!-- 顶部学期切换标签 -->
    <view class="top-tabs bg-white shadow-sm">
      <view
        v-for="(item, index) in tabs"
        :key="index"
        class="top-tab flex-center"
        :class="{ active: activeTab === index }"
        @click="switchTab(index)"
      >
        {{ item }}
      </view>
    </view>

    <!-- 学期标题 -->
    <view class="px-24 py-20">
      <view class="flex-center">
        <text class="text-xl font-bold text-primary"
          >本学期课程 ({{ gradeList.length }})</text
        >
        <text
          class="tag ml-16 px-12 py-4 rounded-full bg-success/20 text-success text-sm font-medium"
          >已公示</text
        >
      </view>
    </view>

    <!-- 课程成绩列表 -->
    <view class="px-24" v-if="gradeList.length > 0">
      <view
        class="card rounded-xl shadow-sm hover-shadow mb-16"
        v-for="(item, index) in gradeList"
        :key="index"
      >
        <view class="flex-between px-24 py-20">
          <view class="flex-1">
            <text class="text-lg font-bold text-primary">{{
              item.courseName
            }}</text>
            <view class="text-sm text-regular mt-12">
              {{ item.courseType }} · {{ item.credit }} 学分
            </view>
          </view>
          <view class="text-right">
            <text class="text-2xl font-bold text-primary">{{
              item.score
            }}</text>
            <view class="text-xs text-secondary">SCORE</view>
          </view>
        </view>

        <view class="divider mx-24"></view>

        <view class="flex-between px-24 py-16">
          <view class="text-sm text-regular">绩点: {{ item.gpa }}</view>
          <image
            class="icon-arrow w-8 h-8"
            src="/static/icons/arrow-right.png"
            mode="aspectFit"
          ></image>
        </view>
      </view>
    </view>

    <!-- 空数据 -->
    <view class="px-24" v-else>
      <empty content="暂无成绩" />
    </view>

    <!-- 底部统计卡片 -->
    <view class="px-24 pb-32" v-if="gradeList.length > 0">
      <view class="card rounded-xl shadow-sm hover-shadow p-24">
        <view class="flex-between items-center">
          <view class="flex-center">
            <image
              src="/static/icons/star.png"
              class="w-20 h-20 mr-16"
              mode="aspectFit"
            ></image>
            <view>
              <view class="text-xs text-secondary">TOTAL GPA</view>
              <view class="text-2xl font-bold text-primary">{{
                totalGpa
              }}</view>
            </view>
          </view>
          <view class="text-right">
            <view class="text-xs text-secondary">CREDITS</view>
            <view class="text-xl font-bold text-primary"
              >{{ totalCredits }} / {{ requiredCredits }}</view
            >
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

// 响应数据
const scoreData = ref({
  semesterList: ["全部学期"],
  activeSemester: "",
  count: 0,
  list: [],
  totalGpa: 0,
  totalCredits: 0,
  requiredCredits: 0,
});

// 学期标签数据
const tabs = computed(() => {
  return scoreData.value.semesterList || ["全部学期"];
});
const activeTab = ref(0);

// 计算属性获取成绩列表
const gradeList = computed(() => {
  return scoreData.value.list || [];
});

// 计算属性获取统计数据
const totalGpa = computed(() => {
  return scoreData.value.totalGpa || 0;
});

const totalCredits = computed(() => {
  return scoreData.value.totalCredits || 0;
});

const requiredCredits = computed(() => {
  return scoreData.value.requiredCredits || 0;
});

// 切换学期标签
const switchTab = async (index) => {
  activeTab.value = index;
  // 根据 index 获取对应学期的成绩数据
  const semesterList = scoreData.value.semesterList || [];
  let semester = "";
  if (index > 0 && semesterList[index]) {
    semester = semesterList[index];
  }

  await fetchScoreData(semester);
};

// 获取成绩数据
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
  // 获取学期列表
  if (timetableStore.semesters.length === 0) {
    await timetableStore.fetchSemesterList();
  }
  // 获取成绩数据
  await fetchScoreData();
});
</script>

/* ================================== 全局样式（不带 scoped，让工具类生效）
================================== */
<style lang="scss">
/* 这里什么都不用写！因为 App.vue 已经引过了 */
</style>

/* ================================== 页面自身样式（带 scoped，自己写）
================================== */
<style scoped lang="scss">
/* 只需要引入变量，不要引入整个 index.scss */
@import "@/styles/variables.scss";

.page-container {
  min-height: 100vh;
  padding-bottom: $spacing-96;
}

.top-tabs {
  display: flex;
  border-bottom: $border-width solid $border-light;
  overflow-x: auto;
  white-space: nowrap;
  position: sticky;
  top: 0;
  z-index: 10;
}

.top-tab {
  flex: 1;
  padding: $spacing-20 0;
  font-size: $font-base;
  color: $text-regular;
  position: relative;
  transition: all $transition-base;
  min-width: 33.33%;
}

.top-tab.active {
  color: $primary;
  font-weight: $font-weight-medium;
}

.top-tab.active::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 40rpx;
  height: 4rpx;
  background-color: $primary;
  border-radius: 2rpx;
}

.card {
  background: $bg-white;
  transition: all $transition-base;
}

.divider {
  height: $border-width;
  background-color: $border-light;
  margin: $spacing-16 0;
}

.icon-arrow {
  transition: transform $transition-base;
}

.card:active .icon-arrow {
  transform: translateX(8rpx);
}
</style>
