<template>
  <view class="page-container edu-page">
    <view class="page-header">
      <AppHeader title="教务中心">
        <template #right>
          <view class="edu-page__search" @tap="go('/pages/search/index')">
            <image
              src="/static/icons/search.png"
              class="edu-page__icon"
              mode="aspectFit"
            />
          </view>
        </template>
      </AppHeader>
    </view>

    <view class="page-body edu-page__body">
      <view class="edu-page__tabs flex-around flex-1">
        <text class="edu-page__tab edu-page__tab--active">课表</text>
        <text class="edu-page__tab" @tap="go('/pages/score/quick')">成绩</text>
        <text class="edu-page__tab" @tap="go('/pages/exam/index')">考试</text>
        <text class="edu-page__tab" @tap="go('/pages/home/updates')">公告</text>
      </view>

      <template v-if="timetableStore.isLoading">
        <view class="edu-page__next-card-skeleton">
          <view class="skeleton__banner-image"></view>
          <view class="skeleton__banner-content">
            <view class="skeleton__banner-kicker"></view>
            <view class="skeleton__banner-title"></view>
            <view class="skeleton__banner-title" style="width: 60%"></view>
          </view>
        </view>
      </template>

      <StateBlock
        v-else-if="timetableStore.error"
        :error="timetableStore.error"
        @retry="loadTimetable"
      />
      <view
        v-else
        class="edu-page__next-card"
        @tap="go('/pages/timetable/index')"
      >
        <view class="edu-page__book-mark"></view>
        <view class="edu-page__next-kicker">第 {{ timetableStore.activeWeek }} 周 · {{ todayLabel }}</view>
        <view class="edu-page__next-head flex-between">
          <text class="edu-page__next-label">下一节课</text>
          <text v-if="nextCourse" class="edu-page__countdown">{{ nextCourseCountdown }}</text>
        </view>
        <text class="edu-page__next-title ellipsis">{{
          nextCourseName
        }}</text>
        <view v-if="nextCourse" class="edu-page__next-place flex-start">
          <image
            class="icon-card"
            src="/static/icons/education_address.png"
            mode="aspectFit"
          />
          <text>{{ nextCourseLocation }}</text>
        </view>
        <view v-if="nextCourse" class="edu-page__next-time flex-between">
          <view class="flex-start">
            <image
              class="icon-card"
              src="/static/icons/education-time.png"
              mode="aspectFit"
            />
            <text>{{ courseTimeText }}</text>
          </view>
          <image
            class="edu-page__right-icon"
            src="/static/icons/education-right.png"
            mode="aspectFit"
          />
        </view>
      </view>

      <text class="edu-page__section">教务工具</text>

      <template v-if="timetableStore.isLoading">
        <view class="edu-page__tools-skeleton flex-between">
          <view
            v-for="i in 4"
            :key="i"
            class="edu-page__tool-skeleton flex-col-center"
          >
            <view
              class="skeleton__menu-icon"
              style="width: 78rpx; height: 78rpx"
            ></view>
            <view class="skeleton__menu-text" style="width: 60rpx"></view>
          </view>
        </view>
      </template>

      <view v-else class="edu-page__tools flex-between">
        <view
          v-for="item in tools"
          :key="item.text"
          class="edu-page__tool flex-col-center"
          @tap="go(item.path)"
        >
          <IconBox class="edu-page__tool-icon" :src="item.icon" />
          <text>{{ item.text }}</text>
        </view>
      </view>

      <text class="edu-page__section">常用功能</text>

      <template v-if="timetableStore.isLoading">
        <view v-for="i in 2" :key="i" class="edu-page__feature-skeleton">
          <view
            class="skeleton__menu-icon"
            style="width: 92rpx; height: 92rpx"
          ></view>
          <view class="edu-page__feature-content-skeleton">
            <view class="skeleton__title" style="width: 50%"></view>
            <view class="skeleton__desc" style="width: 70%"></view>
          </view>
          <view
            class="skeleton__rect"
            style="width: 28rpx; height: 28rpx; border-radius: 50%"
          ></view>
        </view>
      </template>

      <view v-else v-for="item in features" :key="item.text">
        <view class="edu-page__feature" @tap="go(item.path)">
          <IconBox
            class="edu-page__feature-icon"
            :class="item.iconClass"
            :src="item.icon"
          />
          <view class="edu-page__feature-content">
            <text class="edu-page__feature-title">{{ item.text }}</text>
            <text class="edu-page__feature-desc">{{ item.desc }}</text>
          </view>
          <image
            class="edu-page__arrow"
            src="/static/icons/education-right.png"
            mode="aspectFit"
          />
        </view>
      </view>
      <text class="edu-page__tip"
        >数据来源于教务管理系统，如有出入请以官方发布的信息为准。</text
      >
    </view>
    <TabShell active="/pages/education/index" />
  </view>
</template>

