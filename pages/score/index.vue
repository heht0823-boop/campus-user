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

      <view v-else-if="displayScores.length" class="score-page__list">
        <view
          v-for="item in displayScores"
          :key="item.id"
          class="score-page__card"
          @tap="openDetail(item)"
        >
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
        <LoadMore
          :loading="scoreStore.isLoading"
          :has-more="scoreStore.list.length < scoreStore.total"
          :total="scoreStore.total"
          :current-length="scoreStore.list.length"
          @loadmore="loadMore"
        />
      </view>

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
import LoadMore from "@/components/LoadMore.vue";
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
    background: linear-gradient(135deg, $primary, #0b83cf);
    color: $on_primary;
    box-shadow: $shadow-md;
  }

  &__card {
    margin-bottom: 38rpx;
    padding: 42rpx 46rpx 46rpx;
    border-radius: 48rpx;
    background: #ffffff;
    box-shadow: 0 22rpx 60rpx rgba(52, 76, 136, 0.06);
  }

  &__card-head {
    align-items: flex-start;
  }

  &__course {
    flex: 1;
    min-width: 0;
    padding-right: 32rpx;
  }

  &__badge {
    display: inline-block;
    min-width: 104rpx;
    height: 42rpx;
    padding: 0 18rpx;
    margin-bottom: 16rpx;
    border-radius: 14rpx;
    background: #edf3ff;
    color: #0069b7;
    font-size: 28rpx;
    line-height: 42rpx;
    text-align: center;
  }

  &__name {
    display: block;
    color: #16274f;
    font-size: 42rpx;
    font-weight: $font-weight-medium;
    line-height: 1.22;
  }

  &__score {
    flex-shrink: 0;
    width: 96rpx;
    align-items: center;
  }

  &__score-num {
    color: #0069b7;
    font-size: 64rpx;
    font-weight: 400;
    line-height: 1;
  }

  &__score-label {
    margin-top: 8rpx;
    color: #7b88a8;
    font-size: 24rpx;
  }

  &__stats {
    display: grid;
    grid-template-columns: repeat(3, 112rpx);
    column-gap: 32rpx;
    margin-top: 40rpx;
    padding-top: 32rpx;
    border-top: 1rpx solid #e8edf7;
  }

  &__stat-label {
    display: block;
    color: #667597;
    font-size: 26rpx;
    line-height: 1.2;
  }

  &__stat-value {
    display: block;
    margin-top: 10rpx;
    color: #172852;
    font-size: 34rpx;
    line-height: 1.1;
  }

  &__stat:last-child .score-page__stat-value {
    color: #0069b7;
  }

  &__empty {
    margin-top: $spacing-40;
    padding: $spacing-56 $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 12rpx 36rpx rgba(42, 78, 148, 0.08);
    text-align: center;
  }

  &__empty-icon {
    width: 112rpx;
    height: 112rpx;
    margin: 0 auto $spacing-28;
    border-radius: $radius-2xl;
    background: $surface_container_low;
  }

  &__empty-icon image {
    width: 60rpx;
    height: 60rpx;
  }

  &__empty-title,
  &__empty-desc {
    display: block;
  }

  &__empty-title {
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    font-weight: $font-weight-medium;
  }

  &__empty-desc {
    margin-top: $spacing-16;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.6;
  }

  &__empty button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 240rpx;
    height: 76rpx;
    margin: $spacing-32 auto 0;
    padding: 0;
    border-radius: 38rpx;
    background: $surface_container_low;
    color: $primary;
    font-size: $font-size-sm-rpx;
    line-height: 76rpx;
  }
}
</style>
