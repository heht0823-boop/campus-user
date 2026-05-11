<template>
  <view class="page-container evaluation-page">
    <view class="page-header">
      <AppHeader title="课程评教列表" show-back> </AppHeader>
    </view>

    <view class="page-body evaluation-page__body">
      <text class="evaluation-page__headline">课程</text>
      <text class="evaluation-page__headline">评价反馈</text>
      <text class="evaluation-page__desc">您的反馈是提升教学质量的关键。</text>

      <view class="evaluation-page__seg flex-between">
        <text
          class="evaluation-page__seg-item"
          :class="{ 'evaluation-page__seg-active': filterType === 'pending' }"
          @tap="switchFilter('pending')"
          >待评教</text
        >
        <text
          class="evaluation-page__seg-item"
          :class="{ 'evaluation-page__seg-active': filterType === 'evaluated' }"
          @tap="switchFilter('evaluated')"
          >已评教</text
        >
      </view>

      <StateBlock
        v-if="educationStore.isLoading || educationStore.error || !list.length"
        :loading="educationStore.isLoading"
        :error="educationStore.error"
        :empty="!educationStore.isLoading && !list.length"
        empty-text="没有更多课程了"
        @retry="loadEvaluations"
      />

      <VirtualList
        v-else
        :list="list"
        :item-h="170"
        :height="'calc(100vh - 480rpx)'"
        :loading="educationStore.isLoading"
        :total="educationStore.total"
        :page-size="educationStore.size || 20"
        @loadmore="loadMoreEvaluations"
      >
        <template #default="{ item }">
          <view class="evaluation-page__card">
            <view class="evaluation-page__card-head flex-between">
              <view class="evaluation-page__card-copy">
                <text class="evaluation-page__type">{{
                  item.semester || "课程评教"
                }}</text>
                <text class="evaluation-page__title ellipsis-2">{{
                  item.courseName
                }}</text>
                <view class="evaluation-page__teacher flex-start">
                  <image
                    class="evaluation-page__teacher-icon"
                    src="/static/icons/evalution-teacher.png"
                    mode="aspectFit"
                  />
                  <text class="evaluation-page__teacher-name ellipsis">{{
                    item.teacherName || "任课教师"
                  }}</text>
                </view>
              </view>
              <image
                v-if="item.teacherAvatar"
                class="evaluation-page__avatar"
                :src="item.teacherAvatar"
                mode="aspectFill"
              />
              <view v-else class="evaluation-page__avatar flex-center">
                <text>{{ avatarText(item.teacherName) }}</text>
              </view>
            </view>
            <button class="evaluation-page__button" @tap="openDetail(item)">
              <text>{{
                item.evaluationStatus === 1 ? "查看评价" : "立即评教"
              }}</text>
              <text class="evaluation-page__button-arrow">›</text>
            </button>
          </view>
        </template>
      </VirtualList>

      <view
        v-if="
          !educationStore.isLoading &&
          list.length &&
          list.length >= educationStore.total
        "
        class="evaluation-page__done"
      >
        <view class="evaluation-page__done-icon flex-center">
          <image
            class="evaluation-page__done-img"
            src="/static/icons/empty-box.svg"
            mode="aspectFit"
          />
        </view>
        <text class="evaluation-page__done-title">没有更多课程了</text>
        <text class="evaluation-page__done-desc"
          >您本学期的所有评教任务已加载完毕</text
        >
      </view>
    </view>
    <TabShell active="/pages/education/index" />
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import VirtualList from "@/components/VirtualList.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useEducationStore } from "@/store/education";

const educationStore = useEducationStore();
const filterType = ref("pending");
const list = computed(() =>
  filterType.value === "pending"
    ? educationStore.pendingEvaluations
    : educationStore.completedEvaluations,
);

async function loadEvaluations(page = 1) {
  try {
    await educationStore.fetchEvaluations({
      filterType: filterType.value,
      page,
      pageSize: educationStore.size || 20,
    });
  } catch (error) {}
}

function loadMoreEvaluations() {
  const nextPage = educationStore.page + 1;
  educationStore.fetchEvaluations({
    filterType: filterType.value,
    page: nextPage,
    pageSize: educationStore.size || 20,
  });
}

function switchFilter(value) {
  if (filterType.value === value) return;
  filterType.value = value;
  loadEvaluations(1);
}

function openDetail(item) {
  educationStore.evaluationDetail = item;
  uni.navigateTo({ url: `/pages/evaluation/detail?id=${item.courseId}` });
}

function avatarText(value) {
  return String(value || "师").slice(0, 1);
}

onMounted(loadEvaluations);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.evaluation-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: #f5f6ff;

  &__body {
    padding: 28rpx 44rpx 56rpx;
  }

  &__headline {
    display: block;
    color: #172852;
    font-size: 54rpx;
    line-height: 1.06;
  }

  &__desc {
    display: block;
    margin-top: 20rpx;
    color: #53658f;
    font-size: 26rpx;
  }

  &__seg {
    height: 96rpx;
    margin: 58rpx 0 48rpx;
    padding: 10rpx;
    border-radius: 28rpx;
    background: #e9eefc;
  }

  &__seg-item {
    flex: 1;
    height: 72rpx;
    border-radius: 20rpx;
    color: #667597;
    font-size: 26rpx;
    line-height: 72rpx;
    text-align: center;
  }

  &__seg-active {
    background: #fff;
    color: #0069b7;
  }

  &__card {
    margin-bottom: 24rpx;
    padding: 28rpx;
    border-radius: $radius-2xl;
    background: #fff;
    box-shadow: $shadow-sm;
  }

  &__card-head {
    margin-bottom: 20rpx;
  }

  &__card-copy {
    flex: 1;
    min-width: 0;
  }

  &__type {
    display: inline-block;
    margin-bottom: 8rpx;
    padding: 4rpx 16rpx;
    border-radius: 12rpx;
    background: #eef2ff;
    color: #53658f;
    font-size: 22rpx;
  }

  &__title {
    display: block;
    color: #172852;
    font-size: 30rpx;
  }

  &__teacher {
    margin-top: 12rpx;
    color: #8e9bc0;
    font-size: 24rpx;
  }

  &__teacher-icon {
    width: 32rpx;
    height: 32rpx;
    margin-right: 8rpx;
  }

  &__teacher-name {
    max-width: 200rpx;
  }

  &__avatar {
    width: 80rpx;
    height: 80rpx;
    border-radius: $radius-full;
    background: $surface_container_low;
    color: $text-secondary;
    font-size: 28rpx;
    margin-left: 16rpx;
  }

  &__button {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 72rpx;
    border-radius: 36rpx;
    background: linear-gradient(135deg, #0069b7, #55a9ff);
    color: #fff;
    font-size: 26rpx;
  }

  &__button-arrow {
    font-size: 32rpx;
    margin-left: 8rpx;
  }

  &__done {
    text-align: center;
    padding: 60rpx 0;
  }

  &__done-icon {
    width: 120rpx;
    height: 120rpx;
    margin: 0 auto 24rpx;
  }

  &__done-img {
    width: 64rpx;
    height: 64rpx;
  }

  &__done-title {
    display: block;
    color: #172852;
    font-size: 28rpx;
    margin-bottom: 8rpx;
  }

  &__done-desc {
    display: block;
    color: #8e9bc0;
    font-size: 24rpx;
  }
}
</style>
