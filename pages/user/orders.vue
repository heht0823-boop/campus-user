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
        v-if="
          businessStore.isLoading ||
          businessStore.error ||
          !displayOrders.length
        "
        :loading="businessStore.isLoading"
        :error="businessStore.error"
        :empty="!businessStore.isLoading && !displayOrders.length"
        empty-text="暂无订单"
        @retry="loadOrders"
      />

      <VirtualList
        v-else
        :list="displayOrders"
        :item-h="110"
        :height="'calc(100vh - 340rpx)'"
        :loading="businessStore.isLoading"
        :total="businessStore.total"
        :page-size="businessStore.size || 20"
        @loadmore="loadMoreOrders"
      >
        <template #default="{ item }">
          <OrderCard :item="item" @select="openOrder" />
        </template>
      </VirtualList>
    </view>
    <TabShell active="/pages/mine/index" />
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import OrderCard from "@/components/life/OrderCard.vue";
import VirtualList from "@/components/VirtualList.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useBusinessStore } from "@/store/business";

const businessStore = useBusinessStore();
const orderType = ref("all");
const displayOrders = computed(() => {
  if (orderType.value === "all") return businessStore.orders;
  return businessStore.orders.filter(
    (item) => item.businessType === orderType.value,
  );
});

async function loadOrders(page = 1) {
  try {
    await businessStore.fetchOrders({
      orderType: orderType.value,
      page,
      pageSize: businessStore.size || 20,
    });
  } catch (error) {}
}

function loadMoreOrders() {
  const nextPage = businessStore.page + 1;
  businessStore.fetchOrders({
    orderType: orderType.value,
    page: nextPage,
    pageSize: businessStore.size || 20,
  });
}

function switchType(value) {
  orderType.value = value;
  loadOrders();
}

function openOrder(item) {
  uni.showToast({ title: item.orderNo || "订单详情", icon: "none" });
}

onMounted(loadOrders);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.orders-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: #f5f6ff;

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
    color: #667597;
    font-size: 26rpx;
    line-height: 76rpx;
    text-align: center;
  }

  &__active {
    background: #ffffff;
    color: #0069b7 !important;
  }
}
</style>
