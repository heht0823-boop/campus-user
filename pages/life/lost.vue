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
          @tap="switchTab('all')"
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
          @tap="switchTab('mine')"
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

      <template v-if="activeTab === 'all'">
        <StateBlock
          v-if="loading && !list.length"
          :loading="true"
        />

        <StateBlock
          v-else-if="error && !list.length"
          :error="error"
          @retry="loadFirstPage"
        />

        <template v-else-if="list.length">
          <view
            v-for="item in list"
            :key="item.id"
            class="lost-page__card"
          >
            <LostFoundCard :item="item" @select="openDetail(item)" />
          </view>

          <LoadMore
            :loading="loading && list.length > 0"
            :finished="finished"
            :current-length="list.length"
            always-show
          />
        </template>

        <StateBlock
          v-else
          :empty="true"
          empty-text="暂无失物招领"
        />
      </template>

      <template v-else>
        <StateBlock
          v-if="businessStore.isLoading"
          :loading="true"
        />

        <template v-else-if="myLostList.length">
          <view
            v-for="item in myLostList"
            :key="item.id"
            class="lost-page__card"
          >
            <LostFoundCard :item="item" @select="openDetail(item)" />
          </view>
        </template>

        <StateBlock
          v-else
          :empty="true"
          empty-text="暂无我的发布"
        />
      </template>

      <button class="lost-page__publish" @tap="goPublish">
        <image src="/static/icons/plus.png" mode="aspectFit" />
        <text>发布失物招领</text>
      </button>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import LostFoundCard from "@/components/life/LostFoundCard.vue";
import LoadMore from "@/components/LoadMore.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useBusinessStore } from "@/store/business";
import { usePagingList } from "@/composables/usePagingList";

const businessStore = useBusinessStore();
const activeTab = ref("all");

const myLostList = computed(() =>
  businessStore.publishes.filter(
    (item) => item.moduleType === "lost" || item.type === "lost",
  ),
);

const {
  list,
  loading,
  finished,
  error,
  loadFirstPage,
} = usePagingList({
  requestFn: (page, pageSize) =>
    businessStore.fetchList({
      moduleType: "lost",
      page,
      pageSize,
      append: page > 1,
    }),
  pageSize: 20,
  getList: (res) => res.list || [],
  getTotal: (res) => res.total || 0,
});

async function switchTab(value) {
  if (activeTab.value === value) return;
  activeTab.value = value;
  if (value === "all") {
    await loadFirstPage();
  }
}

function goPublish() {
  uni.navigateTo({ url: "/pages/life/publish-lost" });
}

function openDetail(item) {
  businessStore.detail = item;
  uni.navigateTo({ url: `/pages/life/lost-detail?id=${item.id}` });
}

onMounted(() => {
  loadFirstPage();
  businessStore.fetchPublishes({ tabType: "publish", page: 1, pageSize: 60 });
});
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

  &__card {
    margin-bottom: 24rpx;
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
