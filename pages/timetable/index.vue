<template>
  <view class="min-h-screen bg-page pb-96">
    <!-- 学期选择 -->
    <view class="bg-white shadow-sm border-b border-light">
      <picker
        mode="selector"
        :range="semesterOptions"
        :value="semesterIndex"
        @change="onSemesterChange"
      >
        <view class="flex-between items-center px-24 py-20">
          <text class="text-lg font-medium text-primary">{{
            currentSemester || "选择学期"
          }}</text>
          <image class="w-8 h-8" src="/static/icons/arrow-down.png" />
        </view>
      </picker>
    </view>

    <!-- 周数标题 -->
    <view class="bg-white border-b border-light">
      <view class="flex-between items-center px-24 py-20">
        <view>
          <text class="text-xl font-bold text-primary"
            >第{{ currentWeek }}周</text
          >
        </view>
        <view class="flex">
          <image
            class="w-10 h-10 mr-16"
            src="/static/icons/arrow-left.png"
            @click="prevWeek"
            mode="aspectFit"
          />
          <image
            class="w-10 h-10"
            src="/static/icons/arrow-right.png"
            @click="nextWeek"
            mode="aspectFit"
          />
        </view>
      </view>
    </view>

    <!-- 日期栏 -->
    <view
      class="bg-white shadow-sm flex justify-around py-12 border-b border-light"
    >
      <view
        class="flex-col-center px-16 py-12 rounded-md transition mx-8 min-w-80"
        :class="item.active ? 'bg-primary text-white shadow-sm' : ''"
        v-for="item in dayList"
        :key="item.day"
        @click="changeDay(item.day)"
      >
        <text class="text-sm mb-4">{{ item.week }}</text>
        <text class="text-base font-bold">{{ item.date }}</text>
        <view
          v-if="item.active"
          class="w-6 h-6 bg-white rounded-full mt-5"
        ></view>
      </view>
    </view>

    <!-- 课程列表 -->
    <view class="px-24 py-16">
      <template v-if="timetableList.length > 0">
        <template v-for="item in timetableList" :key="item.id">
          <!-- 课程项 -->
          <view
            class="bg-white rounded-xl shadow-sm mb-16 border border-light flex transition"
          >
            <view
              class="py-20 flex-col justify-center items-center min-w-120"
              :style="{
                borderLeft: `6rpx solid ${item.color || primaryColor.value}`,
                background: 'rgba(100, 181, 246, 0.05)',
              }"
            >
              <text class="text-base font-bold text-primary">{{
                item.section
              }}</text>
              <text class="text-xs text-secondary mt-4">{{
                item.startTime
              }}</text>
            </view>
            <view class="flex-1 p-20">
              <text class="text-lg font-bold text-primary mb-12 block">{{
                item.courseName
              }}</text>
              <view class="flex flex-wrap">
                <view class="mr-24 mb-8">
                  <text class="text-sm text-regular">{{
                    item.teacherName
                  }}</text>
                </view>
                <view class="mr-24 mb-8">
                  <text class="text-sm text-regular">{{ item.classroom }}</text>
                </view>
              </view>
            </view>
          </view>

          <!-- 在 3-4 节后面 插入午休 -->
          <view
            v-if="item.section === '3-4' && showRest"
            class="bg-white rounded-xl border border-dashed border-light mb-16 h-200 flex-col items-center justify-center transition"
          >
            <image
              class="w-12 h-12"
              src="/static/icons/functionIcon/休息图标.png"
              mode="aspectFit"
            />
            <view class="text-base text-regular mt-10">午间休息</view>
            <view class="text-base text-primary mt-4 font-medium"
              >12:00-14:00</view
            >
          </view>
        </template>
      </template>
      <empty v-else content="今日没有课程安排" />
    </view>

    <!-- 底部按钮 -->
    <view class="px-24 pb-32 flex">
      <button
        class="flex-1 mr-16 rounded-xl py-24 text-lg font-medium bg-white text-primary border border-primary shadow-sm transition"
        @click="refresh"
      >
        一键刷新
      </button>
      <button
        class="flex-1 rounded-xl py-24 text-lg font-medium bg-primary text-white shadow-sm transition"
        @click="importCourse"
      >
        导入课表
      </button>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useTimetableStore } from "@/store/timetable";
import empty from "@/components/empty.vue";

const timetableStore = useTimetableStore();

// 默认课程颜色
const primaryColor = ref("#64b5f6");

// 当前周次
const currentWeek = ref(1);

// 星期切换
const dayList = ref([
  { week: "周一", date: "", day: 1, active: true },
  { week: "周二", date: "", day: 2, active: false },
  { week: "周三", date: "", day: 3, active: false },
  { week: "周四", date: "", day: 4, active: false },
  { week: "周五", date: "", day: 5, active: false },
]);

// 计算属性获取课程列表
const timetableList = computed(() => {
  return timetableStore.timetableList || [];
});

// 计算属性获取学期列表
const semesters = computed(() => {
  return timetableStore.semesters || [];
});

// 学期选项
const semesterOptions = computed(() => {
  return semesters.value.map((item) => item.name);
});

// 学期索引
const semesterIndex = ref(0);

// 计算属性获取当前学期
const currentSemester = computed({
  get: () => timetableStore.currentSemester,
  set: (value) => {
    timetableStore.currentSemester = value;
    fetchTimetableData();
  },
});

// 是否显示午休
const showRest = ref(false);

// 检查是否显示午休
const checkRestTime = () => {
  const has34 = timetableList.value.some((c) => c.section === "3-4");
  const has56 = timetableList.value.some((c) => c.section === "5-6");
  showRest.value = has34 && has56;
};

