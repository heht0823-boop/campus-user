<template>
  <view class="page-container assistant-page">
    <view class="page-header">
      <AppHeader title="选课助手" show-back> </AppHeader>
    </view>

    <view class="page-body assistant-page__body">
      <view v-if="hasConflict" class="assistant-page__conflict">
        <view class="assistant-page__conflict-main">
          <text class="assistant-page__badge">课表冲突</text>
          <text class="assistant-page__conflict-title">检测到时间重叠</text>
          <text class="assistant-page__conflict-text">{{
            conflictSummary
          }}</text>
          <view
            v-if="firstConflict"
            class="assistant-page__time-card"
            @tap="openCourse(firstConflict.newCourse || {})"
          >
            <view class="assistant-page__time-icon flex-center">
              <image
                src="/static/icons/course_choice_deraction.png"
                mode="aspectFit"
              />
            </view>
            <view class="assistant-page__time-main">
              <text>{{ conflictTimeText(firstConflict) }}</text>
              <text>{{ conflictPlaceText(firstConflict) }}</text>
            </view>
            <text class="assistant-page__time-arrow">›</text>
          </view>
          <button class="assistant-page__resolve" @tap="resolveConflict">
            解决冲突
          </button>
        </view>
        <image
          class="assistant-page__warning"
          src="/static/icons/course_choice.png"
          mode="aspectFit"
        />
      </view>

      <view class="assistant-page__heading flex-between">
        <view>
          <text class="assistant-page__kicker">实时更新</text>
          <text class="assistant-page__title">课程名额</text>
        </view>
        <view class="assistant-page__refresh flex-center" @tap="loadCourses">
          <image src="/static/icons/refresh_code.png" mode="aspectFit" />
          <text>刷新</text>
        </view>
      </view>

      <StateBlock
        v-if="
          educationStore.isLoading ||
          educationStore.error ||
          !educationStore.electives.length
        "
        :loading="educationStore.isLoading"
        :error="educationStore.error"
        :empty="!educationStore.isLoading && !educationStore.electives.length"
        empty-text="暂无选修课程"
        @retry="loadCourses"
      />

      <view v-else>
        <view
          v-for="item in educationStore.electives"
          :key="item.courseId"
          class="assistant-page__course"
        >
          <view
            class="assistant-page__avatar flex-center"
            @tap="openCourse(item)"
          >
            <text>{{ courseInitial(item) }}</text>
          </view>
          <view class="assistant-page__course-main" @tap="openCourse(item)">
            <text class="assistant-page__course-title ellipsis">{{
              item.courseName || item.name
            }}</text>
            <view class="assistant-page__course-desc flex-start">
              <text :class="seatsClass(item)"></text>
              <text>{{ seatsText(item) }}</text>
            </view>
          </view>
          <button
            class="assistant-page__plus flex-center"
            @tap="checkConflict(item)"
          >
            <image src="/static/icons/plus-blue.png" mode="aspectFit" />
          </button>
        </view>
        <LoadMore
          :loading="educationStore.isLoading"
          :has-more="educationStore.electives.length < educationStore.total"
          :total="educationStore.total"
          :current-length="educationStore.electives.length"
          @loadmore="loadMoreCourses"
        />
      </view>

      <view
        v-if="educationStore.creditStats"
        class="assistant-page__stats flex-between"
      >
        <view class="assistant-page__stat">
          <text>已选学分</text>
          <text
            >{{ educationStore.creditStats.earnedElectiveCredits }}/{{
              educationStore.creditStats.requiredCredits
            }}</text
          >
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
import { computed, onMounted } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import LoadMore from "@/components/LoadMore.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useEducationStore } from "@/store/education";
import { updateCourseConflict } from "@/apis/course";

const educationStore = useEducationStore();
const hasConflict = computed(() =>
  Boolean(educationStore.conflict?.hasConflict),
);
const firstConflict = computed(
  () => educationStore.conflict?.conflicts?.[0] || null,
);
const conflictSummary = computed(() => {
  const item = firstConflict.value;
  if (!item) return "";
  const existing = item.existingCourse?.name || "已选课程";
  const next = item.newCourse?.name || "当前课程";
  const info = item.conflictInfo || {};
  return `${existing}（${info.location || "地点待定"}）与 ${next} 在同一时间重叠。`;
});

async function loadCourses(page = 1) {
  try {
    const nextPage = Number(page) || 1;
    educationStore.conflict = null;
    await educationStore.fetchElectives({
      page: nextPage,
      pageSize: educationStore.size || 20,
    });
  } catch (error) {}
}

function loadMoreCourses() {
  const nextPage = educationStore.page + 1;
  educationStore.fetchElectives({
    page: nextPage,
    pageSize: educationStore.size || 20,
  });
}

