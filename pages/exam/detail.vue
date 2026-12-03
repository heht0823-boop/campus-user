<template>
  <view class="page-container exam-detail">
    <view class="page-header">
      <AppHeader title="考试详情" show-back />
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
        <view class="exam-detail__subtitle flex-start">
          <image class="icon-card" src="/static/icons/exam-detail-teacher.png" mode="aspectFit" />
          <text v-if="detail.courseCode">{{ detail.courseCode }}</text>
          <text v-if="detail.courseCode && detail.teacherName">·</text>
          <text>{{ detail.teacherName || "监考老师待定" }}</text>
        </view>

        <view class="exam-detail__date flex-between">
          <view>
            <text class="exam-detail__label">日期</text>
            <text class="exam-detail__date-value">{{ formatFullDate(detail.examDate) }}</text>
          </view>
          <view class="exam-detail__date-icon flex-center">
            <image class="icon-size" src="/static/icons/exam-detail-date.png" mode="aspectFit" />
          </view>
        </view>

        <view class="exam-detail__grid flex-between">
          <view class="exam-detail__grid-card">
            <image class="icon-card" src="/static/icons/exam-detail-time.png" mode="aspectFit" />
            <text class="exam-detail__label">时间</text>
            <text class="exam-detail__value">{{ detail.examTime }}</text>
          </view>
          <view v-if="detail.duration" class="exam-detail__grid-card">
            <image class="icon-card" src="/static/icons/exam-detail-length.png" mode="aspectFit" />
            <text class="exam-detail__label">时长</text>
            <text class="exam-detail__value">{{ detail.duration }} 分钟</text>
          </view>
        </view>

        <view class="exam-detail__place flex-between">
          <view>
            <text class="exam-detail__label">地点</text>
            <text class="exam-detail__place-main">{{ detail.building || detail.location }}</text>
            <text class="exam-detail__place-sub">{{ detail.room || detail.campus || "" }}</text>
            <text v-if="detail.campus && detail.room" class="exam-detail__place-sub">{{ detail.campus }}</text>
          </view>
          <view class="exam-detail__seat">
            <text class="exam-detail__label">座位</text>
            <text>{{ detail.seat || "待公布" }}</text>
          </view>
        </view>

        <view v-if="examRules.length" class="exam-detail__rules">
          <view class="exam-detail__rules-title flex-start">
            <image class="icon-card" src="/static/icons/exam-detail-notice.png" mode="aspectFit" />
            <text>考场规则</text>
          </view>
          <view v-for="rule in examRules" :key="rule" class="exam-detail__rule flex-start">
            <text></text>
            <text>{{ rule }}</text>
          </view>
        </view>

        <button v-if="detail.mapImage" class="exam-detail__map-btn" @tap="openMap">
          <image class="icon-card" src="/static/icons/exam-detail-map.png" mode="aspectFit" />
          <text>查看考场地图</text>
        </button>

        <view v-if="detail.mapImage" class="exam-detail__map-preview">
          <image :src="detail.mapImage" mode="aspectFill" />
          <view class="exam-detail__map-cover flex-col-center">
            <text>CAMPUS</text>
            <view>走廊入口 A · 4 层</view>
          </view>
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
const examRules = computed(() => (Array.isArray(detail.value?.rules) ? detail.value.rules : []));

async function loadDetail() {
  try {
    await educationStore.fetchExamDetail(examId);
  } catch (error) {}
}

onLoad((options) => {
  examId = options?.id || "";
});

onMounted(loadDetail);

function formatFullDate(value) {
  const [year, month, day] = String(value || "").split("-");
  if (!year || !month || !day) return value || "";
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  const weekdays = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
  return `${Number(month)}月${Number(day)}日，${weekdays[date.getDay()]}`;
}

