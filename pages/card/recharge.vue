<template>
  <view class="recharge-page">
    <!-- 加载状态 -->
    <view v-if="cardStore.isLoading" class="recharge-page__loading">
      <text class="recharge-page__loading-text">加载中...</text>
    </view>

    <view v-else class="recharge-page__content">
      <view class="recharge-page__card">
        <text class="recharge-page__title">当前余额</text>
        <view class="recharge-page__divider"></view>
        <text class="recharge-page__balance"
          >¥{{ cardStore.cardInfo?.balance || "0.00" }}</text
        >
      </view>

      <view class="recharge-page__card">
        <text class="recharge-page__title">充值金额</text>
        <view class="recharge-page__divider"></view>
        <view class="recharge-page__money-list">
          <view
            class="recharge-page__money-item"
            :class="{
              'recharge-page__money-item--selected': selectMoney === item,
            }"
            v-for="item in moneyList"
            :key="item"
            @click="selectMoney = item"
          >
            ¥{{ item }}
          </view>
        </view>
      </view>

      <view class="recharge-page__card">
        <text class="recharge-page__title">支付方式</text>
        <view class="recharge-page__divider"></view>
        <view class="recharge-page__pay-method">
          <image
            class="recharge-page__pay-icon"
            src="/static/icons/wechat.png"
            mode="widthFix"
          ></image>
          <text class="recharge-page__pay-text">微信支付</text>
        </view>
      </view>

      <view class="recharge-page__action">
        <view
          class="recharge-page__btn"
          @click="toPay"
          :disabled="cardStore.isLoading"
          >确认充值 ¥{{ selectMoney }}</view
        >
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useCardStore } from "@/store/card";

// 校园卡 store
const cardStore = useCardStore();

const moneyList = ref([10, 20, 50, 100, 200, 500]);
const selectMoney = ref(50);

const toPay = async () => {
  try {
    await cardStore.recharge({ amount: selectMoney.value });
    uni.showToast({
      title: "充值成功",
      icon: "success",
    });
    setTimeout(() => {
      uni.navigateBack();
    }, 1500);
  } catch (error) {
    uni.showToast({
      title: "充值失败",
      icon: "none",
    });
  }
};

// 页面加载时获取数据
onMounted(async () => {
  try {
    await cardStore.fetchCardInfo();
  } catch (error) {
    console.error("获取校园卡信息失败:", error);
  }
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.recharge-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding-bottom: 96rpx;

  &__loading {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 100rpx;

    &-text {
      color: $text-secondary;
      font-size: $font-size-base;
    }
  }

  &__content {
    padding: $spacing-24;
  }

  &__card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    padding: $spacing-24;
    margin-bottom: $spacing-24;

    &:last-child {
      margin-bottom: 0;
    }
  }

  &__title {
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    color: $text-primary;
  }

  &__divider {
    height: $border-width;
    background-color: $border-light;
    margin: $spacing-20 0;
  }

  &__balance {
    font-size: 40rpx;
    font-weight: $font-weight-bold;
    color: $text-main;
  }

  &__money-list {
    display: flex;
    flex-wrap: wrap;
    margin: 0 -$spacing-8;
  }

  &__money-item {
    flex: 1 1 calc(33.333% - #{$spacing-16});
    margin: $spacing-8;
    padding: $spacing-16;
    border-radius: $border-radius-md;
    background-color: $bg-gray;
    color: $text-desc;
    text-align: center;
    font-size: $font-size-base;
    transition: $transition-base;

    &:active {
      opacity: 0.8;
    }

    &--selected {
      background-color: $bg-main;
      color: $text-white;
    }
  }

  &__pay-method {
    display: flex;
    align-items: center;
    padding: $spacing-8 0;
  }

  &__pay-icon {
    width: 40rpx;
    height: 40rpx;
    margin-right: $spacing-16;
    flex-shrink: 0;
  }

  &__pay-text {
    font-size: $font-size-base;
    color: $text-primary;
  }

  &__action {
    padding: $spacing-32;
  }

  &__btn {
    background-color: $bg-primary;
    color: $text-white;
    border-radius: $border-radius-lg;
    padding: $spacing-20;
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    text-align: center;
    transition: $transition-base;

    &:active {
      opacity: 0.9;
    }

    &:disabled {
      opacity: 0.6;
    }
  }
}
</style>
