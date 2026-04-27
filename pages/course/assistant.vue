<template>
  <view class="page-container assistant-page">
    <view class="page-header">
      <AppHeader title="选课助手" show-back>
        <template #right>
          <image class="assistant-page__avatar" src="http://default.png" mode="aspectFill" />
        </template>
      </AppHeader>
    </view>

    <view class="page-body assistant-page__body">
      <view v-if="educationStore.conflict?.hasConflict" class="assistant-page__conflict">
        <text class="assistant-page__badge">课表冲突</text>
        <text class="assistant-page__conflict-title">检测到时间重叠</text>
        <text v-for="item in educationStore.conflict.conflicts" :key="item.conflictId" class="assistant-page__conflict-text">
          {{ item.existingCourse?.name }} 与 {{ item.newCourse?.name }} 在 {{ item.conflictInfo?.section }} 节重叠。
        </text>
      </view>

      <view class="assistant-page__heading flex-between">
        <view>
          <text class="assistant-page__kicker">实时更新</text>
          <text class="assistant-page__title">课程名额</text>
        </view>
        <text class="assistant-page__refresh" @tap="loadCourses">刷新</text>
      </view>

      <StateBlock
        v-if="educationStore.isLoading || educationStore.error || !educationStore.electives.length"
        :loading="educationStore.isLoading"
        :error="educationStore.error"
        :empty="!educationStore.isLoading && !educationStore.electives.length"
        empty-text="暂无选修课程"
        @retry="loadCourses"
      />

      <view v-else>
        <view v-for="item in educationStore.electives" :key="item.courseId" class="assistant-page__course">
          <image class="assistant-page__icon" src="http://default.png" mode="aspectFit" />
          <view class="assistant-page__course-main" @tap="openCourse(item)">
            <text class="assistant-page__course-title ellipsis">{{ item.name }}</text>
            <text class="assistant-page__course-desc">{{ seatsText(item) }}</text>
          </view>
          <button class="assistant-page__plus" @tap="checkConflict(item)">＋</button>
        </view>
      </view>

      <view v-if="educationStore.creditStats" class="assistant-page__stats flex-between">
        <view class="assistant-page__stat">
          <text>已选学分</text>
          <text>{{ educationStore.creditStats.earnedElectiveCredits }}/{{ educationStore.creditStats.requiredCredits }}</text>
        </view>
        <view class="assistant-page__stat">
          <text>必修进度</text>
          <text>{{ educationStore.creditStats.progress }}%</text>
        </view>
      </view>
    </view>
    <TabShell active="/pages/education/index" />
  </view>
</template>

<script setup>
import { onMounted } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useEducationStore } from "@/store/education";

const educationStore = useEducationStore();

async function loadCourses() {
  try {
    await educationStore.fetchElectives({ page: 1, pageSize: 20 });
  } catch (error) {}
}

async function checkConflict(item) {
  try {
    await educationStore.fetchConflict(item.courseId);
    uni.showToast({ title: educationStore.conflict?.hasConflict ? "检测到冲突" : "暂无冲突", icon: "none" });
  } catch (error) {}
}

function openCourse(item) {
  educationStore.courseDetail = item;
  uni.navigateTo({ url: `/pages/course/detail?id=${item.courseId}` });
}

function seatsText(item) {
  if (item.maxStudent == null || item.currentCount == null) return item.teacherName;
  return `剩余 ${Math.max(item.maxStudent - item.currentCount, 0)} 个名额`;
}

onMounted(loadCourses);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.assistant-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: $spacing-32 $spacing-40;
  }

  &__avatar {
    width: 64rpx;
    height: 64rpx;
    border-radius: $radius-full;
  }

  &__conflict {
    margin-bottom: $spacing-48;
    padding: $spacing-48;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__badge {
    padding: $spacing-8 $spacing-20;
    border-radius: $radius-xl;
    background: rgba(255, 59, 48, 0.12);
    color: $error-color;
    font-size: $font-size-xs-rpx;
  }

  &__conflict-title {
    display: block;
    margin-top: $spacing-28;
    color: $text-primary;
    font-size: $font-size-xl-rpx;
  }

  &__conflict-text {
    display: block;
    margin-top: $spacing-16;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.5;
  }

  &__heading {
    margin-bottom: $spacing-24;
  }

  &__kicker {
    display: block;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__title {
    display: block;
    margin-top: $spacing-8;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__refresh {
    color: $primary;
    font-size: $font-size-sm-rpx;
  }

  &__course {
    display: flex;
    align-items: center;
    min-height: 112rpx;
    margin-bottom: $spacing-24;
    padding: $spacing-24;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__icon {
    width: 80rpx;
    height: 80rpx;
    margin-right: $spacing-24;
    border-radius: $radius-lg;
    background: $surface_container_lowest;
  }

  &__course-main {
    flex: 1;
    min-width: 0;
  }

  &__course-title {
    display: block;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__course-desc {
    display: block;
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__plus {
    width: 72rpx;
    height: 72rpx;
    border-radius: $radius-lg;
    background: $surface_container_lowest;
    color: $primary;
    font-size: $font-size-xl-rpx;
  }

  &__stats {
    margin-top: $spacing-40;
  }

  &__stat {
    width: 47%;
    padding: $spacing-36;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__stat text:first-child {
    display: block;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__stat text:last-child {
    display: block;
    margin-top: $spacing-16;
    color: $tertiary;
    font-size: $font-size-2xl-rpx;
  }
}
</style>