<script setup>
import { computed, onMounted } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import IconBox from "@/components/IconBox.vue";
import TabShell from "@/components/TabShell.vue";
import { useTimetableStore } from "@/store/timetable";
import { useUserStore } from "@/store/user";

const timetableStore = useTimetableStore();
const userStore = useUserStore();
const sectionTimes = {
  1: ["08:00", "09:40"],
  3: ["10:10", "11:50"],
  5: ["14:00", "15:40"],
  7: ["16:10", "17:50"],
  9: ["19:00", "20:40"],
};
const nextCourse = computed(() => {
  const now = new Date();
  const minutes = now.getHours() * 60 + now.getMinutes();
  return timetableStore.dayCourses.find((course) => {
    const end = sectionTimes[course.sectionStart]?.[1];
    if (!end) return true;
    const [hour, minute] = end.split(":").map(Number);
    return hour * 60 + minute >= minutes;
  }) || null;
});
const nextCourseName = computed(() => nextCourse.value?.courseName || "今日暂无后续课程");
const nextCourseLocation = computed(() => nextCourse.value?.location || "地点待定");
const todayLabel = computed(() => ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][new Date().getDay()]);
const nextCourseCountdown = computed(() => {
  if (!nextCourse.value) return "";
  const start = sectionTimes[nextCourse.value.sectionStart]?.[0];
  if (!start) return "时间待定";
  const [hour, minute] = start.split(":").map(Number);
  const now = new Date();
  const difference = hour * 60 + minute - (now.getHours() * 60 + now.getMinutes());
  if (difference <= 0) return "正在上课";
  if (difference < 60) return `${difference} 分钟后`;
  return `${Math.floor(difference / 60)} 小时 ${difference % 60} 分后`;
});
const courseTimeText = computed(() => {
  const section = String(nextCourse.value?.section || "");
  const first = Number(section.match(/\d+/)?.[0]);
  const range = sectionTimes[first];
  return range ? `${range[0]} - ${range[1]}` : "时间待定";
});

const tools = [
  {
    text: "课表查询",
    path: "/pages/timetable/index",
    icon: "/static/icons/home_timetable.png",
  },
  {
    text: "成绩查询",
    path: "/pages/score/index",
    icon: "/static/icons/course_score.png",
  },
  {
    text: "考试安排",
    path: "/pages/exam/index",
    icon: "/static/icons/exam_address.png",
  },
  {
    text: "教务公告",
    path: "/pages/home/updates",
    icon: "/static/icons/academic_announcement.png",
  },
];
const features = computed(() => {
  const base = [
    {
      text: "成绩一键查",
      path: "/pages/score/quick",
      icon: "/static/icons/quick_score_check.png",
      iconClass: "edu-page__feature-icon--score",
      desc: "快速获取本学期最新成绩明细",
    },
    {
      text: "选课助手",
      path: "/pages/course/assistant",
      icon: "/static/icons/eduction-choice.png",
      iconClass: "edu-page__feature-icon--choice",
      desc: "基于课程数据的选课推荐",
    },
  ];
  if (Number(userStore.detail?.role) === 2) {
    base.unshift({
      text: "老师工作台",
      path: "/pages/teacher/index",
      icon: "/static/icons/class_manage.png",
      iconClass: "edu-page__feature-icon--teacher",
      desc: "管理负责班级、通知，查看成绩考试与评教",
    });
  }
  return base;
});

function go(path) {
  uni.navigateTo({ url: path });
}

async function loadTimetable() {
  try { await timetableStore.fetchList(); } catch { /* Store 提供错误态 */ }
}

