<template>
  <view class="page-container timetable-page">
    <view class="page-header">
      <AppHeader title="我的课表" show-back>
        <template #right>
          <text class="timetable-page__action" @tap="goImport">▣</text>
        </template>
      </AppHeader>
    </view>

    <view class="page-body timetable-page__body">
      <view class="timetable-page__week flex-between">
        <button class="timetable-page__round" @tap="prevDay">‹</button>
        <view class="timetable-page__week-center flex-col-center">
          <text class="timetable-page__week-title">星期 {{ activeDayText }}</text>
          <text v-if="timetableStore.semester" class="timetable-page__semester">{{ timetableStore.semester }}</text>
        </view>
        <button class="timetable-page__round" @tap="nextDay">›</button>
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
          <text class="timetable-page__day-cn">{{ day.cn }}</text>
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
        <view v-for="course in timetableStore.dayCourses" :key="course.id" class="timetable-page__row flex-start">
          <view class="timetable-page__time">
            <text class="timetable-page__section">{{ course.section }}</text>
            <text class="timetable-page__hint">第{{ course.sectionStart || "-" }}节</text>
          </view>
          <view class="timetable-page__course">
            <text class="timetable-page__course-title ellipsis">{{ course.courseName }}</text>
            <view class="timetable-page__course-meta flex-start">
              <text v-if="course.teacherName">任课 {{ course.teacherName }}</text>
              <text>{{ course.location }}</text>
            </view>
          </view>
        </view>
      </view>

      <view class="timetable-page__buttons flex-between">
        <button class="timetable-page__light-btn" @tap="loadTimetable">一键刷新</button>
        <button class="timetable-page__main-btn" @tap="goImport">导入课表</button>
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
const days = [
  { value: 1, en: "MON", cn: "一" },
  { value: 2, en: "TUE", cn: "二" },
  { value: 3, en: "WED", cn: "三" },
  { value: 4, en: "THU", cn: "四" },
  { value: 5, en: "FRI", cn: "五" },
  { value: 6, en: "SAT", cn: "六" },
  { value: 7, en: "SUN", cn: "日" },
];

const activeDayText = computed(() => days.find((item) => item.value === timetableStore.activeWeekday)?.cn || "");

async function loadTimetable() {
  try {
    await timetableStore.fetchList();
    if (!timetableStore.semester && timetableStore.semesters.length) {
      timetableStore.semester = timetableStore.semesters[0];
    }
  } catch (error) {}
}

function prevDay() {
  timetableStore.activeWeekday = timetableStore.activeWeekday === 1 ? 7 : timetableStore.activeWeekday - 1;
}

function nextDay() {
  timetableStore.activeWeekday = timetableStore.activeWeekday === 7 ? 1 : timetableStore.activeWeekday + 1;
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
  background: $surface;

  &__body {
    padding: 0 $spacing-32;
  }

  &__action {
    color: $primary;
    font-size: $font-size-xl-rpx;
  }

  &__week {
    margin-top: $spacing-24;
  }

  &__round {
    width: 80rpx;
    height: 80rpx;
    border-radius: $radius-full;
    background: $surface_container;
    color: $primary;
    font-size: $font-size-2xl-rpx;
  }

  &__week-title {
    color: $text-primary;
    font-size: $font-size-2xl-rpx;
    font-weight: $font-weight-medium;
  }

  &__semester {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__days {
    height: 136rpx;
    margin-top: $spacing-32;
    padding: $spacing-12 $spacing-16;
    border-radius: $radius-2xl;
    background: $surface_container_low;
  }

  &__day {
    width: 82rpx;
    height: 112rpx;
    border-radius: $radius-xl;
  }

  &__day--active {
    background: $primary;
    box-shadow: $shadow-md;
  }

  &__day--active text {
    color: $on_primary;
  }

  &__day-en {
    color: $text-secondary;
    font-size: 20rpx;
  }

  &__day-cn {
    margin-top: $spacing-8;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__timeline {
    margin-top: $spacing-40;
  }

  &__row {
    margin-bottom: $spacing-32;
  }

  &__time {
    width: 116rpx;
  }

  &__section {
    display: block;
    color: $primary;
    font-size: $font-size-sm-rpx;
  }

  &__hint {
    display: block;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__course {
    flex: 1;
    min-width: 0;
    padding: $spacing-32;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__course-title {
    display: block;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    font-weight: $font-weight-medium;
  }

  &__course-meta {
    margin-top: $spacing-20;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__course-meta text {
    margin-right: $spacing-24;
  }

  &__buttons {
    margin-top: $spacing-56;
  }

  &__light-btn,
  &__main-btn {
    width: 48%;
    height: 96rpx;
    border-radius: $radius-xl;
    font-size: $font-size-sm-rpx;
  }

  &__light-btn {
    background: $surface_container_lowest;
    color: $primary;
    box-shadow: $shadow-sm;
  }

  &__main-btn {
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    box-shadow: $shadow-md;
  }
}
</style>
