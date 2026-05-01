<template>
  <view class="page-container orders-page">
    <view class="page-header">
      <AppHeader title="我的订单" show-back>
        <template #right>
          <text class="orders-page__bell">♧</text>
        </template>
      </AppHeader>
    </view>
    <view class="page-body orders-page__body">
      <view class="orders-page__seg flex-between">
        <text :class="{ 'orders-page__active': orderType === 'all' }" @tap="switchType('all')">全部</text>
        <text :class="{ 'orders-page__active': orderType === 'run' }" @tap="switchType('run')">校园跑腿</text>
        <text :class="{ 'orders-page__active': orderType === 'second' }" @tap="switchType('second')">二手交易</text>
      </view>

      <StateBlock
        v-if="businessStore.isLoading || businessStore.error || !businessStore.orders.length"
        :loading="businessStore.isLoading"
        :error="businessStore.error"
        :empty="!businessStore.isLoading && !businessStore.orders.length"
        empty-text="暂无订单"
        @retry="loadOrders"
      />

      <view v-else>
        <view v-for="item in businessStore.orders" :key="item.id" class="orders-page__card">
          <view class="orders-page__head flex-between">
            <view class="flex-start">
              <IconBox class="orders-page__icon" :glyph="item.businessType === 'second' ? '▣' : '□'" />
              <view>
                <text class="orders-page__title">{{ item.businessTitle }}</text>
                <text class="orders-page__no">订单号: {{ item.orderNo }}</text>
              </view>
            </view>
            <text class="orders-page__status">{{ statusText(item.status) }}</text>
          </view>
          <text class="orders-page__line">{{ item.createTime }}</text>
          <view class="orders-page__footer flex-between">
            <text>合计 ¥{{ item.amount }}</text>
            <text>{{ item.payStatus === 1 ? "已支付" : "未支付" }}</text>
          </view>
        </view>
      </view>
    </view>
    <TabShell active="/pages/mine/index" />
  </view>
</template>

<script setup>
import { onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import IconBox from "@/components/IconBox.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useBusinessStore } from "@/store/business";

const businessStore = useBusinessStore();
const orderType = ref("all");

async function loadOrders() {
  try {
    await businessStore.fetchOrders({ orderType: orderType.value, page: 1, pageSize: 20 });
  } catch (error) {}
}

function switchType(value) {
  orderType.value = value;
  loadOrders();
}

function statusText(status) {
  if (status === 0) return "待处理";
  if (status === 1) return "进行中";
  if (status === 2) return "已完成";
  return "已结束";
}

onMounted(loadOrders);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.orders-page {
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

  &__seg {
    height: 96rpx;
    margin-bottom: $spacing-48;
    padding: $spacing-12;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__seg text {
    width: 33.33%;
    height: 72rpx;
    border-radius: $radius-lg;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 72rpx;
    text-align: center;
  }

  &__active {
    background: $surface_container_lowest;
    color: $primary !important;
  }

  &__card {
    margin-bottom: $spacing-32;
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__icon {
    width: 80rpx;
    height: 80rpx;
    margin-right: $spacing-24;
  }

  &__title {
    display: block;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__no,
  &__line,
  &__footer text:last-child {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__status {
    padding: $spacing-8 $spacing-20;
    border-radius: $radius-xl;
    background: $bg-info;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__line {
    display: block;
    margin-top: $spacing-28;
  }

  &__footer {
    margin-top: $spacing-32;
    padding-top: $spacing-28;
    box-shadow: inset 0 1rpx 0 $border-light;
  }

  &__footer text:first-child {
    color: $primary;
    font-size: $font-size-xl-rpx;
  }
}
</style>
