<template>
  <view class="page-container bg-page">
    <!-- 学期选择 -->
    <view class="semester-bar bg-white shadow-sm">
      <picker
        mode="selector"
        :range="semesterOptions"
        :value="semesterIndex"
        @change="onSemesterChange"
      >
        <view class="semester-select flex-between items-center px-24 py-20">
          <text class="semester-text text-lg font-medium text-primary">{{
            currentSemester || "选择学期"
          }}</text>
          <image class="arrow w-8 h-8" src="/static/icons/arrow-down.png" />
        </view>
      </picker>
    </view>

    <!-- 周数标题 -->
    <view class="week-bar bg-white border-bottom">
      <view class="flex-between items-center px-24 py-20">
        <view class="week-title">
          <text class="title text-xl font-bold text-primary"
            >第{{ currentWeek }}周</text
          >
        </view>
        <view class="week-nav flex">
          <image
            class="icon w-10 h-10 mr-16 hover-scale"
            src="/static/icons/arrow-left.png"
            @click="prevWeek"
            mode="aspectFit"
          />
          <image
            class="icon w-10 h-10 hover-scale"
            src="/static/icons/arrow-right.png"
            @click="nextWeek"
            mode="aspectFit"
          />
        </view>
      </view>
    </view>

    <!-- 日期栏 -->
    <view class="day-bar bg-white shadow-sm">
      <view
        class="day-item flex-col-center"
        :class="{ active: item.active }"
        v-for="item in dayList"
        :key="item.day"
        @click="changeDay(item.day)"
      >
        <text class="week text-sm mb-4">{{ item.week }}</text>
        <text class="date text-base font-bold">{{ item.date }}</text>
        <view class="dot" v-if="item.active"></view>
      </view>
    </view>

    <!-- 课程列表 -->
    <view class="course-list px-24 py-16">
      <template v-if="timetableList.length > 0">
        <template v-for="item in timetableList" :key="item.id">
          <!-- 课程项 -->
          <view
            class="course-item rounded-xl shadow-sm hover-shadow mb-16 border border-light"
          >
            <view
              class="time-col"
              :style="{ borderLeft: `6rpx solid ${item.color || '#64b5f6'}` }"
            >
              <text class="section text-base font-bold text-primary">{{
                item.section
              }}</text>
              <text class="time text-xs text-secondary mt-4">{{
                item.startTime
              }}</text>
            </view>
            <view class="info-col">
              <text class="course-name text-lg font-bold text-primary mb-12">{{
                item.courseName
              }}</text>
              <view class="course-detail flex flex-wrap">
                <view class="detail-item mr-24 mb-8">
                  <text class="text-sm text-regular">{{
                    item.teacherName
                  }}</text>
                </view>
                <view class="detail-item mr-24 mb-8">
                  <text class="text-sm text-regular">{{ item.classroom }}</text>
                </view>
              </view>
            </view>
          </view>

          <!-- 在 3-4 节后面 插入午休 -->
          <view
            v-if="item.section === '3-4' && showRest"
            class="rest-box rounded-xl border border-dashed border-light mb-16"
          >
            <image
              class="rest-icon w-12 h-12"
              src="/static/icons/functionIcon/休息图标.png"
              mode="aspectFit"
            />
            <view class="rest-text text-base text-regular mt-10">午间休息</view>
            <view class="rest-time text-base text-primary mt-4 font-medium"
              >12:00-14:00</view
            >
          </view>
        </template>
      </template>
      <empty v-else content="今日没有课程安排" />
    </view>

    <!-- 底部按钮 -->
    <view class="btn-group px-24 pb-32">
      <button
        class="btn btn-light flex-1 mr-16 rounded-xl py-24 text-lg font-medium hover-scale"
        @click="refresh"
      >
        一键刷新
      </button>
      <button
        class="btn flex-1 rounded-xl py-24 text-lg font-medium hover-scale"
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

.semester-bar {
  border-bottom: $border-width solid $border-light;
}

.week-bar {
  border-bottom: $border-width solid $border-light;
}

.day-bar {
  display: flex;
  justify-content: space-around;
  padding: $spacing-12 0;
  border-bottom: $border-width solid $border-light;
}

.day-item {
  padding: $spacing-12 $spacing-16;
  border-radius: $border-radius-md;
  transition: all $transition-base;
  margin: 0 $spacing-8;
  min-width: 80rpx;
}

.day-item.active {
  background: $primary;
  color: $bg-white;
  transform: translateY(-2rpx);
  box-shadow: $shadow-sm;
}

.dot {
  width: 6rpx;
  height: 6rpx;
  background: $bg-white;
  border-radius: 50%;
  margin-top: 5rpx;
}

.course-item {
  display: flex;
  background: $bg-white;
  overflow: hidden;
  transition: all $transition-base;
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

.time-col {
  padding: $spacing-20;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  background: rgba(100, 181, 246, 0.05);
  min-width: 120rpx;
}

.info-col {
  flex: 1;
  padding: $spacing-20;
}

.rest-box {
  background: $bg-white;
  height: 200rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: all $transition-base;
}

.rest-box:hover {
  border-color: $primary;
  box-shadow: $shadow-sm;
}

.btn {
  background: $primary;
  color: $text-white;
  transition: all $transition-base;
  box-shadow: $shadow-sm;
}

.btn:active {
  background: darken($primary, 5%);
  transform: scale(0.98);
  box-shadow: $shadow-sm;
}

.btn-light {
  background: $bg-white;
  color: $primary;
  border: $border-width solid $primary;
  transition: all $transition-base;
  box-shadow: $shadow-sm;
}

.btn-light:active {
  background: rgba(100, 181, 246, 0.05);
  transform: scale(0.98);
  box-shadow: $shadow-sm;
}
</style>
