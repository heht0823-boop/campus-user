<template>
  <view class="page-container favorites-page">
    <view class="page-header">
      <AppHeader title="我的收藏" show-back>
        <template #right>
          <text class="favorites-page__bell">♧</text>
        </template>
      </AppHeader>
    </view>
    <view class="page-body favorites-page__body">
      <scroll-view scroll-x class="favorites-page__tabs">
        <view class="favorites-page__tab-inner flex">
          <text v-for="item in tabs" :key="item.value" :class="{ 'favorites-page__active': moduleType === item.value }" @tap="switchType(item.value)">
            {{ item.text }}
          </text>
        </view>
      </scroll-view>

      <StateBlock
        v-if="businessStore.isLoading || businessStore.error || !businessStore.favorites.length"
        :loading="businessStore.isLoading"
        :error="businessStore.error"
        :empty="!businessStore.isLoading && !businessStore.favorites.length"
        empty-text="暂无收藏"
        @retry="loadFavorites"
      />

      <view v-else>
        <view v-for="item in businessStore.favorites" :key="`${item.moduleType}-${item.id}`" class="favorites-page__card" @tap="openFavorite(item)">
          <image v-if="item.image" class="favorites-page__image" :src="item.image" mode="aspectFill" />
          <view v-else class="favorites-page__image flex-center">
            <text>{{ typeText(item.moduleType).slice(0, 2) }}</text>
          </view>
          <view class="favorites-page__content">
            <text class="favorites-page__tag">{{ typeText(item.moduleType) }}</text>
            <text class="favorites-page__title ellipsis-2">{{ item.title }}</text>
            <text class="favorites-page__price">{{ item.price != null ? `¥${item.price}` : item.createTime }}</text>
          </view>
          <text class="favorites-page__arrow">›</text>
        </view>
      </view>
    </view>
    <TabShell active="/pages/mine/index" />
  </view>
</template>

<script setup>
import { onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useBusinessStore } from "@/store/business";

const businessStore = useBusinessStore();
const moduleType = ref("all");
const tabs = [
  { text: "全部", value: "all" },
  { text: "失物招领", value: "lost" },
  { text: "二手交易", value: "second" },
  { text: "校园跑腿", value: "run" },
];

async function loadFavorites() {
  try {
    await businessStore.fetchFavorites({ moduleType: moduleType.value, page: 1, pageSize: 20 });
  } catch (error) {}
}

function switchType(value) {
  moduleType.value = value;
  loadFavorites();
}

function typeText(type) {
  if (type === "lost") return "失物招领";
  if (type === "second") return "二手交易";
  if (type === "run") return "校园跑腿";
  return "收藏";
}

function openFavorite(item) {
  businessStore.detail = item;
  const routeMap = {
    lost: "/pages/life/lost-detail",
    run: "/pages/life/run-detail",
    second: "/pages/life/second-detail",
  };
  const target = routeMap[item.moduleType || item.type];
  if (!target) return;
  uni.navigateTo({ url: `${target}?id=${item.id}` });
}

onMounted(loadFavorites);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.favorites-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-48;
  }

  &__bell {
    color: $primary;
    font-size: $font-size-xl-rpx;
  }

  &__tabs {
    white-space: nowrap;
    margin-bottom: $spacing-32;
  }

  &__tab-inner {
    display: inline-flex;
  }

  &__tab-inner text {
    min-width: 136rpx;
    height: 72rpx;
    margin-right: $spacing-20;
    padding: 0 $spacing-24;
    border-radius: 36rpx;
    background: $surface_container_low;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 72rpx;
    text-align: center;
  }

  &__active {
    background: $primary !important;
    color: $on_primary !important;
  }

  &__card {
    display: flex;
    align-items: center;
    min-height: 176rpx;
    margin-bottom: $spacing-28;
    padding: $spacing-28;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__image {
    width: 144rpx;
    height: 144rpx;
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

  &__tag {
    padding: $spacing-4 $spacing-16;
    border-radius: $radius-xl;
    background: $bg-info;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__title {
    display: block;
    margin-top: $spacing-12;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__price {
    display: block;
    margin-top: $spacing-16;
    color: $primary;
    font-size: $font-size-base-rpx;
  }

  &__arrow {
    margin-left: $spacing-16;
    color: $primary_container;
    font-size: $font-size-2xl-rpx;
  }
}
</style>
