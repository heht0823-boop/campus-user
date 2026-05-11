<template>
  <view class="page-container errand-page">
    <view class="page-header">
      <AppHeader title="跑腿列表" show-back>
        <template #right>
          <image
            class="errand-page__search"
            src="/static/icons/search.png"
            mode="aspectFit"
          />
        </template>
      </AppHeader>
    </view>
    <view class="page-body errand-page__body">
      <view class="errand-page__seg flex-between">
        <text
          :class="{ 'errand-page__active': activeTab === 'all' }"
          @tap="activeTab = 'all'"
          >全部订单</text
        >
        <text
          :class="{ 'errand-page__active': activeTab === 'mine' }"
          @tap="activeTab = 'mine'"
          >我的发布</text
        >
      </view>

      <Skeleton v-if="businessStore.isLoading" type="card" :count="4" />

      <StateBlock
        v-else-if="businessStore.error || !displayList.length"
        :error="businessStore.error"
        :empty="!displayList.length"
        :empty-text="
          activeTab === 'mine' ? '暂无我发布的跑腿任务' : '暂无跑腿订单'
        "
        @retry="loadList"
      />

      <VirtualList
        v-else
        :list="displayList"
        :item-h="150"
        :height="'calc(100vh - 340rpx)'"
        :loading="businessStore.isLoading"
        :total="businessStore.total"
        :page-size="businessStore.size || 20"
        @loadmore="loadMoreList"
      >
        <template #default="{ item }">
          <ErrandCard
            :item="item"
            @select="openDetail"
            @action="openDetail"
          />
        </template>
      </VirtualList>

      <button
        class="errand-page__publish"
        @tap="go('/pages/life/publish-errand')"
      >
        <image src="/static/icons/errand-publish.png" mode="aspectFit" />
        <text>发布跑腿代办</text>
      </button>
    </view>
    <TabShell active="/pages/life/index" />
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import ErrandCard from "@/components/life/ErrandCard.vue";
import VirtualList from "@/components/VirtualList.vue";
import Skeleton from "@/components/Skeleton.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useBusinessStore } from "@/store/business";

const businessStore = useBusinessStore();
const activeTab = ref("all");
const runList = computed(() =>
  businessStore.list.filter(
    (item) => item.moduleType === "run" || item.type === "run",
  ),
);
const displayList = computed(() => {
  if (activeTab.value === "mine") {
    return runList.value.filter(
      (item, index) => item.isMine || item.userId === 1 || index % 3 === 0,
    );
  }
  return runList.value;
});

async function loadList(page = 1) {
  try {
    await businessStore.fetchList({
      moduleType: "run",
      page,
      pageSize: businessStore.size || 20,
    });
  } catch (error) {}
}

function loadMoreList() {
  const nextPage = businessStore.page + 1;
  businessStore.fetchList({
    moduleType: "run",
    page: nextPage,
    pageSize: businessStore.size || 20,
  });
}

function go(path) {
  uni.navigateTo({ url: path });
}

function openDetail(item) {
  businessStore.detail = item;
  uni.navigateTo({ url: `/pages/life/run-detail?id=${item.id}` });
}

onMounted(loadList);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.errand-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: #f5f6ff;

  &__body {
    padding: 18rpx 52rpx 48rpx;
  }

  &__search {
    width: 40rpx;
    height: 40rpx;
  }

  &__seg {
    height: 96rpx;
    margin-bottom: 34rpx;
    padding: 10rpx;
    border-radius: 24rpx;
    background: #e9eefc;
  }

  &__seg text {
    flex: 1;
    height: 72rpx;
    border-radius: 20rpx;
    color: #667597;
    font-size: 26rpx;
    line-height: 72rpx;
    text-align: center;
  }

  &__active {
    background: #fff;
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
