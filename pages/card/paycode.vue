<template>
  <view class="page-container paycode-page">
    <view class="page-header">
      <AppHeader title="付款码" show-back>
        <template #right><text class="paycode-page__more">⋯</text></template>
      </AppHeader>
    </view>
    <view class="page-body paycode-page__body">
      <StateBlock v-if="cardStore.isLoading || cardStore.error || !cardStore.card" :loading="cardStore.isLoading" :error="cardStore.error" :empty="!cardStore.isLoading && !cardStore.card" @retry="loadInfo" />
      <template v-else>
        <view class="paycode-page__panel">
          <view class="paycode-page__brand flex-between"><text>校园付</text><text>DIGITAL CAMPUS CARD</text></view>
          <view class="paycode-page__barcode">{{ cardStore.card.cardNo }}</view>
          <image class="paycode-page__qr" src="http://default.png" mode="aspectFit" />
          <text class="paycode-page__tip">请向扫描枪出示二维码</text>
        </view>
        <view class="paycode-page__info flex-between">
          <view><text>校园卡号</text><text>{{ cardStore.card.cardNo }}</text></view>
          <view><text>当前余额</text><text>¥ {{ money(cardStore.card.balance) }}</text></view>
        </view>
        <view class="paycode-page__buttons flex-between">
          <button @tap="loadInfo">刷新二维码</button>
          <button @tap="goRecharge">前往充值</button>
        </view>
      </template>
    </view>
  </view>
</template>

<script setup>
import { onMounted } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useCardStore } from "@/store/card";

const cardStore = useCardStore();

async function loadInfo() {
  try {
    await cardStore.fetchInfo();
  } catch (error) {}
}

function goRecharge() {
  uni.navigateTo({ url: "/pages/card/recharge" });
}

function money(value) {
  return Number(value || 0).toFixed(2);
}

onMounted(loadInfo);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.paycode-page {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-40;
  }

  &__more {
    color: $primary;
    font-size: $font-size-xl-rpx;
  }

  &__panel,
  &__info {
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__panel {
    padding: $spacing-56 $spacing-40;
    text-align: center;
  }

  &__brand {
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__brand text:last-child {
    color: $text-placeholder;
    font-size: 20rpx;
    letter-spacing: 3rpx;
  }

  &__barcode {
    height: 112rpx;
    margin: $spacing-40 0;
    border-radius: $radius-lg;
    background: $surface_container_low;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    line-height: 112rpx;
    letter-spacing: 4rpx;
  }

  &__qr {
    width: 300rpx;
    height: 300rpx;
    background: $surface_container;
  }

  &__tip {
    display: block;
    margin-top: $spacing-32;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__info {
    margin: $spacing-40 0;
    padding: $spacing-32;
  }

  &__info text:first-child {
    display: block;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__info text:last-child {
    display: block;
    margin-top: $spacing-8;
    color: $primary;
    font-size: $font-size-lg-rpx;
  }

  &__buttons button {
    width: 48%;
    height: 88rpx;
    border-radius: $radius-lg;
    color: $primary;
    background: $surface_container_low;
    font-size: $font-size-sm-rpx;
  }

  &__buttons button:last-child {
    color: $on_primary;
    background: linear-gradient(135deg, $primary, $primary_container);
  }
}
</style>
