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

      <view
        v-else
        class="edu-page__next-card"
        @tap="go('/pages/timetable/index')"
      >
        <view class="edu-page__book-mark"></view>
        <view class="edu-page__next-kicker">WEEK 08 · TODAY</view>
        <view class="edu-page__next-head flex-between">
          <text class="edu-page__next-label">下一节课</text>
          <text class="edu-page__countdown">IN 15 MINS</text>
        </view>
        <text class="edu-page__next-title ellipsis">{{
          nextCourseName
        }}</text>
        <view class="edu-page__next-place flex-start">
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
      <text class="edu-page__disclaimer">DISCLAIMER</text>
      <text class="edu-page__tip"
        >数据来源于教务管理系统，如有出入请以官方发布的信息为准。</text
      >
    </view>
    <TabShell active="/pages/education/index" />
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import IconBox from "@/components/IconBox.vue";
import Skeleton from "@/components/Skeleton.vue";
import TabShell from "@/components/TabShell.vue";
import { useTimetableStore } from "@/store/timetable";
import { useUserStore } from "@/store/user";

const timetableStore = useTimetableStore();
const userStore = useUserStore();
const nextCourse = computed(() => timetableStore.dayCourses[0]);
const nextCourseName = computed(() => nextCourse.value?.courseName || "高等数学 (II)");
const nextCourseLocation = computed(() => nextCourse.value?.location || "主教学楼 302");
const courseTimeText = computed(() => {
  const section = String(nextCourse.value?.section || "");
  if (section.includes("1-2")) return "08:00 - 09:40";
  if (section.includes("3-4")) return "10:00 - 11:40";
  if (section.includes("5-6")) return "14:00 - 15:40";
  if (section.includes("7-8")) return "16:00 - 17:40";
  return "10:00 - 11:40";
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
  background: #f5f6ff;

  &__body {
    padding: 34rpx 52rpx 52rpx;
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
    height: 78rpx;
    margin-bottom: 46rpx;
    border-bottom: 1rpx solid #dce5f7;
    color: #a1abc4;
    font-size: 28rpx;
  }

  &__tab {
    position: relative;
    height: 78rpx;
    line-height: 58rpx;
  }

  &__tab--active {
    color: #0069b7;
    font-weight: $font-weight-bold;
  }

  &__tab--active::after {
    content: "";
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    height: 6rpx;
    border-radius: 4rpx;
    background: #0069b7;
  }

  &__next-card {
    position: relative;
    overflow: hidden;
    min-height: 420rpx;
    padding: 58rpx 52rpx 48rpx;
    border-radius: 48rpx;
    background: linear-gradient(135deg, #0069b7, #1663be);
    color: $on_primary;
    box-shadow: 0 28rpx 64rpx rgba(0, 105, 183, 0.22);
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
    font-size: 40rpx;
    line-height: 1.15;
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
    font-size: 54rpx;
    font-weight: 300;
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
    margin-top: 38rpx;
    padding-top: 38rpx;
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
    margin: 42rpx 0 28rpx;
    color: #172852;
    font-size: 34rpx;
    font-weight: $font-weight-medium;
  }

  &__tools {
    gap: 22rpx;
  }

  &__tool {
    width: 23%;
    height: 170rpx;
    border-radius: 30rpx;
    color: #53658f;
    font-size: 22rpx;
  }

  &__tool-icon {
    width: 78rpx;
    height: 78rpx;
    margin-bottom: 16rpx;
    background: transparent;
  }

  &__tool-icon :deep(.icon-box__image) {
    width: 58rpx;
    height: 58rpx;
  }

  &__feature-icon {
    flex-shrink: 0;
    width: 92rpx;
    height: 92rpx;
    margin-right: 30rpx;
    border-radius: 24rpx;
    background: #d5f7c7;
  }

  &__feature-icon :deep(.icon-box__image) {
    width: 48rpx;
    height: 48rpx;
  }

  &__feature {
    display: flex;
    align-items: center;
    min-height: 146rpx;
    margin-bottom: 34rpx;
    padding: 28rpx 34rpx;
    border-radius: 38rpx;
    background: #ffffff;
    box-shadow: 0 18rpx 54rpx rgba(52, 76, 136, 0.06);
  }

  &__feature-icon--choice {
    background: #fff0a7;
  }

  &__feature-icon--teacher {
    background: #e4edff;
  }

  &__feature-content {
    flex: 1;
    min-width: 0;
  }

  &__feature-title {
    display: block;
    color: #172852;
    font-size: 30rpx;
    font-weight: $font-weight-medium;
  }

  &__feature-desc {
    display: block;
    margin-top: 8rpx;
    color: #667597;
    font-size: 22rpx;
  }

  &__arrow {
    display: block;
    flex-shrink: 0;
    width: 28rpx;
    height: 28rpx;
  }

  &__disclaimer,
  &__tip {
    display: block;
    color: $text-placeholder;
    text-align: center;
  }

  &__disclaimer {
    margin-top: 74rpx;
    font-size: 20rpx;
    letter-spacing: 6rpx;
  }

  &__tip {
    margin-top: 18rpx;
    font-size: 22rpx;
    line-height: 1.6;
  }

  &__next-card-skeleton {
    position: relative;
    overflow: hidden;
    min-height: 420rpx;
    padding: 58rpx 52rpx 48rpx;
    border-radius: 48rpx;
    background: $surface_container_high;
  }

  &__tools-skeleton {
    gap: 22rpx;
  }

  &__tool-skeleton {
    width: 23%;
    height: 170rpx;
  }

  &__feature-skeleton {
    display: flex;
    align-items: center;
    min-height: 146rpx;
    margin-bottom: 34rpx;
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