async function checkConflict(item) {
  try {
    const result = await educationStore.fetchConflict(item.courseId);
    if (result?.hasConflict) {
      uni.showToast({ title: "检测到冲突", icon: "none" });
      return;
    }
    uni.navigateTo({ url: `/pages/course/detail?id=${item.courseId}` });
  } catch (error) {}
}

function openCourse(item) {
  if (!item?.courseId && !item?.id) return;
  educationStore.courseDetail = item;
  uni.navigateTo({
    url: `/pages/course/detail?id=${item.courseId || item.id}`,
  });
}

function seatsText(item) {
  if (item.maxStudent == null || item.currentCount == null)
    return item.teacherName || "名额待公布";
  return `剩余 ${Math.max(item.maxStudent - item.currentCount, 0)} 个名额`;
}

function seatsClass(item) {
  const left = Number(item.maxStudent) - Number(item.currentCount || 0);
  return left > 0
    ? "assistant-page__dot assistant-page__dot--ok"
    : "assistant-page__dot assistant-page__dot--full";
}

function courseInitial(item) {
  return String(item.courseName || item.name || "课")
    .trim()
    .slice(0, 1);
}

function conflictTimeText(item) {
  const info = item?.conflictInfo || {};
  const weekday = info.weekday ? `周${info.weekday}` : "时间待定";
  return `${weekday} ${info.section || ""}`.trim();
}

function conflictPlaceText(item) {
  return item?.conflictInfo?.location || "教室待定";
}

async function resolveConflict() {
  const item = firstConflict.value;
  if (!item?.conflictId) return;
  try {
    await educationStore.runWithLoading(async () => {
      return updateCourseConflict(item.conflictId, { status: 1 });
    });
    educationStore.conflict = null;
    uni.showToast({ title: "已标记解决", icon: "none" });
  } catch (error) {}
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
    padding: $spacing-16 $spacing-32 $spacing-48;
  }

  &__more {
    width: 42rpx;
    height: 42rpx;
  }

  &__conflict {
    position: relative;
    overflow: hidden;
    margin-bottom: $spacing-48;
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__conflict-main {
    position: relative;
    z-index: 1;
  }

  &__warning {
    position: absolute;
    right: $spacing-32;
    top: $spacing-32;
    width: 136rpx;
    height: 136rpx;
    opacity: 0.12;
  }

  &__badge {
    display: inline-flex;
    padding: $spacing-8 $spacing-20;
    border-radius: $radius-xl;
    background: rgba(255, 59, 48, 0.1);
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
    width: 82%;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.5;
  }

  &__time-card {
    display: flex;
    align-items: center;
    height: 112rpx;
    margin-top: $spacing-32;
    padding: 0 $spacing-24;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__time-icon {
    flex-shrink: 0;
    width: 64rpx;
    height: 64rpx;
    margin-right: $spacing-20;
    border-radius: $radius-lg;
    background: $surface_container_lowest;
  }

  &__time-icon image {
    width: 40rpx;
    height: 40rpx;
  }

  &__time-main {
    flex: 1;
    min-width: 0;
  }

  &__time-main text {
    display: block;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__time-main text:last-child {
    margin-top: $spacing-4;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__time-arrow {
    color: $primary;
    font-size: $font-size-lg-rpx;
  }

  &__resolve {
    height: 104rpx;
    margin-top: $spacing-32;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-base-rpx;
    box-shadow: $shadow-md;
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
    height: 56rpx;
    color: $primary;
    font-size: $font-size-sm-rpx;
  }

  &__refresh image {
    width: 28rpx;
    height: 28rpx;
    margin-right: $spacing-8;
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

  &__avatar {
    width: 80rpx;
    height: 80rpx;
    margin-right: $spacing-24;
    flex-shrink: 0;
    overflow: hidden;
    border-radius: $radius-lg;
    background: $surface_container_lowest;
    color: $primary;
    font-size: $font-size-lg-rpx;
    font-weight: $font-weight-medium;
  }

  &__avatar image {
    width: 100%;
    height: 100%;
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
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__dot {
    flex-shrink: 0;
    width: 12rpx;
    height: 12rpx;
    margin-right: $spacing-10;
    border-radius: $radius-full;
  }

  &__dot--ok {
    background: $tertiary;
  }

  &__dot--full {
    background: $error-color;
  }

  &__plus {
    width: 72rpx;
    height: 72rpx;
    border-radius: $radius-lg;
    background: $surface_container_lowest;
    box-shadow: $shadow-sm;
  }

  &__plus image {
    width: 34rpx;
    height: 34rpx;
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
