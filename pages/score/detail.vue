<template>
  <view class="page-container score-detail">
    <view class="page-header">
      <AppHeader title="成绩详情" show-back>
        <template #right>
          <text class="score-detail__share">⌯</text>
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
          <text>{{ detail.courseTypeName }}</text>
        </view>

        <view class="score-detail__summary flex-between">
          <view class="score-detail__summary-card">
            <text class="score-detail__summary-label">课程绩点</text>
            <text class="score-detail__summary-value">{{ detail.gpa }} <text>/ 4.0</text></text>
          </view>
          <view class="score-detail__summary-card">
            <text class="score-detail__summary-label">班级排名</text>
            <text class="score-detail__summary-value">{{ detail.classRank || "-" }}</text>
          </view>
        </view>

        <text class="score-detail__section">成绩构成</text>
        <view class="score-detail__part">
          <image src="http://default.png" mode="aspectFit" />
          <view class="score-detail__part-content">
            <text>平时成绩</text>
            <text>权重 {{ detail.usualWeight || "-" }}%</text>
          </view>
          <text class="score-detail__part-score">{{ detail.usualScore || "-" }}</text>
        </view>
        <view class="score-detail__part">
          <image src="http://default.png" mode="aspectFit" />
          <view class="score-detail__part-content">
            <text>期中考试</text>
            <text>权重 {{ detail.midWeight || "-" }}%</text>
          </view>
          <text class="score-detail__part-score">{{ detail.midScore || "-" }}</text>
        </view>
        <view class="score-detail__part">
          <image src="http://default.png" mode="aspectFit" />
          <view class="score-detail__part-content">
            <text>期末考试</text>
            <text>权重 {{ detail.finalWeight || "-" }}%</text>
          </view>
          <text class="score-detail__part-score">{{ detail.finalScore || "-" }}</text>
        </view>

        <view v-if="detail.teacherComment" class="score-detail__comment">
          <text class="score-detail__comment-title">教师评语</text>
          <text class="score-detail__comment-text">{{ detail.teacherComment }}</text>
          <text class="score-detail__watermark">{{ detail.score }}</text>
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

async function loadDetail() {
  if (scoreStore.detail) return;
  try {
    await scoreStore.fetchList({ page: 1, pageSize: 50 });
    scoreStore.detail = scoreStore.list.find((item) => String(item.id) === String(scoreId)) || null;
  } catch (error) {}
}

onLoad((options) => {
  scoreId = options?.id || "";
});

onMounted(loadDetail);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.score-detail {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: $spacing-40;
  }

  &__share {
    color: $text-primary;
    font-size: $font-size-xl-rpx;
  }

  &__title {
    display: block;
    color: $text-primary;
    font-size: $font-size-4xl-rpx;
    line-height: 1.2;
  }

  &__chips {
    margin-top: $spacing-20;
  }

  &__chips text {
    margin-right: $spacing-16;
    padding: $spacing-8 $spacing-24;
    border-radius: $radius-xl;
    background: $bg-info;
    color: $primary;
    font-size: $font-size-sm-rpx;
  }

  &__summary {
    margin-top: $spacing-40;
  }

  &__summary-card {
    width: 47%;
    padding: $spacing-40;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__summary-label,
  &__part-content text:last-child {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__summary-value {
    display: block;
    margin-top: $spacing-20;
    color: $text-primary;
    font-size: $font-size-3xl-rpx;
  }

  &__summary-value text {
    color: $text-secondary;
    font-size: $font-size-base-rpx;
  }

  &__section {
    display: block;
    margin: $spacing-40 0 $spacing-24;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__part {
    display: flex;
    align-items: center;
    min-height: 136rpx;
    margin-bottom: $spacing-24;
    padding: $spacing-28;
    border-radius: $radius-2xl;
    background: $surface_container_low;
  }

  &__part image {
    width: 88rpx;
    height: 88rpx;
    margin-right: $spacing-24;
    border-radius: $radius-lg;
    background: $surface_container_lowest;
  }

  &__part-content {
    flex: 1;
  }

  &__part-content text:first-child {
    display: block;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__part-score {
    color: $primary;
    font-size: $font-size-xl-rpx;
  }

  &__comment {
    position: relative;
    margin-top: $spacing-40;
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
    overflow: hidden;
  }

  &__comment-title {
    display: block;
    color: $text-primary;
    font-size: $font-size-base-rpx;
    margin-bottom: $spacing-20;
  }

  &__comment-text {
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.7;
  }

  &__watermark {
    position: absolute;
    right: $spacing-32;
    top: $spacing-24;
    color: rgba(29, 46, 81, 0.06);
    font-size: 100rpx;
    font-weight: $font-weight-bold;
  }
}
</style>
