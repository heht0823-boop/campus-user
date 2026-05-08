<template>
  <view class="page-container timetable-page">
    <view class="page-header">
      <AppHeader title="我的课表" show-back>
        <template #right>
          <image class="timetable-page__action" src="/static/icons/time_picker.png" mode="aspectFit" />
        </template>
      </AppHeader>
    </view>

    <view class="page-body timetable-page__body">
      <view class="timetable-page__week flex-between">
        <button class="timetable-page__round" @tap="prevWeek">
          <image src="/static/icons/timetable_left.png" mode="aspectFit" />
        </button>
        <view class="timetable-page__week-center flex-col-center">
          <text class="timetable-page__week-title">第 {{ activeWeek }} 周</text>
          <text class="timetable-page__semester">{{ weekRangeText }}</text>
        </view>
        <button class="timetable-page__round" @tap="nextWeek">
          <image src="/static/icons/timetable_right.png" mode="aspectFit" />
        </button>
      </view>

      <view class="timetable-page__days flex-between">
        <view
          v-for="day in days"
          :key="day.value"
          class="timetable-page__day flex-col-center"
          :class="{ 'timetable-page__day--active': timetableStore.activeWeekday === day.value }"
          @tap="timetableStore.activeWeekday = day.value"
        >
          <text class="timetable-page__day-en">{{ day.en }}</text>
          <text class="timetable-page__day-cn">{{ day.date }}</text>
        </view>
      </view>

      <StateBlock
        v-if="timetableStore.isLoading || timetableStore.error || !timetableStore.dayCourses.length"
        :loading="timetableStore.isLoading"
        :error="timetableStore.error"
        :empty="!timetableStore.isLoading && !timetableStore.dayCourses.length"
        empty-text="当天暂无课程"
        @retry="loadTimetable"
      />

      <view v-else class="timetable-page__timeline">
        <template v-for="item in timelineItems" :key="item.key">
          <view v-if="item.type === 'break'" class="timetable-page__break">
            <image src="/static/icons/course-fork.png" mode="aspectFit" />
            <text>午间休息</text>
          </view>
          <view v-else class="timetable-page__row flex-start">
            <view class="timetable-page__time">
              <text class="timetable-page__section">{{ item.course.section }}</text>
              <text class="timetable-page__hint">{{ sectionTime(item.course.sectionStart) }}</text>
            </view>
            <view class="timetable-page__course" :class="{ 'timetable-page__course--afternoon': item.course.sectionStart >= 5 }">
              <text class="timetable-page__course-title ellipsis">{{ item.course.courseName }}</text>
              <view class="timetable-page__course-meta flex-start">
                <view v-if="item.course.location" class="flex-start">
                  <image src="/static/icons/course-address.png" mode="aspectFit" />
                  <text>{{ item.course.location }}</text>
                </view>
              </view>
            </view>
          </view>
        </template>
      </view>

      <view class="timetable-page__buttons flex-between">
        <button class="timetable-page__light-btn" @tap="loadTimetable">一键刷新</button>
        <button class="timetable-page__main-btn" @tap="goImport">
          <image src="/static/icons/export_icon.png" mode="aspectFit" />
          <text>导入课表</text>
        </button>
      </view>
    </view>

    <TabShell active="/pages/home/index" />
  </view>
</template>

<script setup>
import { computed, onMounted } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useTimetableStore } from "@/store/timetable";

const timetableStore = useTimetableStore();
const weekLabels = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
const termStart = new Date("2023-09-04T00:00:00+08:00");
const activeWeek = computed(() => timetableStore.activeWeek);
const weekDates = computed(() => {
  const start = new Date(termStart);
  start.setDate(start.getDate() + (activeWeek.value - 1) * 7);
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return date;
  });
});
const days = computed(() =>
  weekDates.value.map((date, index) => ({
    value: index + 1,
    en: weekLabels[index],
    date: String(date.getDate()).padStart(2, "0"),
    isWeekend: index >= 5,
  })),
);
const weekRangeText = computed(() => {
  const start = weekDates.value[0];
  const end = weekDates.value[6];
  return `${formatMonthDay(start)} - ${formatMonthDay(end)}, ${end.getFullYear()}`;
});
const timelineItems = computed(() => {
  const courses = timetableStore.dayCourses;
  const firstAfternoonIndex = courses.findIndex((course) => course.sectionStart >= 5);
  if (firstAfternoonIndex <= 0) {
    return courses.map((course) => ({ key: `course-${course.id}`, type: "course", course }));
  }
  return courses.flatMap((course, index) => {
    const item = { key: `course-${course.id}`, type: "course", course };
    return index === firstAfternoonIndex ? [{ key: "lunch-break", type: "break" }, item] : [item];
  });
});

