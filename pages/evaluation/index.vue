<template>
  <view class="page-container evaluation-page">
    <view class="page-header">
      <AppHeader title="课程评教列表" show-back>
        <template #right>
          <text class="evaluation-page__bell">♧</text>
        </template>
      </AppHeader>
    </view>

    <view class="page-body evaluation-page__body">
      <text class="evaluation-page__headline">课程</text>
      <text class="evaluation-page__headline">评价反馈</text>
      <text class="evaluation-page__desc">您的反馈是提升教学质量的关键。</text>

      <view class="evaluation-page__seg flex-between">
        <text :class="{ 'evaluation-page__seg-active': filterType === 'pending' }" @tap="switchFilter('pending')">待评教</text>
        <text :class="{ 'evaluation-page__seg-active': filterType === 'evaluated' }" @tap="switchFilter('evaluated')">已评教</text>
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
        <view v-for="item in list" :key="item.courseId" class="evaluation-page__card">
          <view class="evaluation-page__card-head flex-between">
            <view>
              <text class="evaluation-page__type">{{ item.typeText }}</text>
              <text class="evaluation-page__title ellipsis">{{ item.name }}</text>
              <text class="evaluation-page__teacher">{{ item.teacherName }}</text>
            </view>
            <image v-if="item.teacherAvatar" class="evaluation-page__avatar" :src="item.teacherAvatar" mode="aspectFill" />
            <view v-else class="evaluation-page__avatar flex-center">
              <text>{{ item.teacherName.slice(0, 1) || "师" }}</text>
            </view>
          </view>
          <button class="evaluation-page__button" @tap="openDetail(item)">
            {{ item.evaluationStatus === 1 ? "查看评价" : "立即评教" }} ›
          </button>
        </view>
      </view>
    </view>
    <TabShell active="/pages/education/index" />
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useEducationStore } from "@/store/education";

const educationStore = useEducationStore();
const filterType = ref("pending");
const list = computed(() => (filterType.value === "pending" ? educationStore.pendingEvaluations : educationStore.completedEvaluations));

async function loadEvaluations() {
  try {
    await educationStore.fetchEvaluations({ filterType: filterType.value, page: 1, pageSize: 20 });
  } catch (error) {}
}

function switchFilter(value) {
  filterType.value = value;
  loadEvaluations();
}

function openDetail(item) {
  educationStore.evaluationDetail = item;
  uni.navigateTo({ url: `/pages/evaluation/detail?id=${item.courseId}` });
}

onMounted(loadEvaluations);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.evaluation-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-48;
  }

  &__bell {
    color: $text-primary;
    font-size: $font-size-xl-rpx;
  }

  &__headline {
    display: block;
    color: $text-primary;
    font-size: $font-size-3xl-rpx;
    line-height: 1.15;
  }

  &__desc {
    display: block;
    margin-top: $spacing-16;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__seg {
    height: 96rpx;
    margin: $spacing-56 0 $spacing-48;
    padding: $spacing-12;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__seg text {
    width: 50%;
    height: 72rpx;
    border-radius: $radius-lg;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 72rpx;
    text-align: center;
  }

  &__seg-active {
    background: $surface_container_lowest;
    color: $primary !important;
  }

  &__card {
    margin-bottom: $spacing-40;
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__card-head {
    margin-bottom: $spacing-32;
  }

  &__type {
    display: block;
    color: $tertiary;
    font-size: $font-size-xs-rpx;
  }

  &__title {
    display: block;
    margin-top: $spacing-12;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__teacher {
    display: block;
    margin-top: $spacing-16;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__avatar {
    width: 72rpx;
    height: 72rpx;
    border-radius: $radius-full;
    background: $surface_container_low;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__button {
    height: 96rpx;
    border-radius: 48rpx;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-base-rpx;
  }
}
</style>
