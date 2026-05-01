<template>
  <view class="page-container errand-page">
    <view class="page-header">
      <AppHeader title="跑腿列表" show-back>
        <template #right>
          <image class="errand-page__search" src="/static/icons/search.png" mode="aspectFit" />
        </template>
      </AppHeader>
    </view>
    <view class="page-body errand-page__body">
      <view class="errand-page__seg flex-between">
        <text class="errand-page__active">全部订单</text>
        <text @tap="go('/pages/user/publishes')">我的发布</text>
      </view>

      <StateBlock
        v-if="businessStore.isLoading || businessStore.error || !runList.length"
        :loading="businessStore.isLoading"
        :error="businessStore.error"
        :empty="!businessStore.isLoading && !runList.length"
        empty-text="暂无跑腿订单"
        @retry="loadList"
      />

      <view v-else>
        <view v-for="item in runList" :key="item.id" class="errand-page__card" @tap="openDetail(item)">
          <view class="errand-page__top flex-between">
            <text class="errand-page__tag">{{ item.title }}</text>
            <view>
              <text>预计报酬</text>
              <text>¥{{ item.price }}</text>
            </view>
          </view>
          <text class="errand-page__title">{{ item.description }}</text>
          <text class="errand-page__meta">{{ item.location }}</text>
          <view class="errand-page__footer flex-between">
            <text>{{ timeText(item.createTime) }}</text>
            <button @tap.stop="acceptTask(item)">立即接单</button>
          </view>
        </view>
      </view>

      <button class="errand-page__publish" @tap="go('/pages/life/publish-errand')">
        <image src="/static/icons/plus.png" mode="aspectFit" />
        <text>发布跑腿代办</text>
      </button>
    </view>
    <TabShell active="/pages/life/index" />
  </view>
</template>

<script setup>
import { computed, onMounted } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useBusinessStore } from "@/store/business";

const businessStore = useBusinessStore();
const runList = computed(() => businessStore.list.filter((item) => item.moduleType === "run" || item.type === "run"));

async function loadList() {
  try {
    await businessStore.fetchList({ moduleType: "run", page: 1, pageSize: 20 });
  } catch (error) {}
}

function go(path) {
  uni.navigateTo({ url: path });
}

async function acceptTask(item) {
  try {
    await businessStore.acceptRunTask(item.id);
    uni.showToast({ title: "接单成功", icon: "none" });
  } catch (error) {}
}

function openDetail(item) {
  businessStore.detail = item;
  uni.navigateTo({ url: `/pages/life/run-detail?id=${item.id}` });
}

function timeText(value) {
  return value ? String(value).slice(0, 16).replace("T", " ") : "";
}

onMounted(loadList);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.errand-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-48;
  }

  &__search {
    width: 40rpx;
    height: 40rpx;
  }

  &__seg {
    height: 96rpx;
    margin-bottom: $spacing-40;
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

  &__active {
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

  &__tag {
    padding: $spacing-8 $spacing-20;
    border-radius: $radius-xl;
    background: $bg-info;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__top view {
    text-align: right;
  }

  &__top view text:first-child {
    display: block;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__top view text:last-child {
    color: $primary;
    font-size: $font-size-xl-rpx;
  }

  &__title {
    display: block;
    margin-top: $spacing-32;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    line-height: 1.45;
  }

  &__meta {
    display: block;
    margin-top: $spacing-20;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__footer {
    margin-top: $spacing-32;
    padding-top: $spacing-28;
    box-shadow: inset 0 1rpx 0 $border-light;
  }

  &__footer > text {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__footer button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 160rpx;
    height: 64rpx;
    padding: 0;
    border-radius: 32rpx;
    background: $primary;
    color: $on_primary;
    font-size: $font-size-xs-rpx;
  }

  &__publish {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 96rpx;
    margin-top: $spacing-40;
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
