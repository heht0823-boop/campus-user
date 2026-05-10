<template>
  <view class="page-container favorites-page">
    <view class="page-header">
      <AppHeader title="我的收藏" show-back>
        <template #right>
          <view class="favorites-page__mark">
            <image
              class="favorites-page__mark-icon"
              src="/static/icons/lost-collect.png"
              mode="aspectFit"
            />
          </view>
        </template>
      </AppHeader>
    </view>
    <view class="page-body favorites-page__body">
      <scroll-view scroll-x class="favorites-page__tabs">
        <view class="favorites-page__tab-inner flex">
          <text
            v-for="item in tabs"
            :key="item.value"
            class="favorites-page__tab"
            :class="{ 'favorites-page__active': moduleType === item.value }"
            @tap="switchType(item.value)"
          >
            {{ item.text }}
          </text>
        </view>
      </scroll-view>

      <StateBlock
        v-if="
          businessStore.isLoading ||
          businessStore.error ||
          !displayFavorites.length
        "
        :loading="businessStore.isLoading"
        :error="businessStore.error"
        :empty="!businessStore.isLoading && !displayFavorites.length"
        empty-text="暂无收藏"
        @retry="loadFavorites"
      />

      <view v-else class="favorites-page__list">
        <template
          v-for="(item, index) in displayFavorites"
          :key="`${moduleOf(item)}-${item.id}`"
        >
          <view v-if="moduleOf(item) === 'lost'" class="favorites-page__card">
            <LostFoundCard :item="item" @select="openFavorite" />
          </view>
          <view
            v-else-if="moduleOf(item) === 'run'"
            class="favorites-page__card"
          >
            <ErrandCard
              :item="item"
              @select="openFavorite"
              @action="openFavorite"
            />
          </view>
          <view
            v-else-if="moduleOf(item) === 'second'"
            class="favorites-page__card"
          >
            <SecondHandCard
              :item="item"
              :index="index"
              @select="openFavorite"
            />
          </view>
        </template>
        <LoadMore
          :loading="businessStore.isLoading"
          :has-more="displayFavorites.length < businessStore.total"
          :total="businessStore.total"
          :current-length="displayFavorites.length"
          @loadmore="loadMoreFavorites"
        />
      </view>
    </view>
    <TabShell active="/pages/mine/index" />
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import ErrandCard from "@/components/life/ErrandCard.vue";
import LostFoundCard from "@/components/life/LostFoundCard.vue";
import LoadMore from "@/components/LoadMore.vue";
import SecondHandCard from "@/components/life/SecondHandCard.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useBusinessStore } from "@/store/business";

const businessStore = useBusinessStore();
const moduleType = ref("all");
const tabs = [
  { text: "全部", value: "all" },
  { text: "二手交易", value: "second" },
  { text: "失物招领", value: "lost" },
  { text: "校园跑腿", value: "run" },
];
const displayFavorites = computed(() => {
  if (moduleType.value === "all") return businessStore.favorites;
  return businessStore.favorites.filter(
    (item) => moduleOf(item) === moduleType.value,
  );
});

async function loadFavorites(page = 1) {
  try {
    await businessStore.fetchFavorites({
      moduleType: moduleType.value,
      page,
      pageSize: businessStore.size || 20,
    });
  } catch (error) {}
}

function loadMoreFavorites() {
  const nextPage = businessStore.page + 1;
  businessStore.fetchFavorites({
    moduleType: moduleType.value,
    page: nextPage,
    pageSize: businessStore.size || 20,
  });
}

function switchType(value) {
  if (moduleType.value === value) return;
  moduleType.value = value;
  loadFavorites();
}

function moduleOf(item = {}) {
  return item.moduleType || item.type || item.businessType || "";
}

function openFavorite(item) {
  businessStore.detail = item;
  const routeMap = {
    lost: "/pages/life/lost-detail",
    run: "/pages/life/run-detail",
    second: "/pages/life/second-detail",
  };
  const target = routeMap[moduleOf(item)];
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
  background: #f5f6ff;

  &__body {
    padding: 24rpx 44rpx 54rpx;
  }

  &__mark {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44rpx;
    height: 44rpx;
  }

  &__mark-icon {
    width: 40rpx;
    height: 40rpx;
  }

  &__tabs {
    white-space: nowrap;
    margin-bottom: 42rpx;
  }

  &__tab-inner {
    display: inline-flex;
  }

  &__tab {
    min-width: 136rpx;
    height: 72rpx;
    margin-right: 20rpx;
    padding: 0 24rpx;
    border-radius: 36rpx;
    background: #dce7ff;
    color: #667597;
    font-size: 26rpx;
    line-height: 72rpx;
    text-align: center;
  }

  &__active {
    background: #0069b7 !important;
    color: #ffffff !important;
    box-shadow: 0 12rpx 32rpx rgba(0, 105, 183, 0.24);
  }

  &__card {
    margin-bottom: 46rpx;
  }
}
</style>
