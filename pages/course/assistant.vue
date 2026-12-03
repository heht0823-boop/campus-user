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

      <VirtualList
        v-else
        :list="educationStore.electives"
        :item-h="100"
        :height="'calc(100vh - 580rpx)'"
        :loading="educationStore.isLoading"
        :total="educationStore.total"
        :page-size="educationStore.size || 20" :render-item="renderCard"
        @loadmore="loadMoreCourses" />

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
import { h, computed, onMounted } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import VirtualList from "@/components/VirtualList.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useEducationStore } from "@/store/education";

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

function conflictTimeText(item) {
  return item?.conflictInfo?.time || "时间冲突";
}

function conflictPlaceText(item) {
  return item?.conflictInfo?.location || "地点待定";
}

function courseInitial(item) {
  return String(item.courseName || item.name || "课").slice(0, 1);
}

function seatsClass(item) {
  const left = item.remainingSlots ?? item.left ?? 0;
  if (left <= 3) return "assistant-page__seats--few";
  if (left <= 10) return "assistant-page__seats--warn";
  return "assistant-page__seats";
}

function seatsText(item) {
  const left = item.remainingSlots ?? item.left;
  const total = item.totalSlots ?? item.maxSlots;
  if (left !== undefined && total) return `剩余 ${left}/${total} 名额`;
  return item.seats || "名额待更新";
}

async function loadCourses(page = 1) {
  try {
    await educationStore.fetchElectives({
      page,
      pageSize: educationStore.size || 20,
    });
  } catch (error) {}
}

function loadMoreCourses() {
  const nextPage = educationStore.page + 1;
  educationStore.fetchElectives({
    page: nextPage,
    pageSize: educationStore.size || 20,
    append: true,
  });
}

async function checkConflict(item) {
  if (item.isSelected) {
    uni.showToast({ title: "该课程已在课表中", icon: "none" });
    return;
  }
  try {
    const result = await educationStore.fetchConflict(item.courseId, item.semester);
    if (result.hasConflict) return;
    uni.showModal({
      title: "确认选课",
      content: `${item.courseName || item.name}\n${item.timeText || "上课时间以课表为准"}`,
      success: async ({ confirm }) => {
        if (!confirm) return;
        try {
          await educationStore.selectElective(item.courseId, item.semester);
          uni.showToast({ title: "选课成功", icon: "success" });
          await loadCourses(1);
        } catch (error) {}
      },
    });
  } catch (error) {}
}

function resolveConflict() {
  uni.showModal({
    title: "解决冲突",
    content: "建议更换选课时段或取消已选课程后重试。",
    showCancel: false,
  });
}

function openCourse(item) {
  if (!item.courseId) return;
  uni.navigateTo({ url: `/pages/course/detail?id=${item.courseId}` });
}

function renderCard(item) {
  return h('view', { class: 'assistant-page__course' }, [
    h('view', { class: 'assistant-page__avatar flex-center', onClick: () => openCourse(item) }, [
      h('text', {}, courseInitial(item))
    ]),
    h('view', { class: 'assistant-page__course-main', onClick: () => openCourse(item) }, [
      h('text', { class: 'assistant-page__course-title ellipsis' }, item.courseName || item.name),
      h('view', { class: 'assistant-page__course-desc flex-start' }, [
        h('text', { class: seatsClass(item) }, seatsText(item))
      ])
    ]),
    h('button', { class: 'assistant-page__plus flex-center', onClick: () => checkConflict(item) }, [
      h('image', { src: '/static/icons/plus-blue.png', mode: 'aspectFit' })
    ])
  ])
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
    padding: 24rpx 44rpx 56rpx;
  }

  &__conflict {
    display: flex;
    margin-bottom: 32rpx;
    padding: 24rpx;
    border-radius: $radius-2xl;
    background: $bg-warning;
  }

  &__conflict-main {
    flex: 1;
  }

  &__badge {
    display: inline-block;
    padding: 4rpx 16rpx;
    border-radius: 12rpx;
    background: $warning-color;
    color: #fff;
    font-size: 22rpx;
  }

  &__conflict-title {
    display: block;
    margin-top: 8rpx;
    color: $warning-color;
    font-size: 28rpx;
    font-weight: 600;
  }

  &__conflict-text {
    display: block;
    margin-top: 4rpx;
    color: $warning-color;
    font-size: 24rpx;
  }

  &__time-card {
    display: flex;
    align-items: center;
    margin-top: 16rpx;
    padding: 16rpx;
    border-radius: $radius-lg;
    background: #fff;
  }

  &__time-icon {
    width: 48rpx;
    height: 48rpx;
    margin-right: 16rpx;
    border-radius: 14rpx;
    background: $bg-warning;
  }

  &__time-icon image {
    width: 28rpx;
    height: 28rpx;
  }

  &__time-main {
    flex: 1;
    color: $warning-color;
    font-size: 24rpx;
  }

  &__time-arrow {
    color: $warning-color;
    font-size: 32rpx;
  }

  &__warning {
    width: 80rpx;
    height: 80rpx;
    align-self: flex-start;
  }

  &__resolve {
    margin-top: 16rpx;
    height: 64rpx;
    border-radius: 32rpx;
    background: $warning-color;
    color: #fff;
    font-size: 24rpx;
  }

  &__heading {
    margin-bottom: 24rpx;
  }

  &__kicker {
    display: block;
    color: $text-secondary;
    font-size: 22rpx;
  }

  &__title {
    color: $text-primary;
    font-size: 36rpx;
    font-weight: 600;
  }

  &__refresh {
    padding: 12rpx 24rpx;
    border-radius: 28rpx;
    background: $surface_container_low;
    color: $primary;
    font-size: 24rpx;
  }

  &__refresh image {
    width: 28rpx;
    height: 28rpx;
    margin-right: 8rpx;
  }

  &__course {
    display: flex;
    align-items: center;
    padding: 20rpx 0;
    border-bottom: 2rpx solid $surface_container;
  }

  &__avatar {
    width: 80rpx;
    height: 80rpx;
    border-radius: $radius-xl;
    background: $surface_container_low;
    color: $primary;
    font-size: 32rpx;
    margin-right: 20rpx;
  }

  &__course-main {
    flex: 1;
    min-width: 0;
  }

  &__course-title {
    display: block;
    color: $text-primary;
    font-size: 28rpx;
  }

  &__course-desc {
    color: $text-secondary;
    font-size: 24rpx;
  }

  &__seats {
    color: $success-color;
  }

  &__seats--warn {
    color: $warning-color;
  }

  &__seats--few {
    color: $error-color;
  }

  &__plus {
    width: 56rpx;
    height: 56rpx;
    border-radius: 50%;
    background: $surface_container_low;
    margin-left: 16rpx;
  }

  &__plus image {
    width: 28rpx;
    height: 28rpx;
  }

  &__stats {
    margin-top: 32rpx;
    padding: 24rpx;
    border-radius: $radius-2xl;
    background: #fff;
  }

  &__stat {
    text-align: center;
  }

  &__stat text:first-child {
    display: block;
    color: $text-secondary;
    font-size: 22rpx;
  }

  &__stat text:last-child {
    color: $text-primary;
    font-size: 28rpx;
    font-weight: 600;
  }
}
</style>
