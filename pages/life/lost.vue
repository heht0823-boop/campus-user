<template>
  <view class="page-container lost-page">
    <view class="page-header">
      <AppHeader title="失物招领" show-back>
        <template #right>
          <image class="lost-page__search" src="/static/icons/search.png" mode="aspectFit" />
        </template>
      </AppHeader>
    </view>
    <view class="page-body lost-page__body">
      <view class="lost-page__seg flex-between">
        <text :class="{ 'lost-page__active': lostType === 2 }" @tap="lostType = 2">我捡到的</text>
        <text :class="{ 'lost-page__active': lostType === 1 }" @tap="lostType = 1">我丢失的</text>
      </view>

      <text class="lost-page__kicker">CAMPUS PULSE</text>
      <text class="lost-page__title">最近发布</text>

      <StateBlock
        v-if="businessStore.isLoading || businessStore.error || !lostList.length"
        :loading="businessStore.isLoading"
        :error="businessStore.error"
        :empty="!businessStore.isLoading && !lostList.length"
        empty-text="暂无失物招领"
        @retry="loadList"
      />

      <view v-else>
        <view v-for="item in lostList" :key="item.id" class="lost-page__card" @tap="openDetail(item)">
          <image v-if="item.image" class="lost-page__image" :src="item.image" mode="aspectFill" />
          <view v-else class="lost-page__image flex-center">
            <text>{{ lostType === 2 ? "拾取" : "丢失" }}</text>
          </view>
          <view class="lost-page__content">
            <text class="lost-page__card-title">{{ item.title }}</text>
            <text class="lost-page__location">{{ item.location }}</text>
            <text class="lost-page__time">{{ timeText(item.createTime) }}</text>
          </view>
          <text class="lost-page__badge">{{ lostType === 2 ? "捡到物品" : "寻求丢失" }}</text>
        </view>
      </view>

      <button class="lost-page__publish" @tap="goPublish">
        <image src="/static/icons/plus.png" mode="aspectFit" />
        <text>发布失物招领</text>
      </button>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted, ref, watch } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useBusinessStore } from "@/store/business";

const businessStore = useBusinessStore();
const lostType = ref(2);
const lostList = computed(() => businessStore.list.filter((item) => item.moduleType === "lost" || item.type === "lost"));

async function loadList() {
  try {
    await businessStore.fetchList({ moduleType: "lost", page: 1, pageSize: 20 });
  } catch (error) {}
}

function goPublish() {
  uni.navigateTo({ url: "/pages/life/publish-lost" });
}

function openDetail(item) {
  businessStore.detail = item;
  uni.navigateTo({ url: `/pages/life/lost-detail?id=${item.id}` });
}

function timeText(value) {
  return value ? String(value).slice(0, 16).replace("T", " ") : "";
}

watch(lostType, loadList);
onMounted(loadList);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.lost-page {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-48;
  }

  &__search {
    width: 40rpx;
    height: 40rpx;
  }

  &__seg {
    height: 88rpx;
    margin-bottom: $spacing-56;
    padding: $spacing-8;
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

  &__active {
    background: $primary_container !important;
    color: $on_primary !important;
  }

  &__kicker {
    display: block;
    color: $text-secondary;
    font-size: 20rpx;
    letter-spacing: 6rpx;
  }

  &__title {
    display: block;
    margin-bottom: $spacing-40;
    color: $text-primary;
    font-size: $font-size-3xl-rpx;
  }

  &__card {
    position: relative;
    display: flex;
    min-height: 188rpx;
    margin-bottom: $spacing-32;
    padding: $spacing-32;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__image {
    width: 148rpx;
    height: 148rpx;
    margin-right: $spacing-28;
    border-radius: $radius-lg;
    background: $surface_container;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__content {
    flex: 1;
    min-width: 0;
  }

  &__card-title {
    display: block;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__location,
  &__time {
    display: block;
    margin-top: $spacing-12;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__badge {
    position: absolute;
    right: $spacing-24;
    top: $spacing-24;
    padding: $spacing-6 $spacing-18;
    border-radius: $radius-xl;
    background: $bg-info;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__publish {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 96rpx;
    margin-top: $spacing-48;
    padding: 0;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-base-rpx;
  }

  &__publish image {
    width: 34rpx;
    height: 34rpx;
    margin-right: $spacing-12;
  }
}
</style>
