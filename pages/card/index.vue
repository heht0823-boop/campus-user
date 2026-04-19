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
      <!-- 校园卡信息卡片 -->
      <view class="card-page__card-wrapper">
        <view class="card-page__card-header">
          <text class="card-page__card-title">校园卡</text>
          <text class="card-page__card-status">{{
            cardStore.cardInfo?.status_text || "正常"
          }}</text>
        </view>
        <view class="card-page__card-body">
          <view class="card-page__card-info-row">
            <text class="card-page__card-label">卡号</text>
            <text class="card-page__card-value">{{
              cardStore.cardInfo?.cardNo || "加载中..."
            }}</text>
          </view>
          <view class="card-page__card-divider"></view>
          <view class="card-page__card-info-row">
            <text class="card-page__card-label">余额</text>
            <text class="card-page__card-balance"
              >¥{{ cardStore.cardInfo?.balance || "0.00" }}</text
            >
          </view>
        </view>
        <view class="card-page__card-footer">
          <view
            class="card-page__card-btn card-page__card-btn--primary"
            @click="goRecharge"
          >
            立即充值
          </view>
        </view>
      </view>

      <!-- 常用功能 -->
      <view class="card-page__section">
        <text class="card-page__section-title">常用功能</text>
        <view class="card-page__func-list">
          <view class="card-page__func-item" @click="goRecord">
            <view class="card-page__func-icon-wrap">
              <image
                src="/static/icons/functionIcon/交易记录.png"
                class="card-page__func-icon"
                mode="aspectFit"
              ></image>
            </view>
            <text class="card-page__func-name">交易记录</text>
          </view>
          <view class="card-page__func-item" @click="goQRCode">
            <view class="card-page__func-icon-wrap">
              <image
                src="/static/icons/functionIcon/付款码.png"
                class="card-page__func-icon"
                mode="aspectFit"
              ></image>
            </view>
            <text class="card-page__func-name">付款码</text>
          </view>
          <view class="card-page__func-item" @click="handleReportLoss">
            <view class="card-page__func-icon-wrap">
              <image
                src="/static/icons/functionIcon/挂失卡.png"
                class="card-page__func-icon"
                mode="aspectFit"
              ></image>
            </view>
            <text class="card-page__func-name">挂失卡</text>
          </view>
          <view class="card-page__func-item" @click="goUnLoss">
            <view class="card-page__func-icon-wrap">
              <image
                src="/static/icons/functionIcon/解挂.png"
                class="card-page__func-icon"
                mode="aspectFit"
              ></image>
            </view>
            <text class="card-page__func-name">解除挂失</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 消费统计 -->
    <view v-else-if="activeTab === 1" class="card-page__content">
      <view class="card-page__section">
        <text class="card-page__section-title"
          >{{ cardStore.monthStatistics?.year || new Date().getFullYear() }}年{{
            cardStore.monthStatistics?.month || new Date().getMonth() + 1
          }}月消费统计</text
        >
        <view class="card-page__stat-list">
          <view class="card-page__stat-item">
            <view class="card-page__stat-content">
              <text class="card-page__stat-label">总消费</text>
              <text
                class="card-page__stat-value card-page__stat-value--primary"
              >
                ¥{{ cardStore.monthStatistics?.totalCost || "0.00" }}
              </text>
            </view>
            <view class="card-page__stat-icon">💰</view>
          </view>
          <view class="card-page__stat-item">
            <view class="card-page__stat-content">
              <text class="card-page__stat-label">食堂消费</text>
              <text class="card-page__stat-value">
                ¥{{ cardStore.monthStatistics?.eatCost || "0.00" }}
              </text>
            </view>
            <view class="card-page__stat-icon">🍽️</view>
          </view>
          <view class="card-page__stat-item">
            <view class="card-page__stat-content">
              <text class="card-page__stat-label">超市消费</text>
              <text class="card-page__stat-value">
                ¥{{ cardStore.monthStatistics?.marketCost || "0.00" }}
              </text>
            </view>
            <view class="card-page__stat-icon">🛒</view>
          </view>
          <view class="card-page__stat-item">
            <view class="card-page__stat-content">
              <text class="card-page__stat-label">其他消费</text>
              <text class="card-page__stat-value">
                ¥{{ cardStore.monthStatistics?.otherCost || "0.00" }}
              </text>
            </view>
            <view class="card-page__stat-icon">�</view>
          </view>
        </view>

        <!-- 最近消费记录 -->
        <view class="card-page__section mt-24">
          <text class="card-page__section-title">最近消费记录</text>
          <view
            v-if="
              cardStore.monthStatistics?.records &&
              cardStore.monthStatistics.records.length > 0
            "
          >
            <view
              class="card-page__record-card"
              v-for="(item, index) in cardStore.monthStatistics.records"
              :key="item.id || index"
            >
              <view class="card-page__record-item">
                <view
                  class="card-page__record-icon"
                  :class="
                    item.amount > 0 ? 'card-page__record-icon--income' : ''
                  "
                >
                  <image
                    :src="
                      item.amount > 0
                        ? '/static/icons/income.png'
                        : '/static/icons/expense.png'
                    "
                    class="card-page__icon-img"
                    mode="aspectFit"
                  ></image>
                </view>
                <view class="card-page__record-info">
                  <text class="card-page__record-description">{{
                    item.title
                  }}</text>
                  <view class="card-page__record-time">{{ item.time }}</view>
                </view>
                <text
                  class="card-page__record-amount"
                  :class="{
                    'card-page__record-amount--income': item.amount > 0,
                  }"
                >
                  {{ item.amount > 0 ? "+" : "-" }}¥{{ item.amount }}
                </text>
              </view>
            </view>
          </view>
          <empty v-else content="暂无消费记录" class="card-page__empty" />
        </view>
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

