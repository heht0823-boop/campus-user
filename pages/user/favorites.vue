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
          class="favorites-page__card"
        >
          <LostFoundCard
            v-if="moduleOf(item) === 'lost'"
            :item="item"
            @select="openFavorite(item)"
          />
          <ErrandCard
            v-else-if="moduleOf(item) === 'run'"
            :item="item"
            @select="openFavorite(item)"
            @action="openFavorite(item)"
          />
          <SecondHandCard
            v-else
            :item="item"
            :index="list.indexOf(item)"
            @select="openFavorite(item)"
          />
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
        empty-text="暂无收藏"
      />
    </view>
    <TabShell active="/pages/mine/index" />
  </view>
</template>

<script setup>
import { onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import ErrandCard from "@/components/life/ErrandCard.vue";
import LostFoundCard from "@/components/life/LostFoundCard.vue";
import SecondHandCard from "@/components/life/SecondHandCard.vue";
import LoadMore from "@/components/LoadMore.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useBusinessStore } from "@/store/business";
import { usePagingList } from "@/composables/usePagingList";

const businessStore = useBusinessStore();
const moduleType = ref("all");
const tabs = [
  { text: "全部", value: "all" },
  { text: "二手交易", value: "second" },
  { text: "失物招领", value: "lost" },
  { text: "校园跑腿", value: "run" },
];

function moduleOf(item = {}) {
  return item.moduleType || item.type || item.businessType || "";
}

const {
  list,
  loading,
  finished,
  error,
  loadFirstPage,
} = usePagingList({
  requestFn: (page, pageSize) =>
    businessStore.fetchFavorites({
      moduleType: moduleType.value,
      page,
      pageSize,
      append: page > 1,
    }),
  pageSize: 20,
  getList: (res) => res.list || [],
  getTotal: (res) => res.total || 0,
});

async function switchType(value) {
  if (moduleType.value === value) return;
  moduleType.value = value;
  await loadFirstPage();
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

onMounted(loadFirstPage);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.favorites-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: 30rpx 52rpx 48rpx;
  }

  &__mark {
    width: 50rpx;
    height: 50rpx;
  }

  &__mark-icon {
    width: 100%;
    height: 100%;
  }

  &__tabs {
    width: 100%;
    margin-bottom: 36rpx;
  }

  &__tab-inner {
    display: inline-flex;
    gap: 20rpx;
  }

  &__tab {
    display: inline-flex;
    align-items: center;
    height: 72rpx;
    padding: 0 36rpx;
    border-radius: 36rpx;
    color: $text-secondary;
    font-size: 26rpx;
    background: #e9eefc;
  }

  &__active {
    background: $primary;
    color: #fff;
  }

  &__card {
    margin-bottom: 24rpx;
  }
}
</style>
