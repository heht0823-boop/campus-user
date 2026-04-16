<template>
  <view class="card-page">
    <!-- 顶部标签栏 -->
    <view class="card-page__tab-header">
      <view
        v-for="(item, index) in tabs"
        :key="index"
        class="card-page__tab-item"
        :class="{ 'card-page__tab-item--active': activeTab === index }"
        @click="switchTab(index)"
      >
        <text class="card-page__tab-text">{{ item }}</text>
        <view
          v-if="activeTab === index"
          class="card-page__tab-indicator"
        ></view>
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="cardStore.isLoading" class="card-page__loading">
      <text class="card-page__loading-text">加载中...</text>
    </view>

    <!-- 卡片信息 -->
    <view v-else-if="activeTab === 0" class="card-page__content">
      <view class="card-page__balance-card">
        <view class="card-page__balance-header">
          <text class="card-page__balance-label">校园卡余额</text>
          <text class="card-page__card-no">{{
            cardStore.cardInfo?.card_no || "加载中"
          }}</text>
        </view>
        <view class="card-page__balance-amount">
          <text class="card-page__amount-text"
            >¥{{ cardStore.cardInfo?.balance || "0.00" }}</text
          >
        </view>
        <view class="card-page__balance-footer">
          <view class="card-page__recharge-btn" @click="goRecharge">
            立即充值
          </view>
          <text class="card-page__status-text">{{
            cardStore.cardInfo?.status_text || "加载中"
          }}</text>
        </view>
      </view>

      <!-- 常用功能 -->
      <view class="card-page__func-card">
        <text class="card-page__func-title">常用功能</text>
        <view class="card-page__func-divider"></view>
        <view class="card-page__func-list">
          <view class="card-page__func-item" @click="goRecord">
            <image
              src="/static/icons/functionIcon/交易记录.png"
              class="card-page__func-icon"
              mode="aspectFit"
            ></image>
            <text class="card-page__func-name">交易记录</text>
          </view>
          <view class="card-page__func-item" @click="goQRCode">
            <image
              src="/static/icons/functionIcon/付款码.png"
              class="card-page__func-icon"
              mode="aspectFit"
            ></image>
            <text class="card-page__func-name">付款码</text>
          </view>
          <view class="card-page__func-item" @click="handleReportLoss">
            <image
              src="/static/icons/functionIcon/挂失卡.png"
              class="card-page__func-icon"
              mode="aspectFit"
            ></image>
            <text class="card-page__func-name">挂失卡</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 消费统计 -->
    <view v-else-if="activeTab === 1" class="card-page__content">
      <view class="card-page__stat-card">
        <text class="card-page__stat-title">本月消费</text>
        <view class="card-page__stat-divider"></view>
        <view class="card-page__stat-list">
          <view class="card-page__stat-row">
            <text class="card-page__stat-label">总支出</text>
            <text class="card-page__stat-value"
              >¥{{ cardStore.monthStatistics?.total || "0.00" }}</text
            >
          </view>
          <view class="card-page__stat-row">
            <text class="card-page__stat-label">食堂消费</text>
            <text class="card-page__stat-label-value"
              >¥{{ cardStore.monthStatistics?.canteen || "0.00" }}</text
            >
          </view>
          <view class="card-page__stat-row">
            <text class="card-page__stat-label">超市消费</text>
            <text class="card-page__stat-label-value"
              >¥{{ cardStore.monthStatistics?.supermarket || "0.00" }}</text
            >
          </view>
        </view>

        <empty
          v-if="
            !cardStore.monthStatistics || cardStore.monthStatistics.total == 0
          "
          content="本月暂无消费"
          class="card-page__empty"
        />
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import empty from "@/components/empty.vue";
import { useCardStore } from "@/store/card";

const tabs = ref(["卡片信息", "消费统计"]);
const activeTab = ref(0);

const cardStore = useCardStore();

const switchTab = (index) => {
  activeTab.value = index;
};

const goRecharge = () => {
  uni.navigateTo({ url: "/pages/card/recharge" });
};

const goRecord = () => {
  uni.navigateTo({ url: "/pages/card/record" });
};

const goQRCode = () => {
  uni.navigateTo({ url: "/pages/card/qrcode" });
};

const handleReportLoss = async () => {
  try {
    await cardStore.reportLoss();
    uni.showToast({ title: "挂失成功", icon: "success" });
  } catch (error) {
    uni.showToast({ title: "挂失失败", icon: "none" });
  }
};

