<template>
  <view class="page-container recharge-page">
    <view class="page-header">
      <AppHeader title="充值中心" show-back />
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
          <view class="recharge-page__status">
            <image src="/static/icons/pay_status.png" mode="aspectFit" />
            <text>STATUS: {{ cardStore.card.status === 1 ? "正常使用" : "已挂失" }}</text>
          </view>
        </view>

        <text class="recharge-page__section">选择充值金额</text>
        <view class="recharge-page__amounts">
          <button
            v-for="item in amounts"
            :key="item"
            :class="{ 'recharge-page__amount--active': selectedAmount === item && !customAmount }"
            @tap="selectAmount(item)"
          >
            ¥{{ item }}
          </button>
        </view>

        <text class="recharge-page__section recharge-page__section--custom">自定义</text>
        <view class="recharge-page__custom flex-between">
          <text>请输入金额</text>
          <input v-model="customAmount" type="digit" placeholder="¥0.00" @input="handleCustomInput" />
        </view>

        <text class="recharge-page__section">支付方式</text>
        <view class="recharge-page__pay flex-between" @tap="wechatSelected = !wechatSelected">
          <view class="recharge-page__pay-main flex-start">
            <view class="recharge-page__wechat flex-center">
              <image src="/static/icons/pay_wechat.png" mode="aspectFit" />
            </view>
            <view>
              <text>微信支付</text>
              <text>WeChat Pay</text>
            </view>
          </view>
          <image class="recharge-page__check" :src="wechatSelected ? '/static/icons/pay_yes.png' : '/static/icons/pay_no.png'" mode="aspectFit" />
        </view>

        <button class="recharge-page__button" :class="{ 'recharge-page__button--disabled': isSubmitting }" :disabled="isSubmitting" @tap="submit">
          {{ isSubmitting ? "充值中..." : `确认充值 ¥${finalAmountText}` }}
        </button>
        <text class="recharge-page__tip">充值即代表您同意《校园支付服务协议》，充值金额仅限校园内部消费。</text>
      </template>
    </view>
    <TabShell active="/pages/education/index" />
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useCardStore } from "@/store/card";

const cardStore = useCardStore();
const amounts = [10, 20, 50, 100, 200, 500];
const selectedAmount = ref(50);
const customAmount = ref("");
const wechatSelected = ref(true);
const isSubmitting = ref(false);

const finalAmount = computed(() => {
  const value = customAmount.value ? Number(customAmount.value) : Number(selectedAmount.value);
  return Number.isFinite(value) ? value : 0;
});
const finalAmountText = computed(() => finalAmount.value.toFixed(2));

async function loadInfo() {
  try {
    await cardStore.fetchInfo();
  } catch (error) {}
}

function selectAmount(value) {
  selectedAmount.value = value;
  customAmount.value = "";
}

function handleCustomInput() {
  if (customAmount.value) {
    selectedAmount.value = 0;
  }
}

async function submit() {
  if (isSubmitting.value) return;
  if (!wechatSelected.value) {
    uni.showToast({ title: "请选择支付方式", icon: "none" });
    return;
  }
  if (finalAmount.value <= 0) {
    uni.showToast({ title: "请输入有效充值金额", icon: "none" });
    return;
  }
  isSubmitting.value = true;
  try {
    await cardStore.recharge({ cardId: cardStore.card.id, amount: finalAmount.value });
    uni.showToast({ title: "充值成功", icon: "none" });
    customAmount.value = "";
    selectedAmount.value = 50;
  } catch (error) {
    uni.showToast({ title: "充值失败，请稍后重试", icon: "none" });
  } finally {
    isSubmitting.value = false;
  }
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
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-56;
  }

  &__kicker {
    display: block;
    color: $primary;
    font-size: $font-size-xs-rpx;
    letter-spacing: 4rpx;
  }

  &__title {
    display: block;
    margin: $spacing-12 0 $spacing-40;
    color: $text-primary;
    font-size: $font-size-3xl-rpx;
    line-height: 1.1;
  }

  &__balance {
    padding: $spacing-56 $spacing-64;
    border-radius: $radius-2xl;
    background: linear-gradient(135deg, #096db2, #00518c);
    color: $on_primary;
    box-shadow: 0 18rpx 44rpx rgba(0, 93, 167, 0.22);
  }

  &__balance > text {
    display: block;
  }

  &__balance > text:first-child {
    color: rgba(255, 255, 255, 0.64);
    font-size: $font-size-sm-rpx;
  }

  &__balance > text:nth-child(2) {
    margin: $spacing-16 0 $spacing-36;
    font-size: 60rpx;
    line-height: 1.1;
  }

  &__status {
    display: inline-flex;
    align-items: center;
    padding: $spacing-8 $spacing-18;
    border-radius: $radius-xl;
    background: rgba(255, 255, 255, 0.14);
    color: rgba(255, 255, 255, 0.82);
    font-size: $font-size-xs-rpx;
  }

  &__status image {
    width: 24rpx;
    height: 24rpx;
    margin-right: $spacing-8;
  }

  &__section {
    display: block;
    margin: $spacing-56 0 $spacing-20;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__section--custom {
    margin-top: $spacing-32;
  }

  &__amounts {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: $spacing-6;
  }

  &__amounts button {
    min-width: 0;
    height: 88rpx;
    border-radius: $radius-lg;
    background: $surface_container_low;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__amount--active {
    background: #4a9bea !important;
    color: $on_primary !important;
    box-shadow: 0 18rpx 32rpx rgba(74, 155, 234, 0.26);
  }

  &__custom {
    min-height: 96rpx;
  }

  &__custom text {
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__custom input {
    width: 284rpx;
    height: 96rpx;
    border-radius: $radius-lg;
    background: $surface_container_low;
    color: $text-primary;
    font-size: $font-size-base-rpx;
    text-align: center;
  }

  &__pay {
    min-height: 128rpx;
    padding: 0 $spacing-32;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 12rpx 36rpx rgba(42, 78, 148, 0.08);
  }

  &__wechat {
    width: 76rpx;
    height: 76rpx;
    margin-right: $spacing-24;
    border-radius: $radius-full;
  }

  &__wechat image {
    width: 48rpx;
    height: 48rpx;
  }

  &__pay-main text:first-child {
    display: block;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__pay-main text:last-child {
    display: block;
    margin-top: $spacing-6;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__check {
    width: 42rpx;
    height: 42rpx;
  }

  &__button {
    height: 104rpx;
    margin-top: $spacing-56;
    border-radius: 52rpx;
    background: linear-gradient(135deg, #096db2, #63aefe);
    color: $on_primary;
    font-size: $font-size-lg-rpx;
    box-shadow: 0 18rpx 40rpx rgba(0, 103, 182, 0.22);
  }

  &__button--disabled {
    opacity: 0.72;
  }

  &__tip {
    display: block;
    margin: $spacing-40 $spacing-40 0;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    line-height: 1.7;
    text-align: center;
  }
}
</style>
