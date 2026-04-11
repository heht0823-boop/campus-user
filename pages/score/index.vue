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
      <text class="tag" style="margin-left: 20rpx">已公示</text>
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
            <text class="text-title" style="font-size: 48rpx; color: #3b82f6">{{
              item.score
            }}</text>
            <view class="text-desc" style="font-size: 24rpx">SCORE</view>
          </view>
        </view>

        <view class="divider"></view>

        <view class="flex-between" style="margin-top: 20rpx">
          <view class="text-desc">绩点: {{ item.gpa }}</view>
          <image
            class="icon-arrow"
            src="/static/icons/arrow-right.png"
            mode="aspectFit"
          ></image>
        </view>
      </view>
    </view>

    <!-- 空数据 -->
    <empty v-else content="暂无成绩" />

    <!-- 底部统计卡片 -->
    <view
      class="card mt-30"
      style="display: flex; align-items: center; justify-content: space-between"
    >
      <view class="flex-center">
        <image
          src="/static/icons/star.png"
          style="width: 80rpx; height: 80rpx; margin-right: 20rpx"
          mode="aspectFit"
        ></image>
        <view>
          <view class="text-desc">TOTAL GPA</view>
          <view class="text-title" style="font-size: 48rpx; color: #3b82f6">{{
            totalGpa
          }}</view>
        </view>
      </view>
      <view class="text-right">
        <view class="text-desc">CREDITS</view>
        <view class="text-title" style="font-size: 36rpx"
          >{{ totalCredits }} / {{ requiredCredits }}</view
        >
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
    const res = await scoreStore.fetchScoreList({ semester });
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

<style lang="scss">
@import "@/styles/common.scss";
@import "@/styles/variables.scss";

.text-right {
  text-align: right;
}
</style>
