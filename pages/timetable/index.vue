<template>
  <view class="timetable-page">
    <!-- 学期选择 -->
    <view class="timetable-page__semester-bar">
      <picker
        mode="selector"
        :range="semesterOptions"
        :value="semesterIndex"
        @change="onSemesterChange"
      >
        <view class="timetable-page__semester-picker">
          <text class="timetable-page__semester-text">{{ currentSemester || "选择学期" }}</text>
          <image class="timetable-page__arrow-icon" src="/static/icons/arrow-down.png" />
        </view>
      </picker>
    </view>

    <!-- 周数标题 -->
    <view class="timetable-page__week-bar">
      <view class="timetable-page__week-info">
        <text class="timetable-page__week-text">第{{ currentWeek }}周</text>
      </view>
      <view class="timetable-page__week-nav">
        <image
          class="timetable-page__nav-icon"
          src="/static/icons/arrow-left.png"
          @click="prevWeek"
          mode="aspectFit"
        />
        <image
          class="timetable-page__nav-icon"
          src="/static/icons/arrow-right.png"
          @click="nextWeek"
          mode="aspectFit"
        />
      </view>
    </view>

    <!-- 日期栏 -->
    <view class="timetable-page__date-bar">
      <view
        class="timetable-page__date-item"
        :class="item.active ? 'timetable-page__date-item--active' : ''"
        v-for="item in dayList"
        :key="item.day"
        @click="changeDay(item.day)"
      >
        <text class="timetable-page__date-week">{{ item.week }}</text>
        <text class="timetable-page__date-day">{{ item.date }}</text>
        <view v-if="item.active" class="timetable-page__date-dot"></view>
      </view>
    </view>

    <!-- 课程列表 -->
    <view class="timetable-page__course-wrap">
      <template v-if="timetableList.length > 0">
        <template v-for="item in timetableList" :key="item.id">
          <!-- 课程项 -->
          <view class="timetable-page__course-card">
            <view
              class="timetable-page__course-left"
              :style="{
                borderLeft: '6rpx solid ' + (item.color || '#64b5f6'),
                background: 'rgba(100, 181, 246, 0.05)',
              }"
            >
              <text class="timetable-page__section-text">{{ item.section }}</text>
              <text class="timetable-page__time-text">{{ item.startTime }}</text>
            </view>
            <view class="timetable-page__course-right">
              <text class="timetable-page__course-name">{{ item.courseName }}</text>
              <view class="timetable-page__course-info-row">
                <text class="timetable-page__info-text">{{ item.teacherName }}</text>
                <text class="timetable-page__info-text">{{ item.classroom }}</text>
              </view>
            </view>
          </view>

          <!-- 午休 -->
          <view v-if="item.section === '3-4' && showRest" class="timetable-page__rest-card">
            <image
              class="timetable-page__rest-icon"
              src="/static/icons/functionIcon/休息图标.png"
              mode="aspectFit"
            />
            <text class="timetable-page__rest-label">午间休息</text>
            <text class="timetable-page__rest-time">12:00-14:00</text>
          </view>
        </template>
      </template>
      <empty v-else content="今日没有课程安排" />
    </view>

    <!-- 底部按钮 -->
    <view class="timetable-page__btn-wrap">
      <button class="timetable-page__btn-outline" @click="refresh">一键刷新</button>
      <button class="timetable-page__btn-primary" @click="importCourse">导入课表</button>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useTimetableStore } from "@/store/timetable";
import empty from "@/components/empty.vue";

const timetableStore = useTimetableStore();

const currentWeek = ref(1);

const dayList = ref([
  { week: "周一", date: "", day: 1, active: true },
  { week: "周二", date: "", day: 2, active: false },
  { week: "周三", date: "", day: 3, active: false },
  { week: "周四", date: "", day: 4, active: false },
  { week: "周五", date: "", day: 5, active: false },
]);

const timetableList = computed(() => {
  return timetableStore.timetableList || [];
});

const semesters = computed(() => {
  return timetableStore.semesters || [];
});

const semesterOptions = computed(() => {
  return semesters.value.map((item) => item.name);
});

const semesterIndex = ref(0);

const currentSemester = computed({
  get: () => timetableStore.currentSemester,
  set: (value) => {
    timetableStore.currentSemester = value;
    fetchTimetableData();
  },
});

const showRest = ref(false);

const checkRestTime = () => {
  const has34 = timetableList.value.some((c) => c.section === "3-4");
  const has56 = timetableList.value.some((c) => c.section === "5-6");
  showRest.value = has34 && has56;
};

