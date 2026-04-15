<template>
  <view class="education-page">
    <!-- 顶部导航栏 -->
    <view class="education-page__tab-header">
      <view
        class="education-page__tab-item"
        :class="{ 'education-page__tab-item--active': activeTab === 0 }"
        @click="switchTab"
        :data-index="0"
      >
        <text class="education-page__tab-text">课表查询</text>
        <view v-if="activeTab === 0" class="education-page__tab-indicator"></view>
      </view>
      <view
        class="education-page__tab-item"
        :class="{ 'education-page__tab-item--active': activeTab === 1 }"
        @click="switchTab"
        :data-index="1"
      >
        <text class="education-page__tab-text">成绩查询</text>
        <view v-if="activeTab === 1" class="education-page__tab-indicator"></view>
      </view>
      <view
        class="education-page__tab-item"
        :class="{ 'education-page__tab-item--active': activeTab === 2 }"
        @click="switchTab"
        :data-index="2"
      >
        <text class="education-page__tab-text">考试安排</text>
        <view v-if="activeTab === 2" class="education-page__tab-indicator"></view>
      </view>
      <view
        class="education-page__tab-item"
        :class="{ 'education-page__tab-item--active': activeTab === 3 }"
        @click="switchTab"
        :data-index="3"
      >
        <text class="education-page__tab-text">教务公告</text>
        <view v-if="activeTab === 3" class="education-page__tab-indicator"></view>
      </view>
    </view>

    <!-- 今日课表卡片 -->
    <view class="education-page__today-card">
      <view class="education-page__card">
        <view class="education-page__card-header">
          <text class="education-page__card-title">今日课表</text>
          <text class="education-page__date-info">{{ todayInfo.weekText }} · {{ todayInfo.weekNum }}</text>
        </view>

        <view class="education-page__card-body">
          <view class="education-page__course-item education-page__course-item--current">
            <text class="education-page__course-label">正在上课</text>
            <view class="education-page__course-info">
              <text class="education-page__course-name">{{ currentCourse.name }}</text>
              <text class="education-page__course-room">{{ currentCourse.room }}</text>
            </view>
            <text class="education-page__course-time">{{ currentCourse.time }}</text>
          </view>

          <view class="education-page__course-item education-page__course-item--next">
            <text class="education-page__course-label">下一节课</text>
            <view class="education-page__course-info">
              <text class="education-page__course-name">{{ nextCourse.name }}</text>
              <text class="education-page__course-room">{{ nextCourse.room }}</text>
            </view>
            <text class="education-page__course-time">{{ nextCourse.time }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 教务工具 -->
    <view class="education-page__tools">
      <view class="education-page__tools-card">
        <view
          class="education-page__tool-item"
          v-for="item in toolList"
          :key="item.id"
          @click="goPage(item.path)"
        >
          <view class="education-page__tool-icon-wrap">
            <image :src="item.icon" class="education-page__tool-icon" mode="aspectFit" />
          </view>
          <text class="education-page__tool-name">{{ item.name }}</text>
        </view>
      </view>
    </view>

    <!-- 常用功能 -->
    <view class="education-page__func">
      <view class="education-page__func-card">
        <text class="education-page__func-title">常用功能</text>
        <view class="education-page__func-list">
          <view
            v-for="(item, index) in funcList"
            :key="index"
            class="education-page__func-item"
            :class="item.type === 'main' ? 'education-page__func-item--main' : ''"
            @click="goPage(item.path)"
          >
            <view class="education-page__func-content">
              <text class="education-page__func-item-title">{{ item.title }}</text>
              <text class="education-page__func-item-desc">{{ item.desc }}</text>
            </view>
            <image src="/static/icons/arrow-right.png" class="education-page__func-arrow"></image>
          </view>
        </view>
      </view>
    </view>

    <!-- 底部提示 -->
    <view class="education-page__footer-tip">所有数据来自教务系统，线下核对为准</view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";

const activeTab = ref(0);

const todayInfo = ref({
  weekText: "周三",
  weekNum: "第12周",
});

const currentCourse = ref({
  name: "高级软件工程",
  room: "第九教学楼 402",
  time: "08:30 - 10:05",
});

const nextCourse = ref({
  name: "专业英语听说",
  room: "第五教学楼 201",
  time: "10:25 - 12:00",
});

const toolList = ref([
  {
    name: "课表查询",
    icon: "/static/icons/functionIcon/课表查询.png",
    path: "/pages/timetable/index",
  },
  {
    name: "成绩查询",
    icon: "/static/icons/functionIcon/成绩查询.png",
    path: "/pages/score/index",
  },
  {
    name: "考试安排",
    icon: "/static/icons/functionIcon/考试安排.png",
    path: "/pages/examPlan/index",
  },
  {
    name: "教务公告",
    icon: "/static/icons/functionIcon/教务公告.png",
    path: "/pages/educateNotice/index",
  },
]);

const funcList = ref([
  {
    title: "成绩一键查",
    desc: "智能统计加权平均分",
    type: "main",
    icon: "",
    path: "/pages/otherFunction/queryScore",
  },
  {
    title: "选课助手",
    desc: "冲突检测与名额刷新",
    type: "default",
    icon: "",
    path: "/pages/otherFunction/courseHelp",
  },
]);

const routeMap = [
  "/pages/timetable/index",
  "/pages/score/index",
  "/pages/examPlan/index",
  "/pages/educateNotice/index",
];

const switchTab = (e) => {
  const index = e.currentTarget.dataset.index;
  activeTab.value = index;
  const targetUrl = routeMap[index];
  uni.navigateTo({ url: targetUrl });
};

const goPage = (url) => {
  if (url) {
    uni.navigateTo({ url });
  }
};

onMounted(() => {
  console.log("页面数据加载完成");
});
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.education-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding-bottom: 96rpx;

  &__tab-header {
    display: flex;
    background-color: $bg-white;
    border-bottom: $border-width solid $border-light;
  }

  &__tab-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: $spacing-20 0;
    position: relative;
    transition: $transition-base;

    &--active {
      .education-page__tab-text {
        color: $primary;
        font-weight: $font-weight-medium;
      }
    }
  }

  &__tab-text {
    font-size: $font-size-base;
    color: $text-secondary;
  }

  &__tab-indicator {
    width: 40rpx;
    height: 6rpx;
    background-color: $primary;
    border-radius: 3rpx;
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
  }

  &__today-card {
    padding: $spacing-24;
  }

  &__card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;

    &-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: $spacing-20 $spacing-24;
      border-bottom: $border-width solid $border-light;
    }

    &-title {
      font-size: $font-size-lg;
      font-weight: $font-weight-bold;
      color: $text-primary;
    }

    &-body {
      padding: 0 $spacing-24 $spacing-24;
    }
  }

  &__date-info {
    font-size: $font-size-sm;
    color: $text-secondary;
  }

  &__course-item {
    padding: $spacing-20;
    border-radius: $border-radius-md;
    margin-top: $spacing-24;

    &--current {
      background-color: $bg-light;
    }

    &--next {
      background-color: rgba($primary, 0.1);
      margin-top: $spacing-20;
    }
  }

  &__course-label {
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    color: $primary;
    margin-bottom: $spacing-12;
    display: block;
  }

  &__course-info {
    display: flex;
    align-items: center;
    margin-bottom: $spacing-12;
  }

  &__course-name {
    font-size: $font-size-base;
    font-weight: $font-weight-bold;
    color: $text-primary;
    margin-right: $spacing-16;
  }

  &__course-room {
    font-size: $font-size-sm;
    color: $text-secondary;
  }

  &__course-time {
    font-size: $font-size-xs;
    color: $text-tertiary;
  }

  &__tools {
    padding: 0 $spacing-24 $spacing-24;
  }

  &__tools-card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    padding: $spacing-32 $spacing-16;
    box-shadow: $shadow-sm;
    display: flex;
    flex-wrap: wrap;
  }

  &__tool-item {
    width: 25%;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: $spacing-24;
    transition: $transition-base;

    &:active {
      opacity: 0.8;
    }
  }

  &__tool-icon-wrap {
    width: 96rpx;
    height: 96rpx;
    background-color: $bg-light;
    border-radius: $border-radius-md;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: $shadow-sm;
  }

  &__tool-icon {
    width: 56rpx;
    height: 56rpx;
  }

  &__tool-name {
    font-size: $font-size-sm;
    color: $text-secondary;
    margin-top: $spacing-12;
    text-align: center;
  }

  &__func {
    padding: 0 $spacing-24 $spacing-24;
  }

  &__func-card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    overflow: hidden;
  }

  &__func-title {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $primary;
    padding: $spacing-24;
    display: block;
  }

  &__func-list {
    padding: 0 $spacing-24 $spacing-24;
  }

  &__func-item {
    background-color: $bg-white;
    border: $border-width solid $border-light;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: $spacing-28;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    margin-bottom: $spacing-16;
    transition: $transition-base;

    &:active {
      background-color: $bg-gray;
    }

    &--main {
      background-color: $primary;
      border-color: $primary;

      .education-page__func-item-title {
        color: $text-white;
      }

      .education-page__func-item-desc {
        color: rgba($text-white, 0.85);
      }

      .education-page__func-arrow {
        filter: brightness(0) invert(1);
      }
    }
  }

  &__func-content {
    flex: 1;
  }

  &__func-item-title {
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    color: $text-primary;
    display: block;
    margin-bottom: $spacing-8;
  }

  &__func-item-desc {
    font-size: $font-size-sm;
    color: $text-secondary;
  }

  &__func-arrow {
    width: 32rpx;
    height: 32rpx;
    margin-left: $spacing-16;
  }

  &__footer-tip {
    font-size: $font-size-xs;
    color: $text-tertiary;
    text-align: center;
    padding: $spacing-24;
    margin-bottom: $spacing-48;
  }
}
</style>
