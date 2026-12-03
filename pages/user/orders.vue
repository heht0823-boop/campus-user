<template>
  <view class="page-container orders-page">
    <view class="page-header">
      <AppHeader title="我的订单" show-back>
        <template #right>
          <image
            class="orders-page__bell icon-size"
            src="/static/icons/order-notice.png"
            mode="aspectFit"
          />
        </template>
      </AppHeader>
    </view>
    <view class="page-body orders-page__body">
      <view class="orders-page__seg flex-between">
        <text
          :class="{ 'orders-page__active': orderType === 'all' }"
          @tap="switchType('all')"
          >全部</text
        >
        <text
          :class="{ 'orders-page__active': orderType === 'run' }"
          @tap="switchType('run')"
          >校园跑腿</text
        >
        <text
          :class="{ 'orders-page__active': orderType === 'second' }"
          @tap="switchType('second')"
          >二手交易</text
        >
      </view>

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
          class="orders-page__card"
        >
          <OrderCard :item="item" @select="openOrder(item)" @repurchase="repurchase(item)" />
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
        empty-text="暂无订单"
      />
    </view>
    <TabShell active="/pages/mine/index" />
  </view>
</template>

<script setup>
import { onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import OrderCard from "@/components/life/OrderCard.vue";
import LoadMore from "@/components/LoadMore.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useBusinessStore } from "@/store/business";
import { usePagingList } from "@/composables/usePagingList";

const businessStore = useBusinessStore();
const orderType = ref("all");

const {
  list,
  loading,
  finished,
  error,
  loadFirstPage,
} = usePagingList({
  requestFn: (page, pageSize) =>
    businessStore.fetchOrders({
      orderType: orderType.value,
      page,
      pageSize,
      append: page > 1,
    }),
  pageSize: 20,
  getList: (res) => res.list || [],
  getTotal: (res) => res.total || 0,
});

async function switchType(value) {
  orderType.value = value;
  await loadFirstPage();
}

function openOrder(item) {
  uni.navigateTo({ url: `/pages/user/order-detail?id=${item.id}` });
}

function repurchase(item) {
  if (!item.businessId) return;
  uni.navigateTo({ url: `/pages/life/second-detail?id=${item.businessId}` });
}

onMounted(loadFirstPage);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.orders-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: 24rpx 52rpx 54rpx;
  }

  &__bell {
    display: block;
  }

  &__seg {
    height: 96rpx;
    margin-bottom: 44rpx;
    padding: 10rpx;
    border-radius: 28rpx;
    background: #e9eefc;
  }

  &__seg text {
    width: 33.33%;
    height: 72rpx;
    border-radius: 20rpx;
    color: $text-secondary;
    font-size: 26rpx;
    line-height: 76rpx;
    text-align: center;
  }

  &__active {
    background: #ffffff;
    color: $primary !important;
  }

  &__card {
    margin-bottom: 24rpx;
  }
}
</style>