async function loadTimetable() {
  try {
    await timetableStore.fetchList();
    if (!timetableStore.semester && timetableStore.semesters.length) {
      timetableStore.semester = timetableStore.semesters[0];
    }
  } catch (error) {}
}

function prevWeek() {
  timetableStore.activeWeek = Math.max(1, timetableStore.activeWeek - 1);
}

function nextWeek() {
  timetableStore.activeWeek = Math.min(20, timetableStore.activeWeek + 1);
}

function formatMonthDay(date) {
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function sectionTime(sectionStart) {
  const map = {
    1: "08:00",
    3: "10:10",
    5: "14:00",
    7: "16:10",
    9: "19:00",
  };
  return map[sectionStart] || "待定";
}

function goImport() {
  uni.navigateTo({ url: "/pages/timetable/publish" });
}

onMounted(loadTimetable);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.timetable-page {
  min-height: 100vh;
  padding-bottom: 180rpx;
  background: #f4f6ff;

  &__body {
    padding: 0 44rpx $spacing-56;
  }

  &__action {
    width: 38rpx;
    height: 38rpx;
  }

  &__week {
    margin-top: 18rpx;
  }

  &__round {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 80rpx;
    height: 80rpx;
    padding: 0;
    border-radius: $radius-full;
    background: #e4edff;
  }

  &__round image {
    width: 34rpx;
    height: 34rpx;
  }

  &__week-title {
    color: #172852;
    font-size: 38rpx;
    font-weight: $font-weight-medium;
    line-height: 1.2;
  }

  &__semester {
    margin-top: 10rpx;
    color: #8290b4;
    font-size: 22rpx;
  }

  &__days {
    height: 122rpx;
    margin-top: 36rpx;
    padding: 12rpx 20rpx;
    border-radius: 44rpx;
    background: #eef3ff;
  }

  &__day {
    width: 76rpx;
    height: 98rpx;
    border-radius: 32rpx;
  }

  &__day--active {
    background: #0071bd;
    box-shadow: 0 14rpx 30rpx rgba(0, 105, 183, 0.28);
  }

  &__day--active text {
    color: $on_primary;
  }

  &__day-en {
    color: #7180a0;
    font-size: 18rpx;
  }

  &__day-cn {
    margin-top: 8rpx;
    color: #27385f;
    font-size: 26rpx;
  }

  &__timeline {
    margin-top: 50rpx;
  }

  &__row {
    align-items: center;
    margin-bottom: 32rpx;
  }

  &__time {
    width: 112rpx;
  }

  &__section {
    display: block;
    color: #0069b7;
    font-size: 24rpx;
    font-weight: $font-weight-medium;
  }

  &__hint {
    display: block;
    margin-top: 2rpx;
    color: #8b98b6;
    font-size: 20rpx;
  }

  &__course {
    flex: 1;
    min-width: 0;
    position: relative;
    min-height: 132rpx;
    padding: 34rpx 36rpx;
    border-radius: 32rpx;
    background: #ffffff;
    box-shadow: 0 18rpx 42rpx rgba(52, 76, 136, 0.06);
    overflow: hidden;
  }

  &__course::before {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: 8rpx;
    border-radius: 32rpx 0 0 32rpx;
    background: #0071bd;
    content: "";
  }

  &__course--afternoon::before {
    background: #1d8e16;
  }

  &__course-title {
    display: block;
    color: #24365f;
    font-size: 30rpx;
    font-weight: $font-weight-medium;
  }

  &__course-meta {
    margin-top: 20rpx;
    color: #667597;
    font-size: 22rpx;
  }

  &__course-meta view {
    margin-right: 26rpx;
  }

  &__course-meta image {
    width: 24rpx;
    height: 24rpx;
    margin-right: 8rpx;
  }

  &__break {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 448rpx;
    height: 42rpx;
    margin: -4rpx 0 32rpx 112rpx;
    border-radius: 24rpx;
    background: #d5facb;
    color: #218300;
    font-size: 22rpx;
  }

  &__break image {
    width: 24rpx;
    height: 24rpx;
    margin-right: 10rpx;
  }

  &__buttons {
    margin-top: 74rpx;
  }

  &__light-btn,
  &__main-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 47%;
    height: 96rpx;
    padding: 0;
    border-radius: 24rpx;
    font-size: $font-size-sm-rpx;
    line-height: 96rpx;
  }

  &__light-btn {
    background: #ffffff;
    color: #0069b7;
    box-shadow: 0 12rpx 34rpx rgba(52, 76, 136, 0.06);
  }

  &__main-btn {
    background: linear-gradient(135deg, #0071bd, #4ca1f4);
    color: $on_primary;
    box-shadow: 0 14rpx 28rpx rgba(0, 105, 183, 0.24);
  }

  &__main-btn image {
    width: 32rpx;
    height: 32rpx;
    margin-right: $spacing-12;
  }
}
</style>
