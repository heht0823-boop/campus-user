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
        <text class="edu-page__tab" @tap="go('/pages/class/index')">公告</text>
      </view>

      <view class="edu-page__next-card" @tap="go('/pages/timetable/index')">
        <view class="edu-page__next-kicker">WEEK 08 · TODAY</view>
        <text class="edu-page__next-label">下一节课</text>
        <text class="edu-page__next-title ellipsis">{{
          nextCourse?.courseName || "暂无课程"
        }}</text>
        <text class="edu-page__next-place">{{
          nextCourse?.location || ""
        }}</text>
        <view v-if="nextCourse" class="edu-page__next-time flex-between">
          <text>{{ nextCourse.section }}</text>
          <text>›</text>
        </view>
      </view>

      <text class="edu-page__section">教务工具</text>
      <view class="edu-page__tools flex-between">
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
      <view v-for="item in features" :key="item.text">
        <view class="edu-page__feature" @tap="go(item.path)">
          <IconBox
            class="edu-page__feature-icon"
            tone="green"
            :src="item.icon"
          />
          <view class="edu-page__feature-content">
            <text class="edu-page__feature-title">{{ item.text }}</text>
            <text class="edu-page__feature-desc">{{ item.desc }}</text>
          </view>
          <text class="edu-page__arrow">›</text>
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
import { computed, onMounted } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import IconBox from "@/components/IconBox.vue";
import TabShell from "@/components/TabShell.vue";
import { useTimetableStore } from "@/store/timetable";

const timetableStore = useTimetableStore();
const nextCourse = computed(() => timetableStore.dayCourses[0]);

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
    path: "/pages/class/index",
    icon: "/static/icons/academic_announcement.png",
  },
];
const features = [
  {
    text: "成绩一键查",
    path: "/pages/score/quick",
    icon: "/static/icons/quick_score_check.png",
    desc: "快速获取本学期最新成绩明细",
  },
  {
    text: "选课助手",
    path: "/pages/course/assistant",
    icon: "/static/icons/course_choice.png",
    desc: "基于课程数据的选课推荐",
  },
];

function go(path) {
  uni.navigateTo({ url: path });
}

onMounted(async () => {
  try {
    await timetableStore.fetchList();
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
    padding: $spacing-16 $spacing-32 $spacing-48;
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
    height: 80rpx;
    margin-bottom: $spacing-32;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }
  &__tab--active {
    color: $primary;
    font-weight: $font-weight-bold;
  }

  &__next-card {
    min-height: 352rpx;
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    box-shadow: $shadow-lg;
  }

  &__next-kicker {
    opacity: 0.68;
    font-size: $font-size-xs-rpx;
    letter-spacing: 4rpx;
  }

  &__next-label {
    display: block;
    margin-top: $spacing-16;
    font-size: $font-size-xl-rpx;
  }

  &__next-title {
    display: block;
    margin-top: $spacing-8;
    font-size: $font-size-3xl-rpx;
    font-weight: $font-weight-bold;
  }

  &__next-place {
    display: block;
    margin-top: $spacing-16;
    font-size: $font-size-sm-rpx;
    opacity: 0.86;
  }

  &__next-time {
    margin-top: $spacing-32;
    padding-top: $spacing-24;
    box-shadow: inset 0 1rpx 0 $outline_variant;
    font-size: $font-size-lg-rpx;
  }

  &__section {
    display: block;
    margin: $spacing-40 0 $spacing-24;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    font-weight: $font-weight-medium;
  }

  &__tool {
    width: 23%;
    height: 160rpx;
    border-radius: $radius-2xl;
    background: $surface_container_low;
    color: $text-primary;
    font-size: $font-size-xs-rpx;
  }

  &__tool-icon {
    width: 72rpx;
    height: 72rpx;
    margin-bottom: $spacing-12;
    background: transparent;
  }

  &__tool-icon :deep(.icon-box__image) {
    width: 64rpx;
    height: 64rpx;
  }

  &__feature-icon {
    flex-shrink: 0;
    margin-right: $spacing-24;
    background: transparent;
  }

  &__feature-icon :deep(.icon-box__image) {
    width: 72rpx;
    height: 72rpx;
  }

  &__feature {
    display: flex;
    align-items: center;
    min-height: 128rpx;
    margin-bottom: $spacing-24;
    padding: $spacing-28;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__feature-content {
    flex: 1;
    min-width: 0;
  }

  &__feature-title {
    display: block;
    color: $text-primary;
    font-size: $font-size-base-rpx;
    font-weight: $font-weight-medium;
  }

  &__feature-desc {
    display: block;
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__arrow {
    color: $primary_container;
    font-size: $font-size-2xl-rpx;
  }

  &__disclaimer,
  &__tip {
    display: block;
    color: $text-placeholder;
    text-align: center;
  }

  &__disclaimer {
    margin-top: $spacing-56;
    font-size: 20rpx;
    letter-spacing: 4rpx;
  }

  &__tip {
    margin-top: $spacing-16;
    font-size: $font-size-xs-rpx;
    line-height: 1.6;
  }
}
</style>
