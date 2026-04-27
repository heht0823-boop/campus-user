<template>
  <view class="page-container exam-detail">
    <view class="page-header">
      <AppHeader title="考试详情" show-back>
        <template #right>
          <text class="exam-detail__more">...</text>
        </template>
      </AppHeader>
    </view>

    <view class="page-body exam-detail__body">
      <StateBlock
        v-if="educationStore.isLoading || educationStore.error || !detail"
        :loading="educationStore.isLoading"
        :error="educationStore.error"
        :empty="!educationStore.isLoading && !detail"
        empty-text="未找到考试详情"
        @retry="loadDetail"
      />

      <template v-else>
        <text class="exam-detail__tag">{{ detail.status === "ended" ? "已结束" : "期末考试" }}</text>
        <text class="exam-detail__title">{{ detail.courseName }}</text>
        <text class="exam-detail__subtitle">课程编号 {{ detail.courseId }}</text>

        <view class="exam-detail__date flex-between">
          <view>
            <text class="exam-detail__label">日期</text>
            <text class="exam-detail__date-value">{{ detail.examDate }}</text>
          </view>
          <view class="exam-detail__date-icon flex-center">▣</view>
        </view>

        <view class="exam-detail__grid flex-between">
          <view class="exam-detail__grid-card">
            <text class="exam-detail__label">时间</text>
            <text class="exam-detail__value">{{ detail.examTime }}</text>
          </view>
          <view class="exam-detail__grid-card">
            <text class="exam-detail__label">座位</text>
            <text class="exam-detail__value">{{ detail.seat || "-" }}</text>
          </view>
        </view>

        <view class="exam-detail__place">
          <text class="exam-detail__label">地点</text>
          <text class="exam-detail__place-main">{{ detail.location }}</text>
        </view>

        <view v-if="detail.rules?.length" class="exam-detail__rules">
          <text class="exam-detail__rules-title">考场规则</text>
          <text v-for="rule in detail.rules" :key="rule" class="exam-detail__rule">{{ rule }}</text>
        </view>
      </template>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useEducationStore } from "@/store/education";

const educationStore = useEducationStore();
let examId = "";
const detail = computed(() => educationStore.examDetail);

async function loadDetail() {
  try {
    await educationStore.fetchExamDetail(examId);
  } catch (error) {}
}

onLoad((options) => {
  examId = options?.id || "";
});

onMounted(loadDetail);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.exam-detail {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-56;
  }

  &__more {
    color: $text-secondary;
    font-size: $font-size-lg-rpx;
  }

  &__tag {
    padding: $spacing-8 $spacing-20;
    border-radius: $radius-xl;
    background: $bg-info;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__title {
    display: block;
    margin-top: $spacing-28;
    color: $text-primary;
    font-size: $font-size-4xl-rpx;
    line-height: 1.2;
  }

  &__subtitle {
    display: block;
    margin-top: $spacing-16;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__date,
  &__grid-card,
  &__place {
    margin-top: $spacing-40;
    padding: $spacing-40;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
  }

  &__label {
    display: block;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__date-value,
  &__value,
  &__place-main {
    display: block;
    margin-top: $spacing-16;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__date-icon {
    width: 88rpx;
    height: 88rpx;
    border-radius: $radius-full;
    background: $bg-info;
    color: $primary;
  }

  &__grid-card {
    width: 47%;
  }

  &__place {
    background: $surface_container_low;
  }

  &__rules {
    margin-top: $spacing-40;
    padding: $spacing-40;
    border-radius: $radius-xl;
    background: $bg-success;
  }

  &__rules-title {
    display: block;
    margin-bottom: $spacing-24;
    color: $tertiary;
    font-size: $font-size-lg-rpx;
  }

  &__rule {
    display: block;
    margin-top: $spacing-16;
    color: $tertiary;
    font-size: $font-size-sm-rpx;
    line-height: 1.6;
  }
}
</style>
