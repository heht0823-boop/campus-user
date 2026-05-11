<template>
  <view class="page-container exam-page">
    <view class="page-header">
      <AppHeader title="考试安排" show-back>
        <template #right>
          <text class="exam-page__more">...</text>
        </template>
      </AppHeader>
    </view>

    <view class="page-body exam-page__body">
      <view class="exam-page__seg flex-between">
        <text
          v-for="item in filters"
          :key="item.value"
          class="exam-page__seg-item"
          :class="{ 'exam-page__seg-item--active': filterType === item.value }"
          @tap="switchFilter(item.value)"
        >
          {{ item.text }}
        </text>
      </view>

      <StateBlock
        v-if="
          educationStore.isLoading ||
          educationStore.error ||
          !educationStore.exams.length
        "
        :loading="educationStore.isLoading"
        :error="educationStore.error"
        :empty="!educationStore.isLoading && !educationStore.exams.length"
        empty-text="暂无考试安排"
        @retry="loadExams"
      />

      <VirtualList
        v-else
        :list="educationStore.exams"
        :item-h="200"
        :height="'calc(100vh - 380rpx)'"
        :loading="educationStore.isLoading"
        :total="educationStore.total"
        :page-size="educationStore.size || 20"
        @loadmore="loadMoreExams"
      >
        <template #default="{ item }">
          <view class="exam-page__card" @tap="openDetail(item)">
            <text
              class="exam-page__badge"
              :class="{ 'exam-page__badge--ended': item.status === 'ended' }"
              >{{ examStatusText(item) }}</text
            >
            <text class="exam-page__title ellipsis">{{ item.courseName }}</text>
            <view class="exam-page__meta">
              <view class="exam-page__meta-item flex-start">
                <view class="exam-page__meta-icon flex-center">
                  <image
                    class="icon-card"
                    src="/static/icons/exam-tiner.png"
                    mode="aspectFit"
                  />
                </view>
                <view>
                  <text class="exam-page__meta-label">时间</text>
                  <text class="exam-page__meta-value">{{ item.examTime }}</text>
                </view>
              </view>
              <view class="exam-page__meta-item flex-start">
                <view class="exam-page__meta-icon flex-center">
                  <image
                    class="icon-card"
                    src="/static/icons/exam-classroom.png"
                    mode="aspectFit"
                  />
                </view>
                <view>
                  <text class="exam-page__meta-label">教室</text>
                  <text class="exam-page__meta-value">{{ item.location }}</text>
                </view>
              </view>
              <view class="exam-page__meta-item flex-start">
                <view class="exam-page__meta-icon flex-center">
                  <image
                    class="icon-card"
                    src="/static/icons/exam-seat.png"
                    mode="aspectFit"
                  />
                </view>
                <view>
                  <text class="exam-page__meta-label">座位</text>
                  <text class="exam-page__meta-value">{{
                    item.seat || "-"
                  }}</text>
                </view>
              </view>
              <view class="exam-page__meta-item flex-start">
                <view class="exam-page__meta-icon flex-center">
                  <image
                    class="icon-card"
                    src="/static/icons/exam-date.png"
                    mode="aspectFit"
                  />
                </view>
                <view>
                  <text class="exam-page__meta-label">日期</text>
                  <text class="exam-page__meta-value">{{
                    formatDate(item.examDate)
                  }}</text>
                </view>
              </view>
            </view>
            <view v-if="item.status !== 'ended'" class="exam-page__progress">
              <view class="exam-page__progress-head flex-between">
                <text>备考进度</text>
                <text>{{ item.reviewProgress || 0 }}%</text>
              </view>
              <view class="exam-page__progress-track">
                <view :style="{ width: `${item.reviewProgress || 0}%` }"></view>
              </view>
            </view>
          </view>
        </template>
      </VirtualList>
    </view>
    <TabShell active="/pages/education/index" />
  </view>
</template>

<script setup>
import { onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import VirtualList from "@/components/VirtualList.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useEducationStore } from "@/store/education";

const educationStore = useEducationStore();
const filterType = ref("upcoming");
const filters = [
  { text: "即将进行", value: "upcoming" },
  { text: "已结束", value: "ended" },
  { text: "全部", value: "all" },
];

async function loadExams(page = 1) {
  try {
    await educationStore.fetchExams({
      filterType: filterType.value,
      page,
      pageSize: educationStore.size || 20,
    });
  } catch (error) {}
}

function loadMoreExams() {
  const nextPage = educationStore.page + 1;
  educationStore.fetchExams({
    filterType: filterType.value,
    page: nextPage,
    pageSize: educationStore.size || 20,
  });
}

function switchFilter(value) {
  filterType.value = value;
  loadExams(1);
}

function openDetail(item) {
  educationStore.examDetail = item;
  uni.navigateTo({ url: `/pages/exam/detail?id=${item.id}` });
}

function examStatusText(item) {
  if (item.status === "ended") return "已结束";
  return (
    item.statusText || (item.daysLeft ? `${item.daysLeft}天后` : "即将开始")
  );
}

function formatDate(value) {
  const [year, month, day] = String(value || "").split("-");
  return year && month && day
    ? `${Number(month)}月${Number(day)}日`
    : value || "";
}

onMounted(loadExams);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.exam-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: #f5f6ff;

  &__body {
    padding: 0 44rpx 56rpx;
  }

  &__more {
    color: $text-secondary;
    font-size: 36rpx;
    letter-spacing: 4rpx;
  }

  &__seg {
    margin: 28rpx 0 38rpx;
  }

  &__seg-item {
    height: 72rpx;
    padding: 0 40rpx;
    border-radius: 36rpx;
    background: #e9eefc;
    color: #667597;
    font-size: 26rpx;
    line-height: 72rpx;
  }

  &__seg-item--active {
    background: #0069b7;
    color: #fff;
  }

  &__card {
    margin-bottom: 24rpx;
    padding: 28rpx;
    border-radius: $radius-2xl;
    background: #fff;
    box-shadow: $shadow-sm;
  }

  &__badge {
    display: inline-block;
    margin-bottom: 12rpx;
    padding: 4rpx 16rpx;
    border-radius: 12rpx;
    background: #eef6ff;
    color: $primary;
    font-size: 22rpx;
  }

  &__badge--ended {
    background: #f0f0f0;
    color: $text-secondary;
  }

  &__title {
    display: block;
    color: #172852;
    font-size: 30rpx;
  }

  &__meta {
    display: flex;
    flex-wrap: wrap;
    margin-top: 20rpx;
  }

  &__meta-item {
    width: 50%;
    margin-bottom: 16rpx;
  }

  &__meta-icon {
    width: 48rpx;
    height: 48rpx;
    margin-right: 12rpx;
    border-radius: 14rpx;
    background: $surface_container_low;
  }

  &__meta-label {
    display: block;
    color: $text-secondary;
    font-size: 20rpx;
  }

  &__meta-value {
    color: $text-primary;
    font-size: 24rpx;
  }

  &__progress {
    margin-top: 16rpx;
    padding-top: 16rpx;
    border-top: 2rpx solid #f0f2f8;
  }

  &__progress-head {
    color: $text-secondary;
    font-size: 22rpx;
    margin-bottom: 8rpx;
  }

  &__progress-track {
    height: 8rpx;
    border-radius: 4rpx;
    background: #eef2ff;
  }

  &__progress-track view {
    height: 100%;
    border-radius: 4rpx;
    background: linear-gradient(90deg, #0069b7, #55a9ff);
  }
}
</style>
