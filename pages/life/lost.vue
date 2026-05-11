<template>
  <view class="page-container lost-page">
    <view class="page-header">
      <AppHeader title="失物招领" show-back>
        <template #right>
          <image
            class="lost-page__search"
            src="/static/icons/search.png"
            mode="aspectFit"
          />
        </template>
      </AppHeader>
    </view>
    <view class="page-body lost-page__body">
      <view class="lost-page__seg flex-between">
        <view
          :class="{ 'lost-page__active': activeTab === 'all' }"
          @tap="activeTab = 'all'"
        >
          <image
            class="icon-card"
            src="/static/icons/lost_found.png"
            mode="aspectFit"
          />
          <text>全部</text>
        </view>
        <view
          :class="{ 'lost-page__active': activeTab === 'mine' }"
          @tap="activeTab = 'mine'"
        >
          <image
            class="icon-card"
            src="/static/icons/feature_publish_mine.png"
            mode="aspectFit"
          />
          <text>我的发布</text>
        </view>
      </view>

      <text class="lost-page__kicker">CAMPUS PULSE</text>
      <text class="lost-page__title">最近发布</text>

      <Skeleton v-if="businessStore.isLoading" type="list" :count="4" />

      <StateBlock
        v-else-if="businessStore.error || !displayList.length"
        :error="businessStore.error"
        :empty="!displayList.length"
        empty-text="暂无失物招领"
        @retry="loadList"
      />

      <VirtualList
        v-else
        :list="displayList"
        :item-h="150"
        :height="'calc(100vh - 420rpx)'"
        :loading="businessStore.isLoading"
        :total="pagination.total"
        :page-size="pagination.pageSize"
        @loadmore="loadMoreList"
      >
        <template #default="{ item }">
          <LostFoundCard
            :item="item"
            @select="openDetail"
          />
        </template>
      </VirtualList>

      <button class="lost-page__publish" @tap="goPublish">
        <image src="/static/icons/plus.png" mode="aspectFit" />
        <text>发布失物招领</text>
      </button>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import LostFoundCard from "@/components/life/LostFoundCard.vue";
import VirtualList from "@/components/VirtualList.vue";
import Skeleton from "@/components/Skeleton.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useBusinessStore } from "@/store/business";

const businessStore = useBusinessStore();
const activeTab = ref("all");
const pagination = reactive({ page: 1, pageSize: 20, total: 0 });
const lostList = computed(() =>
  businessStore.list.filter(
    (item) => item.moduleType === "lost" || item.type === "lost",
  ),
);
const myLostList = computed(() =>
  businessStore.publishes.filter(
    (item) => item.moduleType === "lost" || item.type === "lost",
  ),
);
const displayList = computed(() => {
  if (activeTab.value === "mine") return myLostList.value;
  return lostList.value;
});

async function loadList(page = 1) {
  try {
    const [listRes] = await Promise.all([
      businessStore.fetchList({
        moduleType: "lost",
        page,
        pageSize: pagination.pageSize,
      }),
      businessStore.fetchPublishes({
        tabType: "publish",
        page: 1,
        pageSize: 60,
      }),
    ]);
    pagination.page = listRes.page || page;
    pagination.pageSize = listRes.pageSize || pagination.pageSize;
    pagination.total = listRes.total || 0;
  } catch (error) {}
}

function loadMoreList() {
  const nextPage = pagination.page + 1;
  businessStore.fetchList({
    moduleType: "lost",
    page: nextPage,
    pageSize: pagination.pageSize,
  });
}

function goPublish() {
  uni.navigateTo({ url: "/pages/life/publish-lost" });
}

function openDetail(item) {
  businessStore.detail = item;
  uni.navigateTo({ url: `/pages/life/lost-detail?id=${item.id}` });
}

onMounted(loadList);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.lost-page {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: 0 $spacing-32 $spacing-64;
  }

  &__search {
    width: 40rpx;
    height: 40rpx;
  }

  &__seg {
    height: 96rpx;
    margin: $spacing-24 0;
    padding: 10rpx;
    border-radius: 24rpx;
    background: #e9eefc;
  }

  &__seg view {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1;
    height: 72rpx;
    border-radius: 20rpx;
    color: #667597;
    font-size: 26rpx;
  }

  &__seg image {
    width: 36rpx;
    height: 36rpx;
    margin-right: 8rpx;
  }

  &__active {
    background: #fff;
  }

  &__kicker {
    display: block;
    color: #8e9bc0;
    font-size: 22rpx;
  }

  &__title {
    display: block;
    color: #172852;
    font-size: 44rpx;
    font-weight: 600;
    margin-bottom: $spacing-24;
  }

  &__publish {
    position: fixed;
    right: 54rpx;
    bottom: 180rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 88rpx;
    padding: 0 $spacing-32;
    border-radius: 44rpx;
    background: linear-gradient(135deg, #0069b7, #55a9ff);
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
