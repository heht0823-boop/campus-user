<template>
  <view class="min-h-screen bg-page pb-96">
    <!-- 顶部学期切换标签 -->
    <view
      class="flex border-b border-light bg-white shadow-sm sticky top-0 z-10"
    >
      <view
        v-for="(item, index) in tabs"
        :key="index"
        class="flex-1 flex-center py-20 text-base text-regular relative transition min-w-33"
        :class="activeTab === index ? 'text-primary font-medium' : ''"
        @click="switchTab(index)"
      >
        {{ item }}
        <view
          v-if="activeTab === index"
          class="absolute bottom-0 left-half transform translate-x-negative-half w-40 h-4 bg-primary rounded-full"
        ></view>
      </view>
    </view>

    <!-- 学期标题 -->
    <view class="px-24 py-20">
      <view class="flex-center">
        <text class="text-xl font-bold text-primary"
          >本学期课程 ({{ gradeList.length }})</text
        >
        <text
          class="ml-16 px-12 py-4 rounded-full bg-success-light text-success text-sm font-medium"
          >已公示</text
        >
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="scoreStore.isLoading" class="flex-center h-60">
      <text class="text-primary">加载中...</text>
    </view>

    <!-- 课程成绩列表 -->
    <view class="px-24" v-if="!scoreStore.isLoading && gradeList.length > 0">
      <view
        class="bg-white rounded-xl shadow-sm mb-16 transition"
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

        <view class="h-border bg-border-light mx-24 my-16"></view>

        <view class="flex-between px-24 py-16">
          <view class="text-sm text-regular">绩点: {{ item.gpa }}</view>
          <image
            class="w-8 h-8 transition"
            src="/static/icons/arrow-right.png"
            mode="aspectFit"
          ></image>
        </view>
      </view>
    </view>

    <!-- 空数据 -->
    <view class="px-24" v-else-if="!scoreStore.isLoading">
      <empty content="暂无成绩" />
    </view>

    <!-- 底部统计卡片 -->
    <view
      class="px-24 pb-32"
      v-if="!scoreStore.isLoading && gradeList.length > 0"
    >
      <view class="bg-white rounded-xl shadow-sm p-24 transition">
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
    // 只有当semester有值时才传递参数
    const params = semester ? { semester } : {};
    const res = await scoreStore.fetchScoreList(params);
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
  // 获取成绩数据
  await fetchScoreData();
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

.pb-96 {
  padding-bottom: $spacing-96;
}

.border-b {
  border-bottom: $border-width solid $border-light;
}

.border-light {
  border-color: $border-light;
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

.min-w-33 {
  min-width: 33.33%;
}

.text-primary {
  color: $text-primary;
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

.left-half {
  left: 50%;
}

.transform {
  transform: translateX(-50%);
}

.translate-x-negative-half {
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
  border-radius: $border-radius-xl;
}

.px-24 {
  padding-left: $spacing-24;
  padding-right: $spacing-24;
}

.flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

.text-xl {
  font-size: $font-size-xl;
}

.font-bold {
  font-weight: $font-weight-bold;
}

.ml-16 {
  margin-left: $spacing-16;
}

.px-12 {
  padding-left: $spacing-12;
  padding-right: $spacing-12;
}

.py-4 {
  padding-top: $spacing-4;
  padding-bottom: $spacing-4;
}

.bg-success-light {
  background-color: rgba(76, 175, 80, 0.2);
}

.text-success {
  color: $text-success;
}

.text-sm {
  font-size: $font-size-sm;
}

.mb-16 {
  margin-bottom: $spacing-16;
}

.flex-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.flex-1 {
  flex: 1;
}

.text-lg {
  font-size: $font-size-lg;
}

.mt-12 {
  margin-top: $spacing-12;
}

.text-right {
  text-align: right;
}

.text-2xl {
  font-size: $font-size-2xl;
}

.text-xs {
  font-size: $font-size-xs;
}

.text-secondary {
  color: $text-secondary;
}

.h-border {
  height: $border-width;
}

.bg-border-light {
  background-color: $border-light;
}

.mx-24 {
  margin-left: $spacing-24;
  margin-right: $spacing-24;
}

.my-16 {
  margin-top: $spacing-16;
  margin-bottom: $spacing-16;
}

.py-16 {
  padding-top: $spacing-16;
  padding-bottom: $spacing-16;
}

.w-8 {
  width: 8rpx;
}

.h-8 {
  height: 8rpx;
}

.pb-32 {
  padding-bottom: $spacing-32;
}

.p-24 {
  padding: $spacing-24;
}

.w-20 {
  width: 20rpx;
}

.h-20 {
  height: 20rpx;
}

.mr-16 {
  margin-right: $spacing-16;
}

/* 交互样式 */
view:active image {
  transform: translateX(8rpx);
}
</style>
