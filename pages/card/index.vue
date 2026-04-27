<template>
  <view class="page-container card-page">
    <view class="page-header">
      <AppHeader title="校园卡" show-back>
        <template #right>
          <image class="card-page__avatar" src="http://default.png" mode="aspectFill" />
        </template>
      </AppHeader>
    </view>
    <view class="page-body card-page__body">
      <StateBlock
        v-if="cardStore.isLoading || cardStore.error || !cardStore.card"
        :loading="cardStore.isLoading"
        :error="cardStore.error"
        :empty="!cardStore.isLoading && !cardStore.card"
        empty-text="暂无校园卡信息"
        @retry="loadInfo"
      />

      <template v-else>
        <view class="card-page__seg flex-between">
          <text class="card-page__active">卡片信息</text>
          <text @tap="go('/pages/card/stats')">消费统计</text>
        </view>

        <view class="card-page__pass">
          <text>ACADEMIC ATELIER</text>
          <text>Campus Pass</text>
          <text>CURRENT BALANCE</text>
          <text>¥ {{ money(cardStore.card.balance) }}</text>
          <text>CARD HOLDER</text>
          <text>{{ userName }}</text>
        </view>

        <view class="card-page__actions flex-between">
          <view @tap="go('/pages/card/recharge')"><image src="http://default.png" mode="aspectFit" /><text>充值</text></view>
          <view @tap="go('/pages/card/records')"><image src="http://default.png" mode="aspectFit" /><text>账单</text></view>
          <view @tap="go('/pages/card/paycode')"><image src="http://default.png" mode="aspectFit" /><text>付款码</text></view>
          <view @tap="go('/pages/card/loss')"><image src="http://default.png" mode="aspectFit" /><text>挂失</text></view>
        </view>

        <view v-if="cardStore.consumptionStats" class="card-page__month">
          <view class="flex-between">
            <view>
              <text>本月支出</text>
              <text>消费统计</text>
            </view>
            <view>
              <text>¥ {{ money(cardStore.consumptionStats.monthTotal) }}</text>
              <text>BUDGET LEFT: {{ 100 - Number(cardStore.consumptionStats.eatingPercent || 0) }}%</text>
            </view>
          </view>
          <view class="card-page__bars flex-between">
            <view><text>餐饮美食</text><view><view :style="{ width: `${cardStore.consumptionStats.eatingPercent || 0}%` }"></view></view></view>
            <view><text>超市购物</text><view><view :style="{ width: `${cardStore.consumptionStats.shoppingPercent || 0}%` }"></view></view></view>
          </view>
        </view>

        <view class="card-page__section flex-between">
          <text>最近交易</text>
          <text @tap="go('/pages/card/records')">全部流水</text>
        </view>
        <view v-for="item in cardStore.records" :key="item.id" class="card-page__record">
          <image src="http://default.png" mode="aspectFit" />
          <view>
            <text>{{ item.location || item.typeText }}</text>
            <text>{{ formatTime(item.createTime) }}</text>
          </view>
          <text>{{ item.type === 1 ? "+" : "-" }} ¥ {{ money(item.amount) }}</text>
        </view>
      </template>
    </view>
    <TabShell active="/pages/education/index" />
  </view>
</template>

<script setup>
import { computed, onMounted } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useCardStore } from "@/store/card";
import { useUserStore } from "@/store/user";

const cardStore = useCardStore();
const userStore = useUserStore();
const userName = computed(() => userStore.detail?.name || "");

async function loadInfo() {
  try {
    await Promise.all([cardStore.fetchInfo({ page: 1, pageSize: 5 }), userStore.fetchProfile()]);
  } catch (error) {}
}

function go(path) {
  uni.navigateTo({ url: path });
}

function money(value) {
  return Number(value || 0).toFixed(2);
}

function formatTime(value) {
  return value ? String(value).slice(5, 16).replace("T", " ") : "";
}

onMounted(loadInfo);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.card-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: $spacing-32;
  }

  &__avatar {
    width: 64rpx;
    height: 64rpx;
    border-radius: $radius-full;
  }

  &__seg {
    height: 96rpx;
    margin-bottom: $spacing-48;
    padding: $spacing-12;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__seg text {
    width: 50%;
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

  &__pass {
    padding: $spacing-56 $spacing-48;
    border-radius: $radius-2xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    box-shadow: $shadow-md;
  }

  &__pass text {
    display: block;
  }

  &__pass text:nth-child(1),
  &__pass text:nth-child(3),
  &__pass text:nth-child(5) {
    opacity: 0.7;
    font-size: $font-size-xs-rpx;
    letter-spacing: 4rpx;
  }

  &__pass text:nth-child(2) {
    margin-top: $spacing-12;
    font-size: $font-size-2xl-rpx;
  }

  &__pass text:nth-child(4) {
    margin: $spacing-12 0 $spacing-32;
    font-size: $font-size-4xl-rpx;
  }

  &__actions {
    margin: $spacing-56 0;
  }

  &__actions view {
    width: 22%;
    text-align: center;
    color: $text-primary;
    font-size: $font-size-xs-rpx;
  }

  &__actions image {
    width: 88rpx;
    height: 88rpx;
    margin-bottom: $spacing-12;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
  }

  &__month,
  &__record {
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__month {
    padding: $spacing-40;
  }

  &__month text:first-child {
    display: block;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__month text:last-child {
    display: block;
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__month > view:first-child > view:last-child {
    text-align: right;
  }

  &__month > view:first-child > view:last-child text:first-child {
    color: $tertiary;
  }

  &__bars {
    margin-top: $spacing-32;
  }

  &__bars > view {
    width: 48%;
    padding: $spacing-28;
    border-radius: $radius-lg;
    background: $surface_container_low;
  }

  &__bars > view > view {
    height: 10rpx;
    margin-top: $spacing-20;
    border-radius: $radius-sm;
    background: $surface_container_high;
  }

  &__bars > view > view > view {
    height: 10rpx;
    border-radius: $radius-sm;
    background: $primary;
  }

  &__section {
    margin: $spacing-56 0 $spacing-24;
  }

  &__section text:first-child {
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__section text:last-child {
    color: $primary;
    font-size: $font-size-sm-rpx;
  }

  &__record {
    display: flex;
    align-items: center;
    min-height: 112rpx;
    margin-bottom: $spacing-24;
    padding: $spacing-24;
  }

  &__record image {
    width: 72rpx;
    height: 72rpx;
    margin-right: $spacing-24;
  }

  &__record view {
    flex: 1;
  }

  &__record view text:first-child {
    display: block;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__record view text:last-child {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__record > text {
    color: $primary;
    font-size: $font-size-base-rpx;
  }
}
</style>
