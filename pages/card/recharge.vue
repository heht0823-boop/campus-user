<template>
  <view class="page-container recharge-page">
    <view class="page-header">
      <AppHeader title="充值中心" show-back>
        <template #right><text class="recharge-page__more">...</text></template>
      </AppHeader>
    </view>
    <view class="page-body recharge-page__body">
      <text class="recharge-page__kicker">PAYMENT & FINANCE</text>
      <text class="recharge-page__title">卡片充值</text>

      <StateBlock
        v-if="cardStore.isLoading || cardStore.error || !cardStore.card"
        :loading="cardStore.isLoading"
        :error="cardStore.error"
        :empty="!cardStore.isLoading && !cardStore.card"
        empty-text="暂无校园卡信息"
        @retry="loadInfo"
      />

      <template v-else>
        <view class="recharge-page__balance">
          <text>当前余额</text>
          <text>¥ {{ money(cardStore.card.balance) }}</text>
          <text>STATUS: {{ cardStore.card.status === 1 ? "正常使用" : "已挂失" }}</text>
        </view>
        <text class="recharge-page__section">选择充值金额</text>
        <view class="recharge-page__amounts flex-between">
          <button v-for="item in amounts" :key="item" :class="{ 'recharge-page__amount--active': amount === item }" @tap="amount = item">¥{{ item }}</button>
        </view>
        <text class="recharge-page__section">自定义</text>
        <view class="recharge-page__custom flex-between">
          <text>请输入金额</text>
          <input v-model="customAmount" type="digit" placeholder="¥0.00" />
        </view>
        <text class="recharge-page__section">支付方式</text>
        <view class="recharge-page__pay flex-between">
          <view class="flex-start">
            <IconBox class="recharge-page__pay-icon" glyph="微" tone="green" />
            <view><text>微信支付</text><text>WeChat Pay</text></view>
          </view>
          <text>●</text>
        </view>
        <button class="recharge-page__button" @tap="submit">确认充值 ¥{{ finalAmount }}</button>
      </template>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import IconBox from "@/components/IconBox.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useCardStore } from "@/store/card";

const cardStore = useCardStore();
const amounts = [10, 20, 50, 100, 200, 500];
const amount = ref(50);
const customAmount = ref("");
const finalAmount = computed(() => Number(customAmount.value || amount.value).toFixed(2));

async function loadInfo() {
  try {
    await cardStore.fetchInfo();
  } catch (error) {}
}

async function submit() {
  try {
    await cardStore.recharge({ cardId: cardStore.card.id, amount: Number(finalAmount.value) });
    uni.showToast({ title: "充值成功", icon: "none" });
  } catch (error) {}
}

function money(value) {
  return Number(value || 0).toFixed(2);
}

onMounted(loadInfo);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.recharge-page {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-56;
  }

  &__more {
    color: $primary;
    font-size: $font-size-lg-rpx;
  }

  &__kicker {
    color: $primary;
    font-size: $font-size-xs-rpx;
    letter-spacing: 4rpx;
  }

  &__title {
    display: block;
    margin: $spacing-12 0 $spacing-40;
    color: $text-primary;
    font-size: $font-size-3xl-rpx;
  }

  &__balance {
    padding: $spacing-56;
    border-radius: $radius-2xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
  }

  &__balance text {
    display: block;
  }

  &__balance text:first-child,
  &__balance text:last-child {
    opacity: 0.7;
    font-size: $font-size-sm-rpx;
  }

  &__balance text:nth-child(2) {
    margin: $spacing-16 0 $spacing-32;
    font-size: $font-size-4xl-rpx;
  }

  &__section {
    display: block;
    margin: $spacing-40 0 $spacing-20;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__amounts button {
    width: 15%;
    height: 88rpx;
    border-radius: $radius-lg;
    background: $surface_container_low;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__amount--active {
    background: $primary_container !important;
    color: $on_primary !important;
    box-shadow: $shadow-md;
  }

  &__custom input {
    width: 280rpx;
    height: 88rpx;
    border-radius: $radius-lg;
    background: $surface_container_low;
    text-align: center;
  }

  &__custom text {
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__pay {
    padding: $spacing-32;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__pay-icon {
    width: 72rpx;
    height: 72rpx;
    margin-right: $spacing-24;
  }

  &__pay view view text:first-child {
    display: block;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__pay view view text:last-child {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__pay > text {
    color: $success-color;
    font-size: $font-size-lg-rpx;
  }

  &__button {
    height: 104rpx;
    margin-top: $spacing-56;
    border-radius: 52rpx;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-base-rpx;
  }
}
</style>