const handleReportLoss = () => {
  uni.navigateTo({ url: "/pages/card/loss" });
};

const goUnLoss = () => {
  uni.navigateTo({ url: "/pages/card/unloss" });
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

  /* 顶部标签栏 */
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
    padding: $spacing-24 0 $spacing-20;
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
    transform: translateX(-50%);
  }

  /* 加载状态 */
  &__loading {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: $spacing-120;

    &-text {
      color: $text-secondary;
      font-size: $font-size-base;
    }
  }

  /* 内容区域 */
  &__content {
    padding: $spacing-32 $spacing-24;
  }

  /* 卡片信息 - 标准卡片样式 */
  &__card-wrapper {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    margin-bottom: $spacing-32;
    overflow: hidden;
  }

  &__card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: $spacing-24 $spacing-32;
    background: linear-gradient(135deg, $primary 0%, $accent-blue 100%);
  }

  &__card-title {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-white;
  }

  &__card-status {
    font-size: $font-size-sm;
    color: $text-white;
    background-color: rgba(255, 255, 255, 0.2);
    padding: $spacing-8 $spacing-16;
    border-radius: $border-radius-xl;
  }

  &__card-body {
    padding: $spacing-32;
  }

  &__card-info-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: $spacing-20 0;
  }

  &__card-label {
    font-size: $font-size-base;
    color: $text-secondary;
  }

  &__card-value {
    font-size: $font-size-base;
    color: $text-primary;
    font-weight: $font-weight-medium;
  }

  &__card-balance {
    font-size: $font-size-xl;
    font-weight: $font-weight-bold;
    color: $primary;
  }

  &__card-divider {
    height: $border-width;
    background-color: $border-light;
  }

  &__card-footer {
    padding: $spacing-24 $spacing-32;
    border-top: $border-width solid $border-light;
    display: flex;
    justify-content: flex-end;
  }

  &__card-btn {
    padding: $spacing-16 $spacing-40;
    border-radius: $border-radius-md;
    font-size: $font-size-base;
    font-weight: $font-weight-medium;

    &--primary {
      background-color: $primary;
      color: $text-white;

      &:active {
        opacity: 0.8;
      }
    }
  }

  /* 区块样式 */
  &__section {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    padding: $spacing-32;
    margin-bottom: $spacing-32;
  }

  &__section-title {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
    margin-bottom: $spacing-32;
    display: block;
  }

  /* 常用功能 - flex布局自动换行 */
  &__func-list {
    display: flex;
    flex-wrap: wrap;
    gap: $spacing-24;
  }

  &__func-item {
    flex: 0 0 calc(33.333% - 16rpx);
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: $spacing-24;
    background-color: $bg-page;
    border-radius: $border-radius-md;
    transition: $transition-base;

    &:active {
      background-color: $bg-light;
      transform: scale(0.98);
    }
  }

  &__func-icon-wrap {
    width: 96rpx;
    height: 96rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: $spacing-16;
    background-color: $bg-light;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
  }

  &__func-icon {
    width: 56rpx;
    height: 56rpx;
    border: 1px solid $border-light;
    border-radius: $border-radius-md;
    background-color: $bg-page;
  }

  &__func-name {
    font-size: $font-size-sm;
    color: $text-regular;
  }

  /* 消费统计 */
  &__stat-list {
    display: flex;
    flex-direction: column;
    gap: $spacing-24;
  }

  &__stat-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: $spacing-24;
    background-color: $bg-page;
    border-radius: $border-radius-md;
  }

  &__stat-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: $spacing-8;
  }

  &__stat-label {
    font-size: $font-size-base;
    color: $text-secondary;
  }

  &__stat-value {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;

    &--primary {
      color: $primary;
    }
  }

  &__stat-icon {
    font-size: 48rpx;
    width: 80rpx;
    height: 80rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: $bg-white;
    border-radius: $border-radius-full;
    box-shadow: $shadow-sm;
  }

  /* 空状态 */
  &__empty {
    margin-top: $spacing-48;
  }

  /* 最近消费记录 */
  &__record-card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    padding: $spacing-24;
    margin-bottom: $spacing-16;
    transition: all 0.3s ease;

    &:last-child {
      margin-bottom: 0;
    }

    &:active {
      transform: translateY(2rpx);
      box-shadow: $shadow-sm;
    }
  }

  &__record-item {
    display: flex;
    align-items: center;
  }

  &__record-icon {
    width: 56rpx;
    height: 56rpx;
    border-radius: $border-radius-xl;
    background-color: $bg-light;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: $spacing-16;

    &--income {
      background-color: rgba($primary, 0.1);
    }
  }

  &__icon-img {
    width: 32rpx;
    height: 32rpx;
  }

  &__record-info {
    flex: 1;
  }

  &__record-description {
    font-size: $font-size-base;
    color: $text-primary;
    margin-bottom: $spacing-8;
    font-weight: $font-weight-medium;
  }

  &__record-time {
    font-size: $font-size-sm;
    color: $text-secondary;
  }

  &__record-amount {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
    min-width: 120rpx;
    text-align: right;

    &--income {
      color: $primary;
    }
  }
}
</style>
