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

      <view v-else>
        <view
          v-for="item in list"
          :key="item.courseId"
          class="evaluation-page__card"
        >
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
        <LoadMore
          :loading="educationStore.isLoading"
          :has-more="list.length < educationStore.total"
          :total="educationStore.total"
          :current-length="list.length"
          @loadmore="loadMoreEvaluations"
        />
      </view>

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
import LoadMore from "@/components/LoadMore.vue";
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

  &__bell {
    width: 42rpx;
    height: 42rpx;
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
    width: 50%;
    height: 76rpx;
    border-radius: 38rpx;
    color: #53658f;
    font-size: 26rpx;
    line-height: 76rpx;
    text-align: center;
  }

  &__seg-active {
    background: #ffffff;
    color: #0069b7 !important;
    box-shadow: 0 12rpx 34rpx rgba(52, 76, 136, 0.08);
  }

  &__card {
    margin-bottom: 46rpx;
    padding: 46rpx;
    border-radius: 32rpx;
    background: #ffffff;
    box-shadow: 0 16rpx 44rpx rgba(52, 76, 136, 0.06);
  }

  &__card-head {
    align-items: flex-start;
  }

  &__card-copy {
    flex: 1;
    min-width: 0;
    margin-right: 24rpx;
  }

  &__type {
    display: block;
    color: #217a0a;
    font-size: 22rpx;
  }

  &__title {
    display: block;
    margin-top: 12rpx;
    color: #172852;
    font-size: 34rpx;
    line-height: 1.35;
  }

  &__teacher {
    min-width: 0;
    margin-top: 24rpx;
    color: #53658f;
    font-size: 26rpx;
  }

  &__teacher-icon {
    flex-shrink: 0;
    width: 26rpx;
    height: 26rpx;
    margin-right: 10rpx;
  }

  &__teacher-name {
    flex: 1;
    min-width: 0;
  }

  &__avatar {
    flex-shrink: 0;
    width: 72rpx;
    height: 72rpx;
    border-radius: $radius-full;
    background: #dce7ff;
    color: #0069b7;
    font-size: 24rpx;
  }

  &__button {
    width: 100%;
    height: 96rpx;
    margin: 36rpx 0 0;
    padding: 0;
    border-radius: 48rpx;
    background: linear-gradient(135deg, #0069b7, #55a9ff);
    color: #ffffff;
    font-size: 30rpx;
    line-height: 96rpx;
  }

  &__button-arrow {
    margin-left: 14rpx;
  }

  &__done {
    margin-top: 16rpx;
    padding: 50rpx 30rpx;
    border: 2rpx dashed #cdd8fb;
    border-radius: 28rpx;
    text-align: center;
  }

  &__done-icon {
    width: 96rpx;
    height: 96rpx;
    margin: 0 auto 24rpx;
    border-radius: $radius-full;
    background: #dce7ff;
  }

  &__done-img {
    width: 56rpx;
    height: 56rpx;
  }

  &__done-title {
    display: block;
    color: #667597;
    font-size: 30rpx;
  }

  &__done-desc {
    display: block;
    margin-top: 12rpx;
    color: #9aa6c2;
    font-size: 24rpx;
  }
}
</style>
