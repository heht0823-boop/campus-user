<template>
  <view class="page-container quick-score">
    <view class="page-header">
      <AppHeader title="一键查分" show-back>
        <template #right>
          <image class="quick-score__avatar" src="http://default.png" mode="aspectFill" />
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
          <image class="quick-score__icon" src="http://default.png" mode="aspectFit" />
          <view class="quick-score__content">
            <text class="quick-score__name ellipsis">{{ item.courseName }}</text>
            <text class="quick-score__desc">{{ item.semester }}</text>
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
  return value ? String(value).slice(5, 10) : "";
}

onMounted(loadScores);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.quick-score {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: $spacing-32 $spacing-40;
  }

  &__avatar {
    width: 64rpx;
    height: 64rpx;
    border-radius: $radius-full;
  }

  &__hero {
    padding: $spacing-56;
    border-radius: $radius-2xl;
    background: linear-gradient(135deg, #0d73c2, $primary_container);
    color: $on_primary;
    box-shadow: $shadow-md;
  }

  &__hero-label {
    opacity: 0.72;
    font-size: $font-size-sm-rpx;
  }

  &__gpa {
    margin-top: $spacing-20;
  }

  &__gpa text:first-child {
    font-size: 88rpx;
  }

  &__gpa-total {
    margin-left: $spacing-16;
    opacity: 0.65;
    font-size: $font-size-xl-rpx;
  }

  &__stats {
    margin-top: $spacing-56;
  }

  &__stat {
    width: 47%;
    padding: $spacing-40;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__stat-label {
    display: block;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__stat-value {
    display: block;
    margin-top: $spacing-16;
    color: $primary;
    font-size: $font-size-2xl-rpx;
  }

  &__stat-value--green {
    color: $tertiary;
  }

  &__section {
    margin: $spacing-64 0 $spacing-24;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    font-weight: $font-weight-medium;
  }

  &__link {
    color: $primary;
    font-size: $font-size-sm-rpx;
    font-weight: $font-weight-normal;
  }

  &__item {
    display: flex;
    align-items: center;
    min-height: 128rpx;
    margin-bottom: $spacing-24;
    padding: $spacing-24;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__icon {
    width: 80rpx;
    height: 80rpx;
    margin-right: $spacing-24;
    border-radius: $radius-lg;
    background: $surface_container_high;
  }

  &__content {
    flex: 1;
    min-width: 0;
  }

  &__name {
    display: block;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__desc,
  &__score text:last-child {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__score {
    text-align: right;
  }

  &__score text:first-child {
    display: block;
    color: $primary;
    font-size: $font-size-xl-rpx;
  }
}
</style>