function openMap() {
  if (!detail.value?.mapImage) return;
  uni.previewImage({ urls: [detail.value.mapImage], current: detail.value.mapImage });
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.exam-detail {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: 38rpx 44rpx 56rpx;
  }

  &__more {
    color: $text-primary;
    font-size: 32rpx;
    line-height: 1;
  }

  &__tag {
    display: inline-flex;
    align-items: center;
    height: 42rpx;
    padding: 0 22rpx;
    border-radius: 22rpx;
    background: $primary-tint;
    color: $primary;
    font-size: 22rpx;
  }

  &__title {
    display: block;
    margin-top: 30rpx;
    color: $text-primary;
    font-size: 56rpx;
    font-weight: 300;
    line-height: 1.12;
  }

  &__subtitle {
    margin-top: 18rpx;
    color: $text-secondary;
    font-size: 26rpx;
  }

  &__subtitle image {
    flex-shrink: 0;
    margin-right: 10rpx;
  }

  &__subtitle text {
    margin-right: 10rpx;
  }

  &__date,
  &__grid-card,
  &__place {
    margin-top: 30rpx;
    padding: 44rpx 48rpx;
    border-radius: 22rpx;
    background: #ffffff;
  }

  &__label {
    display: block;
    color: $text-secondary;
    font-size: 22rpx;
    line-height: 1.2;
  }

  &__date-value,
  &__value,
  &__place-main {
    display: block;
    margin-top: 18rpx;
    color: $text-primary;
    font-size: 30rpx;
    line-height: 1.36;
  }

  &__date-icon {
    flex-shrink: 0;
    width: 96rpx;
    height: 96rpx;
    border-radius: $radius-full;
    background: $primary-tint;
  }

  &__date-icon image,
  &__grid-card image,
  &__rules-title image,
  &__map-btn image {
    display: block;
    flex-shrink: 0;
  }

  &__grid-card {
    width: 47%;
    min-height: 224rpx;
    background: $primary-tint;
  }

  &__grid-card image {
    margin-bottom: 26rpx;
  }

  &__place {
    align-items: stretch;
    background: $primary-tint;
  }

  &__place > view:first-child {
    flex: 1;
    min-width: 0;
  }

  &__place-sub {
    display: block;
    margin-top: 6rpx;
    color: $text-secondary;
    font-size: 26rpx;
    line-height: 1.4;
  }

  &__seat {
    align-self: center;
    flex-shrink: 0;
    width: 272rpx;
    padding: 28rpx 32rpx;
    border-radius: 12rpx;
    background: #ffffff;
  }

  &__seat text:last-child {
    display: block;
    margin-top: 12rpx;
    color: $primary;
    font-size: 30rpx;
    line-height: 1.32;
  }

  &__rules {
    position: relative;
    overflow: hidden;
    margin-top: 32rpx;
    padding: 54rpx 58rpx;
    border-radius: 12rpx;
    background: $tertiary_container;
  }

  &__rules::after {
    content: "";
    position: absolute;
    top: -10rpx;
    right: -22rpx;
    width: 144rpx;
    height: 144rpx;
    border: 18rpx solid rgba(56, 134, 37, 0.12);
    border-left: 0;
    border-bottom: 0;
    transform: rotate(45deg);
  }

  &__rules-title {
    margin-bottom: 38rpx;
    color: $success-color;
    font-size: 32rpx;
  }

  &__rules-title image {
    margin-right: 18rpx;
  }

  &__rule {
    align-items: flex-start;
    margin-top: 28rpx;
  }

  &__rule > text:first-child {
    flex-shrink: 0;
    width: 10rpx;
    height: 10rpx;
    margin-top: 15rpx;
    margin-right: 22rpx;
    border-radius: $radius-full;
    background: $success-color;
  }

  &__rule > text:last-child {
    flex: 1;
    min-width: 0;
    color: $success-color;
    font-size: 26rpx;
    line-height: 1.65;
  }

  &__map-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 96rpx;
    margin-top: 78rpx;
    padding: 0;
    border-radius: 18rpx;
    background: $gradient-primary;
    color: #ffffff;
    font-size: 28rpx;
    box-shadow: 0 16rpx 36rpx rgba(0, 105, 183, 0.22);
  }

  &__map-btn image {
    margin-right: 16rpx;
    filter: brightness(0) invert(1);
  }

  &__map-preview {
    position: relative;
    height: 156rpx;
    margin-top: 32rpx;
    overflow: hidden;
    border-radius: 12rpx;
    background: $text-placeholder;
  }

  &__map-preview image {
    display: block;
    width: 100%;
    height: 100%;
    opacity: 0.46;
  }

  &__map-cover {
    position: absolute;
    inset: 0;
    color: #ffffff;
  }

  &__map-cover > text {
    font-size: 30rpx;
    font-weight: 700;
    letter-spacing: 0;
  }

  &__map-cover view {
    margin-top: 10rpx;
    padding: 8rpx 26rpx;
    border-radius: 22rpx;
    background: #ffffff;
    color: $text-secondary;
    font-size: 22rpx;
  }
}
</style>