// 获取周日期
const fetchWeekDates = async () => {
  try {
    await timetableStore.fetchWeekDates({
      semester: currentSemester.value || "2025-2026春",
      week: currentWeek.value,
    });
    // 更新日期栏
    const dates = timetableStore.weekDates || [];
    if (dates.length > 0) {
      dayList.value = dayList.value.map((item, index) => ({
        ...item,
        date: dates[index]?.date.slice(6, 10) || "",
      }));
    }
  } catch (error) {
    console.error("获取周日期失败:", error);
  }
};

// 获取课表数据
const fetchTimetableData = async () => {
  try {
    await timetableStore.fetchWeekTimetable({
      semester: currentSemester.value || "2025-2026-1",
      week: currentWeek.value,
    });
    checkRestTime();
  } catch (error) {
    console.error("获取课表失败:", error);
  }
};

// 获取学期列表
const fetchSemesterList = async () => {
  try {
    await timetableStore.fetchSemesterList();
    // 更新学期索引
    const index = semesters.value.findIndex(
      (item) => item.id === currentSemester.value,
    );
    if (index !== -1) {
      semesterIndex.value = index;
    }
  } catch (error) {
    console.error("获取学期列表失败:", error);
  }
};

// 学期切换
const onSemesterChange = (e) => {
  const index = e.detail.value;
  semesterIndex.value = index;
  if (semesters.value[index]) {
    currentSemester.value = semesters.value[index].id;
  }
};

onMounted(async () => {
  await fetchSemesterList();
  await fetchWeekDates();
  await fetchTimetableData();
});

// 上一周 / 下一周
const prevWeek = async () => {
  if (currentWeek.value > 1) {
    currentWeek.value--;
    await fetchWeekDates();
    await fetchTimetableData();
  }
};

const nextWeek = async () => {
  currentWeek.value++;
  await fetchWeekDates();
  await fetchTimetableData();
};

// 切换星期
const changeDay = (day) => {
  dayList.value = dayList.value.map((item) => ({
    ...item,
    active: item.day === day,
  }));
  // 这里可以根据需要添加按天筛选课程的逻辑
};

// 刷新 / 导入课表
const refresh = async () => {
  await fetchTimetableData();
  uni.showToast({ title: "刷新成功", icon: "success" });
};

const importCourse = () => {
  uni.navigateTo({
    url: "/pages/timetable/publish",
  });
};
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

.px-24 {
  padding-left: $spacing-24;
  padding-right: $spacing-24;
}

.py-20 {
  padding-top: $spacing-20;
  padding-bottom: $spacing-20;
}

.text-lg {
  font-size: $font-size-lg;
}

.font-medium {
  font-weight: $font-weight-medium;
}

.text-primary {
  color: $text-primary;
}

.w-8 {
  width: 8rpx;
}

.h-8 {
  height: 8rpx;
}

.text-xl {
  font-size: $font-size-xl;
}

.font-bold {
  font-weight: $font-weight-bold;
}

.flex {
  display: flex;
}

.w-10 {
  width: 10rpx;
}

.h-10 {
  height: 10rpx;
}

.mr-16 {
  margin-right: $spacing-16;
}

.justify-around {
  justify-content: space-around;
}

.py-12 {
  padding-top: $spacing-12;
  padding-bottom: $spacing-12;
}

.px-16 {
  padding-left: $spacing-16;
  padding-right: $spacing-16;
}

.rounded-md {
  border-radius: $border-radius-md;
}

.mx-8 {
  margin-left: $spacing-8;
  margin-right: $spacing-8;
}

.min-w-80 {
  min-width: 80rpx;
}

.text-white {
  color: $text-white;
}

.shadow-sm {
  box-shadow: $shadow-sm;
}

.w-6 {
  width: 6rpx;
}

.h-6 {
  height: 6rpx;
}

.rounded-full {
  border-radius: $border-radius-xl;
}

.mt-5 {
  margin-top: 5rpx;
}

.py-16 {
  padding-top: $spacing-16;
  padding-bottom: $spacing-16;
}

.mb-16 {
  margin-bottom: $spacing-16;
}

.border {
  border: $border-width solid $border-base;
}

.flex-col {
  flex-direction: column;
}

.justify-center {
  justify-content: center;
}

.items-center {
  align-items: center;
}

.min-w-120 {
  min-width: 120rpx;
}

.text-base {
  font-size: $font-size-base;
}

.text-xs {
  font-size: $font-size-xs;
}

.text-secondary {
  color: $text-secondary;
}

.mt-4 {
  margin-top: $spacing-4;
}

.flex-1 {
  flex: 1;
}

.p-20 {
  padding: $spacing-20;
}

.block {
  display: block;
}

.mb-12 {
  margin-bottom: $spacing-12;
}

.flex-wrap {
  flex-wrap: wrap;
}

.mr-24 {
  margin-right: $spacing-24;
}

.mb-8 {
  margin-bottom: $spacing-8;
}

.text-sm {
  font-size: $font-size-sm;
}

.text-regular {
  color: $text-regular;
}

.h-200 {
  height: $spacing-160;
}

.mt-10 {
  margin-top: $spacing-8;
}

.pb-32 {
  padding-bottom: $spacing-32;
}

.border-primary {
  border-color: $primary;
}

.bg-white {
  background-color: $bg-white;
}

.bg-primary {
  background-color: $primary;
}

.text-white {
  color: $text-white;
}

/* 动画 */
.fade-in {
  animation: fadeIn 0.5s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 交互样式 */
button:active {
  transform: scale(0.98);
}

button.bg-primary:active {
  background-color: darken($primary, 5%);
}

button.bg-white:active {
  background: rgba(100, 181, 246, 0.05);
}

.border-dashed {
  border-style: dashed;
}

.border-dashed:hover {
  border-color: $primary;
  box-shadow: $shadow-sm;
}
</style>
