<template>
  <view class="page-container score-detail">
    <view class="page-header">
      <AppHeader title="成绩详情" show-back>
        <template #right>
          <image class="score-detail__share icon-size" src="/static/icons/score-detail-share.png" mode="aspectFit" />
        </template>
      </AppHeader>
    </view>

    <view class="page-body score-detail__body">
      <StateBlock
        v-if="!detail"
        empty
        empty-text="未找到成绩详情"
        @retry="loadDetail"
      />
      <template v-else>
        <text class="score-detail__title">{{ detail.courseName }}</text>
        <view class="score-detail__chips flex-start">
          <text>{{ detail.credit }} 学分</text>
          <text>{{ detail.semester }}</text>
        </view>

        <view class="score-detail__summary flex-between">
          <view class="score-detail__summary-card">
            <text class="score-detail__summary-label">课程绩点</text>
            <view class="score-detail__gpa">
              <text>{{ detail.gpa }}</text>
              <text>/ 4.0</text>
            </view>
            <view class="score-detail__gpa-track">
              <view :style="{ width: `${gpaProgress}%` }"></view>
            </view>
          </view>
          <view class="score-detail__summary-card">
            <text class="score-detail__summary-label">班级排名</text>
            <text class="score-detail__rank">{{ detail.rankingPercent ? `前 ${detail.rankingPercent}%` : detail.classRank || "-" }}</text>
            <text class="score-detail__rank-sub">{{ detail.rankingPercent ? `超越了 ${Math.max(0, 100 - Number(detail.rankingPercent || 0))}% 的同学` : "班级名次" }}</text>
          </view>
        </view>

        <view v-if="hasScoreParts" class="score-detail__section flex-between">
          <text>成绩构成</text>
          <text>详细报告</text>
        </view>
        <view v-if="detail.usualScore != null" class="score-detail__part">
          <view class="score-detail__part-icon flex-center">
            <image class="icon-card" src="/static/icons/score-detail-1.png" mode="aspectFit" />
          </view>
          <view class="score-detail__part-content">
            <text>平时成绩</text>
            <text>{{ detail.usualWeight != null ? `权重 ${detail.usualWeight}%` : "平时表现" }}</text>
          </view>
          <view class="score-detail__part-right">
            <text>{{ detail.usualScore ?? "-" }}</text>
            <text>{{ scoreLevel(detail.usualScore) }}</text>
          </view>
        </view>
        <view v-if="detail.midScore != null" class="score-detail__part">
          <view class="score-detail__part-icon flex-center">
            <image class="icon-card" src="/static/icons/score-detail-2.png" mode="aspectFit" />
          </view>
          <view class="score-detail__part-content">
            <text>期中考试</text>
            <text>{{ detail.midWeight != null ? `权重 ${detail.midWeight}%` : "阶段考核" }}</text>
          </view>
          <view class="score-detail__part-right">
            <text>{{ detail.midScore ?? "-" }}</text>
            <text>{{ scoreLevel(detail.midScore) }}</text>
          </view>
        </view>
        <view v-if="detail.finalScore != null" class="score-detail__part">
          <view class="score-detail__part-icon flex-center score-detail__part-icon--green">
            <image class="icon-card" src="/static/icons/score-detail-3.png" mode="aspectFit" />
          </view>
          <view class="score-detail__part-content">
            <text>期末考试</text>
            <text>{{ detail.finalWeight != null ? `权重 ${detail.finalWeight}%` : "最终考核" }}</text>
          </view>
          <view class="score-detail__part-right">
            <text>{{ detail.finalScore ?? "-" }}</text>
            <text>{{ scoreLevel(detail.finalScore) }}</text>
          </view>
        </view>

        <view v-if="detail.teacherComment" class="score-detail__comment">
          <view class="score-detail__teacher flex-start">
            <view class="score-detail__teacher-avatar flex-center">
              <text>{{ String(detail.teacherName || "师").slice(0, 1) }}</text>
            </view>
            <view>
              <text>{{ detail.teacherName }}</text>
              <text>COURSE INSTRUCTOR</text>
            </view>
          </view>
          <text class="score-detail__comment-title">任课教师评语</text>
          <text class="score-detail__comment-text">{{ detail.teacherComment }}</text>
          <text class="score-detail__watermark">{{ detail.score ?? "-" }}</text>
        </view>
      </template>
    </view>
    <TabShell active="/pages/education/index" />
  </view>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useScoreStore } from "@/store/score";

const scoreStore = useScoreStore();
let scoreId = "";
const detail = computed(() => scoreStore.detail);
const gpaProgress = computed(() => Math.max(0, Math.min(100, Number(detail.value?.gpa || 0) / 4 * 100)));
const hasScoreParts = computed(() => detail.value?.usualScore != null || detail.value?.midScore != null || detail.value?.finalScore != null);

async function loadDetail() {
  try {
    await scoreStore.fetchDetail(scoreId);
  } catch (error) {}
}

onLoad((options) => {
  scoreId = options?.id || "";
});

onMounted(loadDetail);