const fetchWeekDates = async () => {
  try {
    await timetableStore.fetchWeekDates({
      semester: currentSemester.value || "2025-2026春",
      week: currentWeek.value,
    });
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

const fetchSemesterList = async () => {
  try {
    await timetableStore.fetchSemesterList();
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

const changeDay = (day) => {
  dayList.value = dayList.value.map((item) => ({
    ...item,
    active: item.day === day,
  }));
};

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

<style scoped lang="scss">
@import '@/styles/variables.scss';

.timetable-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding-bottom: 96rpx;

  &__semester-bar {
    background-color: $bg-white;
    box-shadow: $shadow-sm;
    border-bottom: $border-width solid $border-light;
  }

  &__semester-picker {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: $spacing-20 $spacing-24;
  }

  &__semester-text {
    font-size: $font-size-lg;
    font-weight: $font-weight-medium;
    color: $primary;
  }

  &__arrow-icon {
    width: 8rpx;
    height: 8rpx;
  }

  &__week-bar {
    background-color: $bg-white;
    border-bottom: $border-width solid $border-light;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: $spacing-20 $spacing-24;
  }

  &__week-text {
    font-size: $font-size-xl;
    font-weight: $font-weight-bold;
    color: $primary;
  }

  &__week-nav {
    display: flex;
    align-items: center;
  }

  &__nav-icon {
    width: 20rpx;
    height: 20rpx;
    margin-left: $spacing-16;
  }

  &__date-bar {
    background-color: $bg-white;
    box-shadow: $shadow-sm;
    display: flex;
    justify-content: space-around;
    padding: $spacing-12 0;
    border-bottom: $border-width solid $border-light;
  }

  &__date-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: $spacing-12 $spacing-16;
    border-radius: 12rpx;
    min-width: 80rpx;
    margin: 0 $spacing-8;

    &--active {
      background-color: $primary;
      box-shadow: $shadow-sm;

      .timetable-page__date-week {
        color: $text-white;
      }

      .timetable-page__date-day {
        color: $text-white;
      }
    }
  }

  &__date-week {
    font-size: $font-size-xs;
    color: $text-secondary;
    margin-bottom: 4rpx;
  }

  &__date-day {
    font-size: $font-size-sm;
    font-weight: $font-weight-bold;
    color: $text-primary;
  }

  &__date-dot {
    width: 12rpx;
    height: 12rpx;
    background-color: $text-white;
    border-radius: 50%;
    margin-top: 5rpx;
  }

  &__course-wrap {
    padding: $spacing-16 $spacing-24;
  }

  &__course-card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    display: flex;
    margin-bottom: $spacing-16;
    box-shadow: $shadow-sm;
    border: $border-width solid $border-light;
    overflow: hidden;
    transition: background-color $transition-base;

    &:active {
      background-color: $bg-light;
    }
  }

  &__course-left {
    min-width: 120rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: $spacing-20 0;
  }

  &__section-text {
    font-size: $font-size-sm;
    font-weight: $font-weight-bold;
    color: $primary;
    display: block;
  }

  &__time-text {
    font-size: $font-size-xs;
    color: $text-tertiary;
    display: block;
    margin-top: 4rpx;
  }

  &__course-right {
    flex: 1;
    padding: $spacing-20;
  }

  &__course-name {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $primary;
    display: block;
    margin-bottom: $spacing-12;
  }

  &__course-info-row {
    display: flex;
    flex-wrap: wrap;
  }

  &__info-text {
    font-size: $font-size-xs;
    color: $text-secondary;
    margin-right: $spacing-24;
    margin-bottom: $spacing-8;
  }

  &__rest-card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    border: $border-width dashed $border-light;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 200rpx;
    margin-bottom: $spacing-16;
  }

  &__rest-icon {
    width: 24rpx;
    height: 24rpx;
  }

  &__rest-label {
    font-size: $font-size-sm;
    color: $text-secondary;
    margin-top: 10rpx;
  }

  &__rest-time {
    font-size: $font-size-sm;
    color: $primary;
    font-weight: $font-weight-medium;
    margin-top: 4rpx;
  }

  &__btn-wrap {
    display: flex;
    padding: 0 $spacing-24 $spacing-32;
  }

  &__btn-wrap button {
    flex: 1;
    padding: $spacing-24 0;
    font-size: $font-size-lg;
    font-weight: $font-weight-medium;
    border-radius: $border-radius-lg;
    margin: 0;
    line-height: 1;
  }

  &__btn-outline {
    background-color: $bg-white;
    color: $primary;
    border: $border-width solid $primary;
    margin-right: $spacing-16;
    box-shadow: $shadow-sm;
  }

  &__btn-primary {
    background-color: $primary;
    color: $text-white;
    box-shadow: $shadow-sm;
  }
}

button::after {
  border: none;
}
</style>
