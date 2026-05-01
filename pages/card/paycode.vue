<template>
  <view class="page-container paycode-page">
    <view class="page-header">
      <AppHeader title="付款码" show-back>
      </AppHeader>
    </view>

    <view class="page-body paycode-page__body">
      <StateBlock
        v-if="cardStore.isLoading || cardStore.error || !cardStore.payCode"
        :loading="cardStore.isLoading"
        :error="cardStore.error"
        :empty="!cardStore.isLoading && !cardStore.payCode"
        empty-text="暂无付款码"
        @retry="loadInfo"
      />

      <template v-else>
        <view class="paycode-page__panel">
          <view class="paycode-page__brand flex-between">
            <view class="flex-start">
              <view class="paycode-page__brand-icon flex-center">
                <image src="/static/icons/recharge_deraction.png" mode="aspectFit" />
              </view>
              <text>校园付</text>
            </view>
            <text>DIGITAL CAMPUS CARD</text>
          </view>

          <view class="paycode-page__barcode">
            <text>{{ barcodeText }}</text>
          </view>

          <view class="paycode-page__qr flex-center">
            <image src="/static/images/recharge_code.png" mode="aspectFit" />
          </view>
          <text class="paycode-page__tip">请向扫描枪出示二维码</text>
        </view>

        <view class="paycode-page__info">
          <view class="paycode-page__info-left flex-start">
            <view class="paycode-page__info-icon flex-center">
              <image src="/static/icons/card_id.png" mode="aspectFit" />
            </view>
            <view class="paycode-page__card-copy">
              <text>校园卡号</text>
              <text class="ellipsis">{{ cardStore.payCode.cardNo }}</text>
            </view>
          </view>
          <view class="paycode-page__balance-copy">
            <text>当前余额</text>
            <text>¥ {{ money(cardStore.payCode.balance) }}</text>
          </view>
        </view>

        <view class="paycode-page__buttons flex-between">
          <button class="paycode-page__refresh" @tap="loadInfo">
            <image src="/static/icons/refresh_code.png" mode="aspectFit" />
            <text>刷新二维码</text>
          </button>
          <button class="paycode-page__recharge" @tap="goRecharge">
            <image src="/static/icons/go_pay.png" mode="aspectFit" />
            <text>前往充值</text>
          </button>
        </view>

        <view class="paycode-page__section flex-start">
          <view></view>
          <text>使用须知</text>
        </view>

        <view class="paycode-page__notice">
          <view class="paycode-page__notice-item">
            <image src="/static/icons/pay_safe.png" mode="aspectFit" />
            <view>
              <text>支付安全</text>
              <text>付款码每分钟自动更新，请勿截图发送给他人，以免造成财产损失。</text>
            </view>
          </view>
          <view class="paycode-page__notice-item">
            <image src="/static/icons/offline_pay.png" mode="aspectFit" />
            <view>
              <text>离线支付</text>
              <text>支持在弱网环境下进行小额支付，余额变动将在网络恢复后同步。</text>
            </view>
          </view>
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

const cardStore = useCardStore();
const barcodeText = computed(() => cardStore.payCode?.barcode || cardStore.payCode?.cardNo || "");

async function loadInfo() {
  try {
    await cardStore.fetchPayCode();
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
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: $spacing-32 $spacing-32 $spacing-56;
  }

  &__more {
    width: 38rpx;
    height: 38rpx;
  }

  &__panel {
    padding: $spacing-56 $spacing-56 $spacing-48;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 18rpx 44rpx rgba(42, 78, 148, 0.08);
    text-align: center;
  }

  &__brand {
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__brand-icon {
    width: 60rpx;
    height: 60rpx;
    margin-right: $spacing-16;
    border-radius: $radius-lg;
    background: linear-gradient(135deg, $primary, $primary_container);
  }

  &__brand-icon image {
    width: 32rpx;
    height: 32rpx;
  }

  &__brand > text {
    color: $text-placeholder;
    font-size: 20rpx;
    letter-spacing: 4rpx;
  }

  &__barcode {
    position: relative;
    height: 128rpx;
    margin: $spacing-40 0 $spacing-48;
    border-radius: $radius-lg;
    background:
      repeating-linear-gradient(
        90deg,
        transparent 0,
        transparent 20rpx,
        #566684 20rpx,
        #566684 26rpx,
        transparent 26rpx,
        transparent 38rpx,
        #566684 38rpx,
        #566684 44rpx
      ),
      $surface_container_low;
    background-size: 420rpx 72rpx, auto;
    background-position: center 22rpx, 0 0;
    background-repeat: no-repeat;
  }

  &__barcode text {
    position: absolute;
    left: 0;
    right: 0;
    bottom: $spacing-12;
    color: $text-secondary;
    font-size: 20rpx;
    letter-spacing: 3rpx;
  }

  &__qr {
    width: 360rpx;
    height: 360rpx;
    margin: 0 auto;
    border-radius: $radius-lg;
    background: $surface_container;
  }

  &__qr image {
    width: 320rpx;
    height: 320rpx;
  }

  &__tip {
    display: block;
    margin-top: $spacing-36;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__info {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 128rpx;
    margin: $spacing-48 0 $spacing-36;
    padding: 0 $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_low;
  }

  &__info-left {
    flex: 1;
    min-width: 0;
    margin-right: $spacing-24;
  }

  &__info-icon {
    flex-shrink: 0;
    width: 72rpx;
    height: 72rpx;
    margin-right: $spacing-24;
    border-radius: $radius-xl;
    background: #cfe0ff;
  }

  &__info-icon image {
    width: 40rpx;
    height: 40rpx;
  }

  &__card-copy {
    flex: 1;
    min-width: 0;
  }

  &__balance-copy {
    flex: 0 0 176rpx;
    width: 176rpx;
    text-align: right;
  }

  &__info text:first-child {
    display: block;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__info text:last-child {
    display: block;
    margin-top: $spacing-8;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__balance-copy text:last-child {
    color: $primary;
    font-size: $font-size-xl-rpx;
  }

  &__buttons button {
    width: 48%;
    height: 96rpx;
    border-radius: $radius-lg;
    font-size: $font-size-sm-rpx;
  }

  &__buttons image {
    width: 30rpx;
    height: 30rpx;
    margin-right: $spacing-12;
  }

  &__refresh {
    background: #dce7ff;
    color: $primary;
  }

  &__recharge {
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    box-shadow: $shadow-md;
  }

  &__section {
    margin: $spacing-48 0 $spacing-24;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__section view {
    width: 6rpx;
    height: 32rpx;
    margin-right: $spacing-16;
    border-radius: $radius-sm;
    background: $primary;
  }

  &__notice-item {
    display: flex;
    align-items: center;
    min-height: 132rpx;
    margin-bottom: $spacing-24;
    padding: $spacing-32;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__notice-item image {
    flex-shrink: 0;
    width: 38rpx;
    height: 38rpx;
    margin-right: $spacing-24;
  }

  &__notice-item text:first-child {
    display: block;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__notice-item text:last-child {
    display: block;
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    line-height: 1.6;
  }
}
</style>
