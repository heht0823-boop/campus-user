<template>
  <view class="page-container score-page">
    <view class="page-header">
      <AppHeader title="学术工坊" show-back>
        <template #right>
          <image
            v-if="userAvatar"
            class="score-page__avatar"
            :src="userAvatar"
            mode="aspectFill"
          />
        </template>
      </AppHeader>
    </view>

    <view class="page-body score-page__body">
      <text class="score-page__title">分数查询</text>

      <scroll-view class="score-page__term-scroll" scroll-x>
        <view class="score-page__terms flex">
          <view
            v-for="semester in displaySemesters"
            :key="semester"
            class="score-page__term"
            :class="{ 'score-page__term--active': activeSemester === semester }"
            @tap="selectSemester(semester)"
          >
            <text>{{ semester }}</text>
          </view>
        </view>
      </scroll-view>

      <StateBlock
        v-if="scoreStore.isLoading || scoreStore.error"
        :loading="scoreStore.isLoading"
        :error="scoreStore.error"
        :empty="false"
        empty-text="暂无成绩"
        @retry="loadScores"
      />

      <VirtualList
        v-else-if="displayScores.length"
        :list="displayScores"
        :item-h="130"
        :height="'calc(100vh - 420rpx)'"
        :loading="scoreStore.isLoading"
        :total="scoreStore.total"
        :page-size="scoreStore.size || 20"
        @loadmore="loadMore"
      >
        <template #default="{ item }">
          <view class="score-page__card" @tap="openDetail(item)">
            <view class="score-page__card-head flex-between">
              <view class="score-page__course">
                <text class="score-page__badge">{{
                  item.semester || "成绩记录"
                }}</text>
                <text class="score-page__name ellipsis">{{
                  item.courseName
                }}</text>
              </view>
              <view class="score-page__score flex-col-center">
                <text class="score-page__score-num">{{ item.score }}</text>
                <text class="score-page__score-label">得分</text>
              </view>
            </view>
            <view class="score-page__stats">
              <view class="score-page__stat">
                <text class="score-page__stat-label">绩点</text>
                <text class="score-page__stat-value">{{ item.gpa }}</text>
              </view>
              <view class="score-page__stat">
                <text class="score-page__stat-label">学分</text>
                <text class="score-page__stat-value">{{ item.credit }}</text>
              </view>
              <view class="score-page__stat">
                <text class="score-page__stat-label">排名</text>
                <text class="score-page__stat-value">{{
                  item.classRank || "-"
                }}</text>
              </view>
            </view>
          </view>
        </template>
      </VirtualList>

      <view v-else class="score-page__empty">
        <view class="score-page__empty-icon flex-center">
          <image src="/static/icons/course_score.png" mode="aspectFit" />
        </view>
        <text class="score-page__empty-title">暂无成绩数据</text>
        <text class="score-page__empty-desc"
          >当前学期还没有接口返回的成绩，成绩发布后会显示在这里。</text
        >
        <button @tap="loadScores">刷新成绩</button>
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import VirtualList from "@/components/VirtualList.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useScoreStore } from "@/store/score";
import { useUserStore } from "@/store/user";

const scoreStore = useScoreStore();
const userStore = useUserStore();
const userAvatar = computed(() => userStore.detail?.avatar || "");
const displaySemesters = computed(() => scoreStore.semesters);
const activeSemester = computed(
  () => scoreStore.activeSemester || displaySemesters.value[0],
);
const displayScores = computed(() => {
  if (!scoreStore.list.length && scoreStore.recentScores.length)
    return scoreStore.recentScores;
  return scoreStore.semesterScores;
});

async function loadScores(page = 1) {
  try {
    await Promise.all([
      scoreStore.fetchCheck(),
      scoreStore.fetchList({ page, pageSize: scoreStore.size || 20 }),
      userStore.fetchProfile(),
    ]);
  } catch (error) {}
}

function loadMore() {
  const nextPage = scoreStore.page + 1;
  loadScores(nextPage);
}

function openDetail(item) {
  scoreStore.detail = item;
  uni.navigateTo({ url: `/pages/score/detail?id=${item.id || item.courseId}` });
}

function selectSemester(semester) {
  scoreStore.activeSemester = semester;
}

onMounted(loadScores);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.score-page {
  min-height: 100vh;
  background: #f5f7ff;

  &__body {
    padding: 0 $spacing-24 $spacing-64;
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
    background: $primary;
    color: $on_primary;
  }

  &__card {
    margin: 0 0 $spacing-24;
    padding: $spacing-24;
    border-radius: $radius-2xl;
    background: $surface;
    box-shadow: $shadow-sm;
  }

  &__card-head {
    margin-bottom: $spacing-20;
  }

  &__course {
    flex: 1;
    min-width: 0;
  }

  &__badge {
    display: inline-block;
    padding: 4rpx 16rpx;
    margin-bottom: 8rpx;
    border-radius: 12rpx;
    background: $surface_container_high;
    color: $text-secondary;
    font-size: 20rpx;
  }

  &__name {
    display: block;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__score {
    align-items: center;
    padding: 8rpx 20rpx;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__score-num {
    color: $primary;
    font-size: $font-size-2xl-rpx;
    font-weight: 700;
  }

  &__score-label {
    color: $text-secondary;
    font-size: 20rpx;
  }

  &__stats {
    display: flex;
    justify-content: space-around;
  }

  &__stat {
    text-align: center;
  }

  &__stat-label {
    display: block;
    color: $text-secondary;
    font-size: 22rpx;
    margin-bottom: 4rpx;
  }

  &__stat-value {
    color: $text-primary;
    font-size: $font-size-sm-rpx;
    font-weight: 600;
  }

  &__empty {
    text-align: center;
    padding: 120rpx 0;
  }

  &__empty-icon {
    width: 160rpx;
    height: 160rpx;
    margin: 0 auto 32rpx;
    border-radius: $radius-full;
    background: $surface_container_low;
  }

  &__empty-icon image {
    width: 72rpx;
    height: 72rpx;
  }

  &__empty-title {
    display: block;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    font-weight: 600;
  }

  &__empty-desc {
    display: block;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    margin: 12rpx 0 32rpx;
  }
}
</style>
