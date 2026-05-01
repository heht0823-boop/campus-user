<template>
  <view class="page-container second-page">
    <view class="page-header">
      <AppHeader title="二手列表" show-back>
        <template #right>
          <image class="second-page__search" src="/static/icons/search.png" mode="aspectFit" />
        </template>
      </AppHeader>
    </view>
    <view class="page-body second-page__body">
      <view class="second-page__seg flex-start">
        <text class="second-page__seg-active">全部商品</text>
        <text @tap="go('/pages/user/publishes')">我的发布</text>
      </view>

      <StateBlock
        v-if="businessStore.isLoading || businessStore.error || !businessStore.secondHandList.length"
        :loading="businessStore.isLoading"
        :error="businessStore.error"
        :empty="!businessStore.isLoading && !businessStore.secondHandList.length"
        empty-text="暂无二手商品"
        @retry="loadList"
      />

      <view v-else class="second-page__grid flex-wrap">
        <view v-for="item in businessStore.secondHandList" :key="item.id" class="second-page__item" @tap="openDetail(item)">
          <image v-if="item.image" class="second-page__image" :src="item.image" mode="aspectFill" />
          <view v-else class="second-page__image flex-center">
            <text>二手</text>
          </view>
          <text class="second-page__title ellipsis-2">{{ item.title }}</text>
          <text class="second-page__desc ellipsis">{{ item.description }}</text>
          <view class="second-page__foot flex-between">
            <text>¥{{ item.price }}</text>
            <text>{{ timeText(item.createTime) }}</text>
          </view>
        </view>
      </view>

      <button class="second-page__publish" @tap="go('/pages/life/publish-second')">
        <image src="/static/icons/plus.png" mode="aspectFit" />
        <text>发布二手商品</text>
      </button>
    </view>
    <TabShell active="/pages/life/index" />
  </view>
</template>

<script setup>
import { onMounted } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useBusinessStore } from "@/store/business";

const businessStore = useBusinessStore();

async function loadList() {
  try {
    await businessStore.fetchSecondHandList({ page: 1, pageSize: 20 });
  } catch (error) {}
}

function go(path) {
  uni.navigateTo({ url: path });
}

function openDetail(item) {
  businessStore.detail = item;
  uni.navigateTo({ url: `/pages/life/second-detail?id=${item.id}` });
}

function timeText(value) {
  return value ? String(value).slice(0, 10) : "";
}

onMounted(loadList);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.second-page {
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
    margin-bottom: $spacing-40;
  }

  &__seg text {
    height: 72rpx;
    margin-right: $spacing-24;
    padding: 0 $spacing-40;
    border-radius: 36rpx;
    background: $surface_container_low;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 72rpx;
  }

  &__seg-active {
    background: $primary !important;
    color: $on_primary !important;
    box-shadow: $shadow-md;
  }

  &__item {
    width: 47%;
    margin-right: 6%;
    margin-bottom: $spacing-32;
    border-radius: $radius-lg;
    background: $surface_container_lowest;
    overflow: hidden;
  }

  &__item:nth-child(2n) {
    margin-right: 0;
  }

  &__image {
    width: 100%;
    height: 250rpx;
    background: $surface_container;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__title,
  &__desc,
  &__foot {
    padding: 0 $spacing-20;
  }

  &__title {
    display: block;
    margin-top: $spacing-20;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__desc {
    display: block;
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__foot {
    margin: $spacing-16 0 $spacing-20;
  }

  &__foot text:first-child {
    color: $primary;
    font-size: $font-size-lg-rpx;
  }

  &__foot text:last-child {
    color: $text-secondary;
    font-size: 20rpx;
  }

  &__publish {
    position: fixed;
    right: $spacing-32;
    bottom: 180rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 88rpx;
    padding: 0 $spacing-32;
    border-radius: 44rpx;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-sm-rpx;
    box-shadow: $shadow-lg;
  }

  &__publish image {
    width: 32rpx;
    height: 32rpx;
    margin-right: $spacing-12;
  }
}
</style>
