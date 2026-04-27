<template>
  <view class="page-container exam-page">
    <view class="page-header">
      <AppHeader title="考试安排" show-back>
        <template #right>
          <image class="exam-page__avatar" src="http://default.png" mode="aspectFill" />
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
        v-if="educationStore.isLoading || educationStore.error || !educationStore.exams.length"
        :loading="educationStore.isLoading"
        :error="educationStore.error"
        :empty="!educationStore.isLoading && !educationStore.exams.length"
        empty-text="暂无考试安排"
        @retry="loadExams"
      />

      <view v-else class="exam-page__list">
        <view v-for="item in educationStore.exams" :key="item.id" class="exam-page__card" @tap="openDetail(item)">
          <view class="exam-page__card-top flex-between">
            <text class="exam-page__badge">{{ item.status === "ended" ? "已结束" : "即将进行" }}</text>
            <text class="exam-page__mark">♡</text>
          </view>
          <text class="exam-page__title ellipsis">{{ item.courseName }}</text>
          <view class="exam-page__meta flex-wrap">
            <view class="exam-page__meta-item">
              <text class="exam-page__meta-label">时间</text>
              <text class="exam-page__meta-value">{{ item.examTime }}</text>
            </view>
            <view class="exam-page__meta-item">
              <text class="exam-page__meta-label">教室</text>
              <text class="exam-page__meta-value">{{ item.location }}</text>
            </view>
            <view class="exam-page__meta-item">
              <text class="exam-page__meta-label">座位</text>
              <text class="exam-page__meta-value">{{ item.seat || "-" }}</text>
            </view>
            <view class="exam-page__meta-item">
              <text class="exam-page__meta-label">日期</text>
              <text class="exam-page__meta-value">{{ item.examDate }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>
    <TabShell active="/pages/education/index" />
  </view>
</template>

<script setup>
import { onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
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

async function loadExams() {
  try {
    await educationStore.fetchExams({ filterType: filterType.value, page: 1, pageSize: 20 });
  } catch (error) {}
}

function switchFilter(value) {
  filterType.value = value;
  loadExams();
}

function openDetail(item) {
  educationStore.examDetail = item;
  uni.navigateTo({ url: `/pages/exam/detail?id=${item.id}` });
}

onMounted(loadExams);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.exam-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: $spacing-24 $spacing-40 $spacing-48;
  }

  &__avatar {
    width: 64rpx;
    height: 64rpx;
    border-radius: $radius-full;
  }

  &__seg {
    height: 96rpx;
    margin-bottom: $spacing-56;
    padding: $spacing-12;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__seg-item {
    width: 33.33%;
    height: 72rpx;
    border-radius: $radius-lg;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 72rpx;
    text-align: center;
  }

  &__seg-item--active {
    background: $surface_container_lowest;
    color: $primary;
    box-shadow: $shadow-sm;
  }

  &__card {
    margin-bottom: $spacing-48;
    padding: $spacing-48;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__badge {
    padding: $spacing-8 $spacing-24;
    border-radius: $radius-xl;
    background: $bg-success;
    color: $tertiary;
    font-size: $font-size-xs-rpx;
  }

  &__mark {
    color: $primary_container;
    font-size: $font-size-lg-rpx;
  }

  &__title {
    display: block;
    margin-top: $spacing-32;
    color: $text-primary;
    font-size: $font-size-xl-rpx;
    font-weight: $font-weight-medium;
  }

  &__meta {
    margin-top: $spacing-32;
  }

  &__meta-item {
    width: 50%;
    margin-bottom: $spacing-28;
  }

  &__meta-label {
    display: block;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__meta-value {
    display: block;
    margin-top: $spacing-6;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }
}
</style>
