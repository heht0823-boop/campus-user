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

      <view v-else class="exam-page__list">
        <view
          v-for="item in educationStore.exams"
          :key="item.id"
          class="exam-page__card"
          @tap="openDetail(item)"
        >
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
        <LoadMore
          :loading="educationStore.isLoading"
          :has-more="educationStore.exams.length < educationStore.total"
          :total="educationStore.total"
          :current-length="educationStore.exams.length"
          @loadmore="loadMoreExams"
        />
      </view>
    </view>
    <TabShell active="/pages/education/index" />
  </view>
</template>

<script setup>
import { onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import LoadMore from "@/components/LoadMore.vue";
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
    padding: 38rpx 48rpx 56rpx;
  }

  &__more {
    color: #172852;
    font-size: 32rpx;
    line-height: 1;
  }

  &__seg {
    height: 96rpx;
    margin-bottom: 44rpx;
    padding: 10rpx;
    border-radius: 22rpx;
    background: #eef3ff;
  }

  &__seg-item {
    width: 33.33%;
    height: 76rpx;
    border-radius: 18rpx;
    color: #53658f;
    font-size: 26rpx;
    line-height: 76rpx;
    text-align: center;
  }

  &__seg-item--active {
    background: #ffffff;
    color: #0069b7;
    box-shadow: 0 10rpx 24rpx rgba(52, 76, 136, 0.08);
  }

  &__card {
    margin-bottom: 48rpx;
    padding: 48rpx;
    border-radius: 48rpx;
    background: #ffffff;
    box-shadow: 0 18rpx 54rpx rgba(52, 76, 136, 0.06);
  }

  &__badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 92rpx;
    height: 40rpx;
    padding: 0 18rpx;
    border-radius: 20rpx;
    background: #d5f7c7;
    color: #3c9b1e;
    font-size: 22rpx;
  }

  &__badge--ended {
    background: #e8eefc;
    color: #7a86a5;
  }

  &__title {
    display: block;
    margin-top: 34rpx;
    color: #172852;
    font-size: 32rpx;
    font-weight: $font-weight-medium;
    line-height: 1.35;
  }

  &__meta {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 32rpx;
    row-gap: 28rpx;
    margin-top: 42rpx;
  }

  &__meta-item {
    min-width: 0;
  }

  &__meta-icon {
    flex-shrink: 0;
    width: 76rpx;
    height: 76rpx;
    margin-right: 22rpx;
    border-radius: 18rpx;
    background: #eef3ff;
  }

  &__meta-icon image {
    display: block;
    flex-shrink: 0;
  }

  &__meta-label {
    display: block;
    color: #667597;
    font-size: 20rpx;
    line-height: 1.2;
  }

  &__meta-value {
    display: block;
    margin-top: 8rpx;
    color: #172852;
    font-size: 24rpx;
    line-height: 1.25;
  }

  &__progress {
    margin-top: 44rpx;
    padding-top: 42rpx;
    border-top: 1rpx solid #edf1f8;
  }

  &__progress-head {
    margin-bottom: 16rpx;
    color: #667597;
    font-size: 22rpx;
  }

  &__progress-head text:last-child {
    color: #0069b7;
  }

  &__progress-track {
    height: 10rpx;
    overflow: hidden;
    border-radius: 8rpx;
    background: #d9e4ff;
  }

  &__progress-track view {
    height: 100%;
    border-radius: inherit;
    background: linear-gradient(90deg, #0069b7, #87b9ff);
  }
}
</style>
