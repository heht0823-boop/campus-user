<template>
  <view class="page-container card-page">
    <view class="page-header">
      <AppHeader title="校园卡" show-back />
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
        <view class="card-page__seg">
          <text class="card-page__seg-active">卡片信息</text>
          <text @tap="go('/pages/card/stats')">消费统计</text>
        </view>

        <view class="card-page__pass">
          <view class="card-page__rings"></view>
          <image class="card-page__decoration" src="/static/icons/card_deraction.png" mode="aspectFit" />
          <text class="card-page__brand">ACADEMIC ATELIER</text>
          <text class="card-page__pass-name">Campus Pass</text>
          <text class="card-page__kicker">CURRENT BALANCE</text>
          <text class="card-page__balance">¥ {{ money(cardStore.card.balance) }}</text>
          <text class="card-page__kicker">CARD HOLDER</text>
          <view class="card-page__holder flex-between">
            <text>{{ userName || "未命名用户" }}</text>
            <text>{{ maskCardNo(cardStore.card.cardNo || cardStore.card.cardId) }}</text>
          </view>
        </view>

        <view class="card-page__actions">
          <view v-for="item in actions" :key="item.text" class="card-page__action" @tap="go(item.path)">
            <view class="card-page__action-box flex-center">
              <image :src="item.icon" mode="aspectFit" />
            </view>
            <text>{{ item.text }}</text>
          </view>
        </view>

        <view v-if="cardStore.consumptionStats" class="card-page__month">
          <view class="card-page__month-head flex-between">
            <view>
              <text>本月支出</text>
              <text>{{ monthRange }}</text>
            </view>
            <view>
              <text>¥ {{ money(cardStore.consumptionStats.monthTotal) }}</text>
              <text>本月已按真实流水汇总</text>
            </view>
          </view>

          <view class="card-page__bars">
            <view class="card-page__bar-card">
              <image src="/static/icons/card_eat.png" mode="aspectFit" />
              <text>餐饮美食</text>
              <view class="card-page__bar-track"><view :style="{ width: `${eatPercent}%` }"></view></view>
            </view>
            <view class="card-page__bar-card">
              <image src="/static/icons/card_shop.png" mode="aspectFit" />
              <text>超市购物</text>
              <view class="card-page__bar-track card-page__bar-track--green"><view :style="{ width: `${shopPercent}%` }"></view></view>
            </view>
          </view>
        </view>

        <view class="card-page__section flex-between">
          <text>最近交易</text>
          <text @tap="go('/pages/card/records')">全部流水</text>
        </view>

        <view v-if="cardStore.records.length" class="card-page__records">
          <view v-for="item in cardStore.records" :key="item.id" class="card-page__record">
            <view class="card-page__record-icon flex-center" :class="{ 'card-page__record-icon--income': item.type === 1 }">
              <image :src="recordIcon(item)" mode="aspectFit" />
            </view>
            <view class="card-page__record-copy">
              <text class="card-page__record-title ellipsis">{{ recordTitle(item) }}</text>
              <text class="card-page__record-time">{{ formatTime(item.createTime) }}</text>
            </view>
            <text class="card-page__record-money" :class="{ 'card-page__record-money--income': item.type === 1 }">
              {{ item.type === 1 ? "+" : "-" }} ¥ {{ money(item.amount) }}
            </text>
          </view>
        </view>
        <view v-else class="card-page__empty">暂无交易记录</view>
      </template>
    </view>
    <TabShell active="/pages/life/index" />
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
const eatPercent = computed(() => Number(cardStore.consumptionStats?.eatingPercent || 0));
const shopPercent = computed(() => Number(cardStore.consumptionStats?.shoppingPercent || 0));
const monthRange = computed(() => {
  const now = new Date();
  return `${now.getFullYear()}年${now.getMonth() + 1}月`;
});

const actions = [
  { text: "充值", path: "/pages/card/recharge", icon: "/static/icons/card_recharge.png" },
  { text: "账单", path: "/pages/card/records", icon: "/static/icons/card_check.png" },
  { text: "付款码", path: "/pages/card/paycode", icon: "/static/icons/card_pay.png" },
  { text: "挂失", path: "/pages/card/loss", icon: "/static/icons/card_lost.png" },
];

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

function maskCardNo(value) {
  const text = String(value || "");
  if (!text) return "**** ****";
  return `**** **** ${text.slice(-4)}`;
}

function formatTime(value) {
  return value ? String(value).slice(5, 16).replace("T", " ") : "";
}

function recordIcon(item) {
  if (item.type === 1) return "/static/icons/card_recharge.png";
  const text = String(item.location || "");
  if (text.includes("超市")) return "/static/icons/card_shop.png";
  if (text.includes("食堂") || text.includes("餐饮")) return "/static/icons/card_eat.png";
  return "/static/icons/card_pay.png";
}

