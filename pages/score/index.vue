<template>
  <view class="page-container score-page">
    <view class="page-header">
      <AppHeader title="学术工坊" show-back>
        <template #right>
          <image v-if="userStore.detail?.avatar" class="score-page__avatar" :src="userStore.detail.avatar" mode="aspectFill" />
        </template>
      </AppHeader>
    </view>

    <view class="page-body score-page__body">
      <text class="score-page__title">分数查询</text>

      <scroll-view v-if="scoreStore.semesters.length" class="score-page__term-scroll" scroll-x>
        <view class="score-page__terms flex">
          <view
            v-for="semester in scoreStore.semesters"
            :key="semester"
            class="score-page__term"
            :class="{ 'score-page__term--active': scoreStore.activeSemester === semester }"
            @tap="scoreStore.activeSemester = semester"
          >
            <text>{{ semester }}</text>
          </view>
        </view>
      </scroll-view>

      <StateBlock
        v-if="scoreStore.isLoading || scoreStore.error || !scoreStore.semesterScores.length"
        :loading="scoreStore.isLoading"
        :error="scoreStore.error"
        :empty="!scoreStore.isLoading && !scoreStore.semesterScores.length"
        empty-text="暂无成绩"
        @retry="loadScores"
      />

      <view v-else class="score-page__list">
        <view v-for="item in scoreStore.semesterScores" :key="item.id" class="score-page__card" @tap="openDetail(item)">
          <view class="score-page__card-head flex-between">
            <view class="score-page__course">
              <text class="score-page__badge">{{ item.courseTypeName }}</text>
              <text class="score-page__name ellipsis">{{ item.courseName }}</text>
            </view>
            <view class="score-page__score flex-col-center">
              <text class="score-page__score-num">{{ item.score }}</text>
              <text class="score-page__score-label">得分</text>
            </view>
          </view>
          <view class="score-page__stats flex-start">
            <view class="score-page__stat">
              <text class="score-page__stat-label">绩点</text>
              <text class="score-page__stat-value">{{ item.gpa }}</text>
            </view>
            <view class="score-page__stat">
              <text class="score-page__stat-label">学分</text>
              <text class="score-page__stat-value">{{ item.credit }}</text>
            </view>
            <view class="score-page__stat">
              <text class="score-page__stat-label">成绩</text>
              <text class="score-page__stat-value">{{ item.grade }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { onMounted } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useScoreStore } from "@/store/score";
import { useUserStore } from "@/store/user";

const scoreStore = useScoreStore();
const userStore = useUserStore();

async function loadScores() {
  try {
    await Promise.all([scoreStore.fetchCheck(), scoreStore.fetchList({ page: 1, pageSize: 20 }), userStore.fetchProfile()]);
  } catch (error) {}
}

function openDetail(item) {
  scoreStore.detail = item;
  uni.navigateTo({ url: `/pages/score/detail?id=${item.id || item.courseId}` });
}

onMounted(loadScores);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.score-page {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: 0 $spacing-32 $spacing-64;
  }

  &__avatar {
    width: 64rpx;
    height: 64rpx;
    border-radius: $radius-full;
    background: $surface_container;
  }

  &__title {
    display: block;
    margin: $spacing-8 0 $spacing-32;
    font-family: $font-family-display;
    font-size: $font-size-4xl-rpx;
    color: $text-primary;
  }

  &__term-scroll {
    width: 100%;
    margin-bottom: $spacing-40;
    white-space: nowrap;
  }

  &__terms {
    display: inline-flex;
    white-space: nowrap;
  }

  &__term {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 212rpx;
    height: 88rpx;
    margin-right: $spacing-24;
    padding: 0 $spacing-28;
    border-radius: 44rpx;
    background: $surface_container_low;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__term--active {
    background: linear-gradient(135deg, $primary, #0b83cf);
    color: $on_primary;
    box-shadow: $shadow-md;
  }

  &__card {
    margin-bottom: $spacing-40;
    padding: $spacing-40 $spacing-48;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__course {
    flex: 1;
    min-width: 0;
    padding-right: $spacing-24;
  }

  &__badge {
    display: inline-block;
    padding: $spacing-4 $spacing-16;
    margin-bottom: $spacing-12;
    border-radius: $radius-md;
    background: $bg-info;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__name {
    display: block;
    color: $text-primary;
    font-size: $font-size-xl-rpx;
    font-weight: $font-weight-medium;
  }

  &__score {
    width: 96rpx;
  }

  &__score-num {
    color: #0073cc;
    font-size: $font-size-3xl-rpx;
  }

  &__score-label {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__stats {
    margin-top: $spacing-32;
    padding-top: $spacing-28;
    background: linear-gradient(to bottom, rgba(230, 233, 255, 0.8), rgba(230, 233, 255, 0));
  }

  &__stat {
    width: 96rpx;
    margin-right: $spacing-40;
  }

  &__stat-label {
    display: block;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__stat-value {
    display: block;
    margin-top: $spacing-8;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }
}
</style>