onMounted(async () => {
  try {
    await cardStore.fetchCardInfo();
    await cardStore.fetchMonthStatistics();
  } catch (error) {
    console.error("获取校园卡信息失败:", error);
  }
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.card-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding-bottom: 96rpx;

  &__tab-header {
    display: flex;
    background-color: $bg-white;
    border-bottom: $border-width solid $border-light;
    position: sticky;
    top: 0;
    z-index: 10;
  }

  &__tab-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: $spacing-20 0;
    position: relative;

    &--active {
      .card-page__tab-text {
        color: $primary;
        font-weight: $font-weight-medium;
      }
    }
  }

  &__tab-text {
    font-size: $font-size-base;
    color: $text-regular;
  }

  &__tab-indicator {
    width: 40rpx;
    height: 6rpx;
    background-color: $primary;
    border-radius: 3rpx;
    position: absolute;
    bottom: 0;
    left: 50%;
    margin-left: -20rpx;
  }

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

  &__balance-card {
    background: linear-gradient(135deg, $primary 0%, $accent-blue 100%);
    border-radius: $border-radius-lg;
    padding: $spacing-28 $spacing-24;
    margin-bottom: $spacing-24;
    color: $text-white;
    box-shadow: $shadow-md;
    position: relative;
    overflow: hidden;

    &::before {
      content: "";
      position: absolute;
      top: -50%;
      right: -50%;
      width: 200%;
      height: 200%;
      background: rgba(255, 255, 255, 0.1);
      transform: rotate(45deg);
      animation: shine 3s infinite;
    }

    &-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 0 $spacing-20;
      position: relative;
      z-index: 1;
    }

    &-label {
      font-size: $font-size-base;
      font-weight: $font-weight-medium;
      color: $text-white;
    }

    &-amount {
      padding: $spacing-20 0;
      position: relative;
      z-index: 1;

      &-text {
        font-size: 60rpx;
        font-weight: $font-weight-bold;
        color: $text-white;
        letter-spacing: 2rpx;
      }
    }

    &-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: $spacing-20;
      position: relative;
      z-index: 1;
    }
  }

  @keyframes shine {
    0% {
      transform: rotate(45deg) translateX(-100%);
    }
    100% {
      transform: rotate(45deg) translateX(100%);
    }
  }

  &__card-no {
    font-size: $font-size-sm;
    color: $text-white;
  }

  &__recharge-btn {
    background-color: $bg-white;
    color: $primary;
    border-radius: $border-radius-sm;
    padding: $spacing-12 $spacing-24;
    font-size: $font-size-base;
    font-weight: $font-weight-medium;

    &:active {
      opacity: 0.9;
    }
  }

  &__status-text {
    font-size: $font-size-sm;
    color: $text-white;
  }

  &__func-card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;

    &-title {
      font-size: $font-size-lg;
      font-weight: $font-weight-bold;
      color: $primary;
      padding: $spacing-20 $spacing-24;
      display: block;
    }

    &-divider {
      height: $border-width;
      background-color: $border-light;
      margin: 0 $spacing-24;
    }

    &-list {
      display: flex;
      justify-content: space-around;
      padding: $spacing-24;
    }

    &-item {
      display: flex;
      flex-direction: column;
      align-items: center;

      &:active {
        opacity: 0.7;
      }
    }

    &-icon {
      width: 96rpx;
      height: 96rpx;
      margin-bottom: $spacing-8;
    }

    &-name {
      font-size: $font-size-sm;
      color: $text-regular;
    }
  }

  &__stat-card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;

    &-title {
      font-size: $font-size-lg;
      font-weight: $font-weight-bold;
      color: $primary;
      padding: $spacing-20 $spacing-24;
      display: block;
    }

    &-divider {
      height: $border-width;
      background-color: $border-light;
      margin: 0 $spacing-24;
    }

    &-list {
      padding: 0 $spacing-24;
    }

    &-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: $spacing-16 0;
      border-bottom: $border-width solid $border-light;

      &:last-child {
        border-bottom: none;
      }
    }

    &-label {
      font-size: $font-size-base;
      color: $text-regular;
    }

    &-value {
      font-size: $font-size-lg;
      font-weight: $font-weight-bold;
      color: $primary;
    }

    &-label-value {
      font-size: $font-size-base;
      color: $text-regular;
    }
  }

  &__empty {
    padding: $spacing-32;
  }
}
</style>
