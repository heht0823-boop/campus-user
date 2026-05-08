<template>
  <view class="page-container quick-score">
    <view class="page-header">
      <AppHeader title="一键查分" show-back>
        <template #right>
          <text class="quick-score__more">...</text>
        </template>
      </AppHeader>
    </view>

    <view class="page-body quick-score__body">
      <StateBlock
        v-if="scoreStore.isLoading || scoreStore.error || !scoreStore.personalData"
        :loading="scoreStore.isLoading"
        :error="scoreStore.error"
        :empty="!scoreStore.isLoading && !scoreStore.personalData"
        empty-text="暂无成绩概览"
        @retry="loadScores"
      />

      <template v-else>
        <view class="quick-score__hero">
          <text class="quick-score__hero-label">加权平均分</text>
          <view class="quick-score__gpa">
            <text>{{ scoreStore.personalData.averageGpa }}</text>
            <text class="quick-score__gpa-total">/ 4.0</text>
          </view>
          <view class="quick-score__trend">
            <text>GPA 排名前 {{ scoreStore.personalData.rankingPercent || "-" }}%</text>
          </view>
        </view>

        <view class="quick-score__stats flex-between">
          <view class="quick-score__stat">
            <text class="quick-score__stat-label">排名</text>
            <text class="quick-score__stat-value">前 {{ scoreStore.personalData.rankingPercent }}%</text>
          </view>
          <view class="quick-score__stat">
            <text class="quick-score__stat-label">已修学分</text>
            <text class="quick-score__stat-value quick-score__stat-value--green">{{ scoreStore.personalData.totalCredits }}</text>
          </view>
        </view>

        <view class="quick-score__section flex-between">
          <text>近期成绩</text>
          <text class="quick-score__link" @tap="goList">查看成绩单</text>
        </view>
        <view v-for="item in scoreStore.recentScores" :key="item.id" class="quick-score__item" @tap="openDetail(item)">
          <view class="quick-score__avatar flex-center">
            <text>{{ courseInitial(item.courseName) }}</text>
          </view>
          <view class="quick-score__content">
            <text class="quick-score__name ellipsis">{{ item.courseName }}</text>
            <text class="quick-score__desc ellipsis">{{ item.semester }} · {{ item.credit }} 学分</text>
          </view>
          <view class="quick-score__score">
            <text>{{ item.score }}</text>
            <text>{{ formatDate(item.createTime) }}</text>
          </view>
        </view>
      </template>
    </view>
    <TabShell active="/pages/education/index" />
  </view>
</template>

<script setup>
import { onMounted } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useScoreStore } from "@/store/score";

const scoreStore = useScoreStore();

async function loadScores() {
  try {
    await scoreStore.fetchCheck();
  } catch (error) {}
}

function openDetail(item) {
  scoreStore.detail = item;
  uni.navigateTo({ url: `/pages/score/detail?id=${item.id || item.courseId}` });
}

function goList() {
  uni.navigateTo({ url: "/pages/score/index" });
}

function formatDate(value) {
  const text = String(value || "").slice(5, 10);
  const [month, day] = text.split("-");
  return month && day ? `${Number(month)}月${Number(day)}日` : text;
}

function courseInitial(value) {
  return String(value || "课").slice(0, 1);
}

onMounted(loadScores);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.quick-score {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: #f5f6ff;

  &__body {
    padding: 64rpx 48rpx 54rpx;
  }

  &__more {
    color: $text-secondary;
    font-size: $font-size-lg-rpx;
  }

  &__hero {
    min-height: 316rpx;
    padding: 58rpx 64rpx 44rpx;
    border-radius: 48rpx;
    background:
      linear-gradient(145deg, rgba(255, 255, 255, 0.08), transparent 42%),
      linear-gradient(135deg, #0069b7 0%, #428ff0 100%);
    color: $on_primary;
    box-shadow: 0 28rpx 62rpx rgba(0, 105, 183, 0.18);
  }

  &__hero-label {
    opacity: 0.72;
    font-size: 26rpx;
  }

  &__gpa {
    display: flex;
    align-items: baseline;
    margin-top: 18rpx;
  }

  &__gpa text:first-child {
    font-size: 92rpx;
    font-weight: 300;
    line-height: 1;
  }

  &__gpa-total {
    margin-left: 22rpx;
    opacity: 0.65;
    font-size: 34rpx;
  }

  &__trend {
    display: inline-flex;
    align-items: center;
    margin-top: 36rpx;
    padding: 12rpx 22rpx;
    border-radius: 28rpx;
    background: rgba(89, 221, 105, 0.42);
  }

  &__trend text {
    color: #b9ff74;
    font-size: 24rpx;
    font-weight: 600;
  }

  &__stats {
    margin-top: 78rpx;
  }

  &__stat {
    width: 47%;
    height: 184rpx;
    padding: 44rpx;
    border-radius: 24rpx;
    background: #ffffff;
    box-shadow: 0 14rpx 42rpx rgba(52, 76, 136, 0.04);
  }

  &__stat-label {
    display: block;
    color: #667597;
    font-size: 22rpx;
  }

  &__stat-value {
    display: block;
    margin-top: 18rpx;
    color: #0069b7;
    font-size: 42rpx;
    line-height: 1;
  }

  &__stat-value--green {
    color: #217a0a;
  }

  &__section {
    margin: 80rpx 0 34rpx;
    color: #172852;
    font-size: 32rpx;
    font-weight: $font-weight-medium;
  }

  &__link {
    color: #0069b7;
    font-size: 24rpx;
    font-weight: $font-weight-normal;
  }

  &__item {
    display: flex;
    align-items: center;
    min-height: 136rpx;
    margin-bottom: 28rpx;
    padding: 28rpx 34rpx;
    border-radius: 30rpx;
    background: #e9efff;
  }

  &__avatar {
    flex-shrink: 0;
    width: 88rpx;
    height: 88rpx;
    margin-right: 30rpx;
    border-radius: 20rpx;
    background: #dce7ff;
    color: #172852;
    font-size: 32rpx;
    font-weight: 600;
  }

  &__content {
    flex: 1;
    min-width: 0;
  }

  &__name {
    display: block;
    color: #172852;
    font-size: 28rpx;
    line-height: 1.2;
  }

  &__desc,
  &__score text:last-child {
    color: #53658f;
    font-size: 22rpx;
  }

  &__desc {
    display: block;
    margin-top: 10rpx;
  }

  &__score {
    flex-shrink: 0;
    min-width: 86rpx;
    text-align: right;
  }

  &__score text:first-child {
    display: block;
    color: #0069b7;
    font-size: 38rpx;
    line-height: 1;
  }

  &__score text:last-child {
    display: block;
    margin-top: 10rpx;
  }
}
</style>