function scoreLevel(score) {
  const value = Number(score ?? 0);
  if (value >= 95) return "优秀";
  if (value >= 90) return "优秀";
  if (value >= 80) return "良好";
  if (value >= 70) return "中等";
  if (value >= 60) return "及格";
  return "不及格";
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.score-detail {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: 48rpx 40rpx 56rpx;
  }

  &__share {
    display: block;
  }

  &__title {
    display: block;
    color: $text-primary;
    font-size: 56rpx;
    font-weight: 300;
    line-height: 1.16;
  }

  &__chips {
    margin-top: 18rpx;
  }

  &__chips text {
    margin-right: 18rpx;
    padding: 10rpx 24rpx;
    border-radius: 24rpx;
    background: $primary-tint;
    color: $primary;
    font-size: 24rpx;
    line-height: 1;
  }

  &__chips text:last-child {
    background: $tertiary_container;
    color: $success-color;
  }

  &__summary {
    margin-top: 44rpx;
  }

  &__summary-card {
    width: 47%;
    min-height: 244rpx;
    padding: 42rpx;
    border-radius: 28rpx;
    background: #ffffff;
    box-shadow: 0 18rpx 52rpx rgba(52, 76, 136, 0.06);
  }

  &__summary-label,
  &__part-content text:last-child {
    color: $text-secondary;
    font-size: 22rpx;
  }

  &__gpa {
    display: flex;
    align-items: baseline;
    margin-top: 34rpx;
    color: $text-primary;
  }

  &__gpa text:first-child {
    font-size: 54rpx;
    line-height: 1;
  }

  &__gpa text:last-child {
    margin-left: 18rpx;
    color: $text-secondary;
    font-size: 24rpx;
  }

  &__gpa-track {
    height: 10rpx;
    margin-top: 32rpx;
    overflow: hidden;
    border-radius: 8rpx;
    background: $primary-tint;
  }

  &__gpa-track view {
    height: 100%;
    border-radius: inherit;
    background: $primary;
  }

  &__rank {
    display: block;
    margin-top: 32rpx;
    color: $success-color;
    font-size: 50rpx;
    line-height: 1;
  }

  &__rank-sub {
    display: block;
    margin-top: 20rpx;
    color: $text-secondary;
    font-size: 22rpx;
  }

  &__section {
    margin: 34rpx 0 28rpx;
    color: $text-primary;
    font-size: 32rpx;
  }

  &__section text:last-child {
    color: $primary;
    font-size: 24rpx;
  }

  &__part {
    display: flex;
    align-items: center;
    min-height: 164rpx;
    margin-bottom: 24rpx;
    padding: 28rpx 44rpx;
    border-radius: 28rpx;
    background: $primary-tint;
  }

  &__part-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 88rpx;
    height: 88rpx;
    margin-right: 32rpx;
    border-radius: 18rpx;
    background: #ffffff;
  }

  &__part-icon image {
    display: block;
    flex-shrink: 0;
  }

  &__part-content {
    flex: 1;
    min-width: 0;
  }

  &__part-content text:first-child {
    display: block;
    color: $text-primary;
    font-size: 30rpx;
    line-height: 1.25;
  }

  &__part-content text:last-child {
    display: block;
    margin-top: 10rpx;
  }

  &__part-right {
    flex-shrink: 0;
    text-align: right;
  }

  &__part-right text:first-child {
    display: block;
    color: $text-primary;
    font-size: 34rpx;
    line-height: 1;
  }

  &__part-right text:last-child {
    display: block;
    margin-top: 12rpx;
    color: $success-color;
    font-size: 22rpx;
  }

  &__comment {
    position: relative;
    margin-top: 42rpx;
    padding: 48rpx;
    border-radius: 28rpx;
    background: #ffffff;
    box-shadow: 0 18rpx 52rpx rgba(52, 76, 136, 0.06);
    overflow: hidden;
  }

  &__teacher {
    position: relative;
    z-index: 1;
    margin-bottom: 34rpx;
  }

  &__teacher-avatar {
    flex-shrink: 0;
    width: 72rpx;
    height: 72rpx;
    margin-right: 24rpx;
    border-radius: 18rpx;
    background: $primary-tint;
    color: $text-primary;
    font-size: 26rpx;
  }

  &__teacher view text:first-child {
    display: block;
    color: $text-primary;
    font-size: 26rpx;
    line-height: 1.25;
  }

  &__teacher view text:last-child {
    display: block;
    margin-top: 8rpx;
    color: $text-secondary;
    font-size: 18rpx;
    letter-spacing: 2rpx;
  }

  &__comment-title {
    position: relative;
    z-index: 1;
    display: block;
    margin-bottom: 26rpx;
    color: $primary;
    font-size: 28rpx;
    line-height: 1.45;
  }

  &__comment-text {
    position: relative;
    z-index: 1;
    color: $text-secondary;
    font-size: 26rpx;
    line-height: 1.78;
  }

  &__watermark {
    position: absolute;
    right: 28rpx;
    top: 18rpx;
    color: #f0f2f8;
    font-size: 150rpx;
    font-weight: $font-weight-bold;
    line-height: 1;
  }

  &__next {
    margin-top: 62rpx;
    padding: 42rpx 48rpx;
    border-radius: 32rpx;
    background: $primary;
    color: #ffffff;
    box-shadow: 0 18rpx 42rpx rgba(0, 105, 183, 0.24);
  }

  &__next > view:first-child text:first-child {
    display: block;
    font-size: 32rpx;
  }

  &__next > view:first-child text:nth-child(2) {
    display: block;
    margin-top: 12rpx;
    color: $primary-tint;
    font-size: 24rpx;
  }

  &__next > view:first-child view {
    display: inline-flex;
    margin-top: 14rpx;
    padding: 10rpx 18rpx;
    border-radius: 8rpx;
    background: rgba(255, 255, 255, 0.16);
    color: $primary-tint;
    font-size: 22rpx;
  }

  &__next-arrow {
    flex-shrink: 0;
    width: 88rpx;
    height: 88rpx;
    border-radius: $radius-full;
    background: #ffffff;
  }

  &__next-arrow text {
    color: $primary;
    font-size: 42rpx;
    line-height: 1;
  }
}
</style>
