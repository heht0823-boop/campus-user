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
          @tap="switchTab('all')"
          >全部商品</text
        >
        <text
          :class="{ 'second-page__seg-active': activeTab === 'mine' }"
          @tap="switchTab('mine')"
          >我的发布</text
        >
      </view>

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
            class="second-page__item"
          >
            <SecondHandCard
              :item="item"
              :index="list.indexOf(item)"
              @select="openDetail(item)"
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
          empty-text="暂无二手商品"
        />
      </template>

      <template v-else>
        <StateBlock
          v-if="businessStore.isLoading"
          :loading="true"
        />

        <template v-else-if="mySecondList.length">
          <view
            v-for="item in mySecondList"
            :key="item.id"
            class="second-page__item"
          >
            <SecondHandCard
              :item="item"
              :index="mySecondList.indexOf(item)"
              @select="openDetail(item)"
            />
          </view>
        </template>

        <StateBlock
          v-else
          :empty="true"
          empty-text="暂无我的发布"
        />
      </template>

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
import { computed, onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import SecondHandCard from "@/components/life/SecondHandCard.vue";
import LoadMore from "@/components/LoadMore.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useBusinessStore } from "@/store/business";
import { usePagingList } from "@/composables/usePagingList";

const businessStore = useBusinessStore();
const activeTab = ref("all");

const mySecondList = computed(() =>
  businessStore.publishes.filter(
    (item) => item.moduleType === "second" || item.type === "second",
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
    businessStore.fetchSecondHandList({ page, pageSize, append: page > 1 }),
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

function go(path) {
  uni.navigateTo({ url: path });
}

function openDetail(item) {
  businessStore.detail = item;
  uni.navigateTo({ url: `/pages/life/second-detail?id=${item.id}` });
}

onMounted(() => {
  loadFirstPage();
  businessStore.fetchPublishes({ tabType: "publish", page: 1, pageSize: 60 });
});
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