function recordTitle(item) {
  const orderNo = String(item.orderNo || "");
  if (orderNo.startsWith("ADMIN-REFUND") || orderNo.startsWith("REFUND")) return "订单退款";
  if (
    orderNo.startsWith("ADMIN-SETTLE") ||
    orderNo.startsWith("SETTLE") ||
    orderNo.startsWith("INCOME")
  ) {
    return "订单结算";
  }
  if (orderNo.startsWith("RECHARGE")) return "校园卡充值";
  if (orderNo.startsWith("PAYCODE")) return item.location || "校园商户";
  if (orderNo.startsWith("PAY-")) return "订单支付";
  if (orderNo.startsWith("ADMIN")) return "余额调整";
  return item.location || (item.type === 1 ? "校园卡收入" : "校园卡消费");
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
    padding: $spacing-16 $spacing-32 $spacing-48;
  }

  &__seg {
    display: flex;
    height: 96rpx;
    margin: $spacing-16 $spacing-32 $spacing-48;
    padding: $spacing-10;
    border-radius: 48rpx;
    background: $surface_container_low;
  }

  &__seg text {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1;
    border-radius: 38rpx;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__seg-active {
    background: $surface_container_lowest;
    color: $text-primary !important;
    box-shadow: $shadow-sm;
  }

  &__pass {
    position: relative;
    min-height: 340rpx;
    padding: $spacing-48 $spacing-56;
    border-radius: $radius-2xl;
    background: $gradient-primary;
    color: $on_primary;
    box-shadow: 0 18rpx 44rpx rgba(47, 107, 255, 0.22);
    overflow: hidden;
  }

  &__rings,
  &__rings::before {
    position: absolute;
    border: 6rpx solid rgba(255, 255, 255, 0.16);
    border-radius: $radius-full;
    content: "";
  }

  &__rings {
    right: -110rpx;
    top: -140rpx;
    width: 330rpx;
    height: 330rpx;
  }

  &__decoration {
    position: absolute;
    top: $spacing-56;
    right: $spacing-56;
    width: 54rpx;
    height: 54rpx;
    z-index: 1;
  }

  &__rings::before {
    right: -76rpx;
    top: -76rpx;
    width: 430rpx;
    height: 430rpx;
  }

  &__brand,
  &__kicker,
  &__pass-name,
  &__balance {
    position: relative;
    display: block;
  }

  &__brand,
  &__kicker {
    opacity: 0.78;
    font-size: $font-size-xs-rpx;
    letter-spacing: 4rpx;
  }

  &__pass-name {
    margin-top: $spacing-14;
    font-size: $font-size-2xl-rpx;
    line-height: 1.1;
  }

  &__balance {
    margin: $spacing-12 0 $spacing-28;
    font-size: 60rpx;
    line-height: 1.1;
  }

  &__holder {
    position: relative;
    margin-top: $spacing-10;
    font-size: $font-size-sm-rpx;
    letter-spacing: 2rpx;
  }

  &__actions {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: $spacing-24;
    margin: $spacing-56 0;
  }

  &__action {
    text-align: center;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__action-box {
    width: 96rpx;
    height: 96rpx;
    margin: 0 auto $spacing-16;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-sm;
  }

  &__action-box image {
    width: 46rpx;
    height: 46rpx;
  }

  &__month {
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 18rpx 44rpx rgba(16, 42, 86, 0.08);
  }

  &__month-head text {
    display: block;
  }

  &__month-head view:first-child text:first-child {
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__month-head view:first-child text:last-child,
  &__month-head view:last-child text:last-child {
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__month-head view:last-child {
    text-align: right;
  }

  &__month-head view:last-child text:first-child {
    color: $tertiary;
    font-size: $font-size-xl-rpx;
  }

  &__bars {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: $spacing-8;
    margin-top: $spacing-32;
  }

  &__bar-card {
    padding: $spacing-24;
    border-radius: $radius-lg;
    background: $surface_container_low;
  }

  &__bar-card image {
    width: 36rpx;
    height: 36rpx;
  }

  &__bar-card > text {
    display: block;
    margin-top: $spacing-14;
    color: $text-primary;
    font-size: $font-size-xs-rpx;
  }

  &__bar-track {
    height: 10rpx;
    margin-top: $spacing-18;
    border-radius: $radius-sm;
    background: $surface_container_high;
    overflow: hidden;
  }

  &__bar-track view {
    height: 100%;
    border-radius: $radius-sm;
    background: $primary;
  }

  &__bar-track--green view {
    background: $tertiary;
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
    min-height: 132rpx;
    margin-bottom: $spacing-24;
    padding: $spacing-24 $spacing-32;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 12rpx 36rpx rgba(16, 42, 86, 0.08);
  }

  &__record-icon {
    flex-shrink: 0;
    width: 72rpx;
    height: 72rpx;
    margin-right: $spacing-24;
    border-radius: $radius-lg;
    background: #d7e5ff;
  }

  &__record-icon--income {
    background: #d4f8c9;
  }

  &__record-icon image {
    width: 42rpx;
    height: 42rpx;
  }

  &__record-copy {
    flex: 1;
    min-width: 0;
    margin-right: $spacing-20;
  }

  &__record-title,
  &__record-time {
    display: block;
  }

  &__record-title {
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__record-time {
    margin-top: $spacing-6;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__record-money {
    flex-shrink: 0;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__record-money--income {
    color: $tertiary;
  }

  &__empty {
    padding: $spacing-40 0;
    color: $text-placeholder;
    font-size: $font-size-sm-rpx;
    text-align: center;
  }
}
</style>