onMounted(async () => {
  try {
    await Promise.all([timetableStore.fetchList(), userStore.fetchProfile()]);
  } catch (error) {}
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.edu-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: 20rpx 32rpx 48rpx;
  }

  &__search {
    color: $text-primary;
    font-size: $font-size-2xl-rpx;
  }
  &__icon {
    width: 40rpx;
    height: 40rpx;
  }

  &__tabs {
    height: auto;
    margin-bottom: $spacing-24;
    padding: 6rpx;
    border: 1rpx solid $border-light;
    border-radius: $radius-pill;
    background: $bg-card;
    box-shadow: $shadow-sm;
    color: $text-secondary;
    font-size: 24rpx;
  }

  &__tab {
    position: relative;
    flex: 1;
    height: auto;
    padding: 18rpx 0;
    line-height: 1.4;
    text-align: center;
    border-radius: $radius-pill;
    transition: color $duration-fast $ease-out, background $duration-fast $ease-out;
  }

  &__tab--active {
    background: $primary-tint;
    color: $primary;
    font-weight: $font-weight-bold;
  }

  &__tab--active::after {
    display: none;
  }

  &__next-card {
    position: relative;
    overflow: hidden;
    min-height: 260rpx;
    padding: $spacing-36;
    border-radius: 36rpx;
    background: $gradient-hero;
    color: $on_primary;
    box-shadow: 0 20rpx 48rpx rgba(47, 107, 255, 0.22);
  }

  &__book-mark {
    position: absolute;
    top: 18rpx;
    right: -8rpx;
    width: 150rpx;
    height: 130rpx;
    opacity: 0.14;
    border: 16rpx solid #ffffff;
    border-radius: 12rpx 34rpx 34rpx 12rpx;
  }

  &__next-kicker {
    opacity: 0.68;
    font-size: 22rpx;
    letter-spacing: 4rpx;
  }

  &__next-head {
    margin-top: 12rpx;
  }

  &__next-label {
    display: block;
    font-size: 26rpx;
    line-height: 1.4;
  }

  &__countdown {
    flex-shrink: 0;
    padding: 10rpx 22rpx;
    border-radius: 24rpx;
    background: rgba(255, 255, 255, 0.2);
    color: #dcecff;
    font-size: 20rpx;
    letter-spacing: 1rpx;
  }

  &__next-title {
    display: block;
    margin-top: 12rpx;
    font-size: 40rpx;
    font-weight: 600;
    line-height: 1.1;
  }

  &__next-place {
    margin-top: 16rpx;
    font-size: 24rpx;
    opacity: 0.86;
  }

  &__next-place image,
  &__next-time image {
    display: block;
    flex-shrink: 0;
    margin-right: 10rpx;
    filter: brightness(0) invert(1);
  }

  &__next-time {
    margin-top: 20rpx;
    padding-top: 20rpx;
    border-top: 1rpx solid rgba(255, 255, 255, 0.22);
    font-size: 34rpx;
  }

  &__right-icon {
    flex-shrink: 0;
    width: 32rpx;
    height: 32rpx;
    filter: brightness(0) invert(1);
  }

  &__section {
    display: block;
    margin: $spacing-40 0 $spacing-20;
    padding-left: $spacing-8;
    color: $text-primary;
    font-size: 34rpx;
    font-weight: 600;
  }

  &__tools {
    gap: 0;
    padding: $spacing-20 $spacing-12;
    border: 1rpx solid $border-light;
    border-radius: 36rpx;
    background: $bg-card;
    box-shadow: $shadow-sm;
  }

  &__tool {
    width: 25%;
    min-height: 152rpx;
    border-radius: $radius-xl;
    color: $text-secondary;
    font-size: 22rpx;
  }

  &__tool:active {
    background: $surface_container_low;
  }

  &__tool-icon {
    width: 80rpx;
    height: 80rpx;
    margin-bottom: $spacing-12;
    border-radius: 24rpx;
    background: $primary-tint;
  }

  &__tool-icon :deep(.icon-box__image) {
    width: 48rpx;
    height: 48rpx;
  }

  &__feature-icon {
    flex-shrink: 0;
    width: 92rpx;
    height: 92rpx;
    margin-right: 30rpx;
    border-radius: 26rpx;
    background: $primary-tint;
  }

  &__feature-icon :deep(.icon-box__image) {
    width: 48rpx;
    height: 48rpx;
  }

  &__feature {
    display: flex;
    align-items: center;
    min-height: 120rpx;
    margin-bottom: $spacing-20;
    padding: $spacing-28 $spacing-32;
    border: 1rpx solid $border-light;
    border-radius: 32rpx;
    background: $bg-card;
    box-shadow: $shadow-sm;
  }

  &__feature:active {
    background: $surface_container_low;
  }

  &__feature-icon--choice {
    background: $primary-tint;
  }

  &__feature-icon--teacher {
    background: #f3f0ff;
  }

  &__feature-content {
    flex: 1;
    min-width: 0;
  }

  &__feature-title {
    display: block;
    color: $text-primary;
    font-size: $font-size-base-rpx;
    font-weight: 600;
  }

  &__feature-desc {
    display: block;
    margin-top: 8rpx;
    color: $text-secondary;
    font-size: 22rpx;
  }

  &__arrow {
    display: block;
    flex-shrink: 0;
    width: 28rpx;
    height: 28rpx;
  }

  &__tip {
    display: block;
    color: $text-placeholder;
    text-align: center;
  }

  &__tip {
    margin-top: 18rpx;
    font-size: 22rpx;
    line-height: 1.6;
  }

  &__next-card-skeleton {
    position: relative;
    overflow: hidden;
    min-height: 248rpx;
    padding: 32rpx;
    border-radius: $radius-xl;
    background: $surface_container_high;
  }

  &__tools-skeleton {
    gap: 22rpx;
  }

  &__tool-skeleton {
    width: 23%;
    min-height: 136rpx;
  }

  &__feature-skeleton {
    display: flex;
    align-items: center;
    min-height: 116rpx;
    margin-bottom: 16rpx;
    padding: 28rpx 34rpx;
    border-radius: 38rpx;
    background: #ffffff;
  }

  &__feature-content-skeleton {
    flex: 1;
    min-width: 0;
    margin-left: 30rpx;
  }
}
</style>
