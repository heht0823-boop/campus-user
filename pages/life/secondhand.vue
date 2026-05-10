<template>
  <view class="page-container second-page">
    <view class="page-header">
      <AppHeader title="二手列表" show-back>
        <template #right>
          <image
            class="second-page__search"
            src="/static/icons/search.png"
            mode="aspectFit"
          />
        </template>
      </AppHeader>
    </view>
    <view class="page-body second-page__body">
      <view class="second-page__seg flex-start">
        <text
          :class="{ 'second-page__seg-active': activeTab === 'all' }"
          @tap="activeTab = 'all'"
          >全部商品</text
        >
        <text
          :class="{ 'second-page__seg-active': activeTab === 'mine' }"
          @tap="activeTab = 'mine'"
          >我的发布</text
        >
      </view>

      <Skeleton v-if="businessStore.isLoading" type="grid" :count="4" />

      <StateBlock
        v-else-if="businessStore.error || !displayList.length"
        :error="businessStore.error"
        :empty="!displayList.length"
        empty-text="暂无二手商品"
        @retry="loadList"
      />

      <view v-else class="second-page__list">
        <SecondHandCard
          v-for="(item, index) in displayList"
          :key="item.id"
          class="second-page__item"
          :item="item"
          :index="index"
          @select="openDetail"
        />
        <LoadMore
          :loading="businessStore.isLoading"
          :has-more="displayList.length < pagination.total"
          :total="pagination.total"
          :page-size="pagination.pageSize"
          :current-length="displayList.length"
          @loadmore="loadMore"
        />
      </view>

      <button
        class="second-page__publish"
        @tap="go('/pages/life/publish-second')"
      >
        <image src="/static/icons/plus.png" mode="aspectFit" />
        <text>发布二手商品</text>
      </button>
    </view>
    <TabShell active="/pages/life/index" />
  </view>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { onReachBottom } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import SecondHandCard from "@/components/life/SecondHandCard.vue";
import LoadMore from "@/components/LoadMore.vue";
import Skeleton from "@/components/Skeleton.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useBusinessStore } from "@/store/business";

const businessStore = useBusinessStore();
const activeTab = ref("all");
const pagination = reactive({ page: 1, pageSize: 20, total: 0 });
const mySecondList = computed(() =>
  businessStore.publishes.filter(
    (item) => item.moduleType === "second" || item.type === "second",
  ),
);
const displayList = computed(() => {
  if (activeTab.value === "mine") return mySecondList.value;
  return businessStore.secondHandList;
});

async function loadList(page = 1, append = false) {
  try {
    const [listRes] = await Promise.all([
      businessStore.fetchSecondHandList({
        page,
        pageSize: pagination.pageSize,
        append,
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

async function loadMore() {
  if (businessStore.isLoading) return;
  const totalPages = Math.ceil(pagination.total / pagination.pageSize);
  if (pagination.page >= totalPages) return;
  await loadList(pagination.page + 1, true);
}

onReachBottom(() => {
  loadMore();
});

function go(path) {
  uni.navigateTo({ url: path });
}

function openDetail(item) {
  businessStore.detail = item;
  uni.navigateTo({ url: `/pages/life/second-detail?id=${item.id}` });
}

onMounted(loadList);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.second-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: #f5f6ff;

  &__body {
    padding: 40rpx 52rpx 56rpx;
  }

  &__search {
    width: 40rpx;
    height: 40rpx;
  }

  &__seg {
    margin-bottom: 44rpx;
  }

  &__seg text {
    height: 72rpx;
    margin-right: 28rpx;
    padding: 0 42rpx;
    border-radius: 36rpx;
    background: #dce7ff;
    color: #667597;
    font-size: 26rpx;
    line-height: 72rpx;
  }

  &__seg-active {
    background: #0069b7 !important;
    color: $on_primary !important;
    box-shadow: 0 12rpx 32rpx rgba(0, 105, 183, 0.24);
  }

  &__item {
    width: 100%;
    margin-bottom: 40rpx;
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
