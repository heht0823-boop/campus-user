<template>
  <view class="page-container errand-page">
    <view class="page-body errand-page__body">
      <view class="errand-page__seg flex-between">
        <text class="errand-page__active">全部订单</text>
        <text @tap="go('/pages/user/favorites')">我的发布</text>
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
            <button @tap="showNoApi">立即接单</button>
          </view>
        </view>
      </view>

      <button class="errand-page__publish" @tap="go('/pages/life/publish-errand')">＋ 发布跑腿代办</button>
    </view>
    <TabShell active="/pages/life/index" />
  </view>
</template>

<script setup>
import { computed, onMounted } from "vue";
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

function showNoApi() {
  uni.showToast({ title: "接口文档未提供接单接口", icon: "none" });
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
    padding: $spacing-40 $spacing-32;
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
    box-shadow: inset 0 1rpx 0 rgba(74, 85, 104, 0.08);
  }

  &__footer > text {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__footer button {
    width: 160rpx;
    height: 64rpx;
    border-radius: 32rpx;
    background: $primary;
    color: $on_primary;
    font-size: $font-size-xs-rpx;
  }

  &__publish {
    height: 96rpx;
    margin-top: $spacing-40;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-base-rpx;
  }
}
</style>
