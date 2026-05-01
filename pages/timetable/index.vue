<template>
  <view class="page-container timetable-page">
    <view class="page-header">
      <AppHeader title="我的课表" show-back>
      </AppHeader>
    </view>

    <view class="page-body timetable-page__body">
      <view class="timetable-page__week flex-between">
        <button class="timetable-page__round" @tap="prevDay">
          <image src="/static/icons/timetable_left.png" mode="aspectFit" />
        </button>
        <view class="timetable-page__week-center flex-col-center">
          <text class="timetable-page__week-title">第 {{ activeWeek }} 周</text>
          <text class="timetable-page__semester">{{ weekRangeText }}</text>
        </view>
        <button class="timetable-page__round" @tap="nextDay">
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
        <view v-for="course in timetableStore.dayCourses" :key="course.id" class="timetable-page__row flex-start">
          <view class="timetable-page__time">
            <text class="timetable-page__section">{{ course.section }}</text>
            <text class="timetable-page__hint">第{{ course.sectionStart || "-" }}节</text>
          </view>
          <view class="timetable-page__course">
            <text class="timetable-page__course-title ellipsis">{{ course.courseName }}</text>
            <view class="timetable-page__course-meta flex-start">
              <text v-if="course.teacherName">♙ {{ course.teacherName }}</text>
              <text v-if="course.location">⌖ {{ course.location }}</text>
            </view>
          </view>
        </view>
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
const days = [
  { value: 1, en: "MON", cn: "一", date: "23" },
  { value: 2, en: "TUE", cn: "二", date: "24" },
  { value: 3, en: "WED", cn: "三", date: "25" },
  { value: 4, en: "THU", cn: "四", date: "26" },
  { value: 5, en: "FRI", cn: "五", date: "27" },
  { value: 6, en: "SAT", cn: "六", date: "28" },
  { value: 7, en: "SUN", cn: "日", date: "29" },
];

const activeWeek = computed(() => {
  return timetableStore.dayCourses[0]?.weekStart || timetableStore.list[0]?.weekStart || 8;
});
const weekRangeText = computed(() => timetableStore.semester || "Oct 23 - Oct 29, 2023");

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
    padding: 0 $spacing-32 $spacing-56;
  }

  &__action {
    width: 42rpx;
    height: 42rpx;
  }

  &__week {
    margin-top: $spacing-20;
  }

  &__round {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 80rpx;
    height: 80rpx;
    padding: 0;
    border-radius: $radius-full;
    background: $surface_container_low;
  }

  &__round image {
    width: 34rpx;
    height: 34rpx;
  }

  &__week-title {
    color: $text-primary;
    font-size: $font-size-3xl-rpx;
    font-weight: $font-weight-medium;
    line-height: 1.2;
  }

  &__semester {
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__days {
    height: 136rpx;
    margin-top: $spacing-40;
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
    font-size: $font-size-base-rpx;
  }

  &__timeline {
    margin-top: $spacing-56;
  }

  &__row {
    align-items: center;
    margin-bottom: $spacing-36;
  }

  &__time {
    width: 112rpx;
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
    position: relative;
    min-height: 128rpx;
    padding: $spacing-32 $spacing-36;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 12rpx 36rpx rgba(42, 78, 148, 0.08);
    overflow: hidden;
  }

  &__course::before {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: 8rpx;
    border-radius: $radius-2xl 0 0 $radius-2xl;
    background: $primary;
    content: "";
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
    margin-top: $spacing-72;
  }

  &__light-btn,
  &__main-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 48%;
    height: 96rpx;
    padding: 0;
    border-radius: $radius-xl;
    font-size: $font-size-sm-rpx;
    line-height: 96rpx;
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

  &__main-btn image {
    width: 32rpx;
    height: 32rpx;
    margin-right: $spacing-12;
  }
}
</style>
