<template>
  <view class="page">
    <!-- 学期选择 -->
    <view class="semester-bar">
      <picker
        mode="selector"
        :range="semesterOptions"
        :value="semesterIndex"
        @change="onSemesterChange"
      >
        <view class="semester-select">
          <text class="semester-text">{{ currentSemester || "选择学期" }}</text>
          <image class="arrow" src="/static/icons/arrow-down.png" />
        </view>
      </picker>
    </view>

    <!-- 周数标题 -->
    <view class="week-bar">
      <view class="week-title">
        <text class="title">第{{ currentWeek }}周</text>
      </view>
      <view class="week-nav">
        <image
          class="icon"
          src="/static/icons/arrow-left.png"
          @click="prevWeek"
        />
        <image
          class="icon"
          src="/static/icons/arrow-right.png"
          @click="nextWeek"
        />
      </view>
    </view>

    <!-- 日期栏 -->
    <view class="day-bar">
      <view
        class="day-item"
        :class="{ active: item.active }"
        v-for="item in dayList"
        :key="item.day"
        @click="changeDay(item.day)"
      >
        <text class="week">{{ item.week }}</text>
        <text class="date">{{ item.date }}</text>
        <view class="dot" v-if="item.active"></view>
      </view>
    </view>

    <!-- 课程列表 -->
    <view class="course-list">
      <template v-if="timetableList.length > 0">
        <template v-for="item in timetableList" :key="item.id">
          <!-- 课程项 -->
          <view class="course-item">
            <view
              class="time-col"
              :style="{ borderLeft: `6rpx solid ${item.color || '#0066cc'}` }"
            >
              <text class="section">{{ item.section }}</text>
              <text class="time">{{ item.startTime }}</text>
            </view>
            <view class="info-col">
              <text class="course-name">{{ item.courseName }}</text>
              <view class="course-detail">
                <view class="detail-item">
                  <text>{{ item.teacherName }}</text>
                </view>
                <view class="detail-item">
                  <text>{{ item.classroom }}</text>
                </view>
              </view>
            </view>
          </view>

          <!-- 在 3-4 节后面 插入午休 -->
          <view v-if="item.section === '3-4' && showRest" class="rest-box">
            <image
              class="rest-icon"
              src="/static/icons/functionIcon/休息图标.png"
              mode="aspectFit"
            />
            <view class="rest-text">午间休息</view>
            <view class="rest-time">12:00-14:00</view>
          </view>
        </template>
      </template>
      <empty v-else content="今日没有课程安排" />
    </view>

    <!-- 底部按钮 -->
    <view class="btn-group">
      <button class="btn btn-light" @click="refresh">一键刷新</button>
      <button class="btn" @click="importCourse">导入课表</button>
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

<style scoped>
.page {
  background: #f8f9fa;
  min-height: 100vh;
}

.semester-bar {
  background: #fff;
  padding: 20rpx 30rpx;
  border-bottom: 1rpx solid #eee;
}
.semester-select {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.semester-text {
  font-size: 30rpx;
  color: #333;
}

.week-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx 30rpx;
  background: #fff;
}
.week-title {
  display: flex;
  align-items: center;
}
.title {
  font-size: 32rpx;
  font-weight: bold;
}
.arrow {
  width: 24rpx;
  height: 24rpx;
  margin-left: 10rpx;
}
.week-nav {
  display: flex;
}
.icon {
  width: 32rpx;
  height: 32rpx;
  margin-left: 20rpx;
}

.day-bar {
  display: flex;
  justify-content: space-around;
  background: #fff;
  padding: 10rpx 0;
}
.day-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10rpx 20rpx;
  border-radius: 10rpx;
}
.day-item.active {
  background: #0066cc;
  color: #fff;
}
.week {
  font-size: 24rpx;
}
.date {
  font-size: 28rpx;
  font-weight: bold;
}
.dot {
  width: 6rpx;
  height: 6rpx;
  background: #fff;
  border-radius: 50%;
  margin-top: 5rpx;
}

.course-list {
  margin: 20rpx;
}
.course-item {
  display: flex;
  background: #fff;
  border-radius: 12rpx;
  margin-bottom: 20rpx;
  overflow: hidden;
}
.time-col {
  padding: 20rpx;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
}
.section {
  font-size: 26rpx;
  font-weight: bold;
}
.time {
  font-size: 22rpx;
  color: #666;
  margin-top: 5rpx;
}
.info-col {
  flex: 1;
  padding: 20rpx;
}
.course-name {
  font-size: 28rpx;
  font-weight: bold;
}
.course-detail {
  display: flex;
  margin-top: 10rpx;
}
.detail-item {
  display: flex;
  align-items: center;
  margin-right: 30rpx;
}
.detail-icon {
  width: 20rpx;
  height: 20rpx;
  margin-right: 5rpx;
}
.course-detail text {
  font-size: 24rpx;
  color: #666;
}

.rest-box {
  background: #fff;
  border-radius: 12rpx;
  border: 1rpx dashed #ccc;
  height: 200rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #999;
  margin-bottom: 20rpx;
}
.rest-icon {
  width: 32rpx;
  height: 32rpx;
}
.rest-text {
  font-size: 26rpx;
  margin-top: 10rpx;
}
.rest-time {
  font-size: 28rpx;
  color: #000;
  margin-top: 5rpx;
}

.btn-group {
  display: flex;
  justify-content: space-between;
  padding: 0 30rpx;
  margin-top: 30rpx;
  padding-bottom: 30rpx;
}
.btn {
  width: 48%;
  height: 80rpx;
  border-radius: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0066cc;
  color: #fff;
}
.btn-light {
  background: #fff;
  color: #0066cc;
  border: 1rpx solid #0066cc;
}
.btn-icon {
  width: 24rpx;
  height: 24rpx;
  margin-right: 8rpx;
}
</style>
