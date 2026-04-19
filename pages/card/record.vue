<template>
  <view class="record-page">
    <!-- 加载状态 -->
    <view v-if="cardStore.isLoading" class="record-page__loading">
      <view class="record-page__loading-spinner"></view>
      <text class="record-page__loading-text">加载中...</text>
    </view>

    <view v-else class="record-page__content">
      <view
        class="record-page__card"
        v-for="(item, index) in cardStore.records"
        :key="item.id || index"
      >
        <view class="record-page__record-item">
          <view
            class="record-page__record-icon"
            :class="item.type !== 0 ? 'record-page__record-icon--income' : ''"
          >
            <image
              :src="
                item.type !== 0
                  ? '/static/icons/income.png'
                  : '/static/icons/expense.png'
              "
              class="record-page__icon-img"
              mode="aspectFit"
            ></image>
          </view>
          <view class="record-page__record-info">
            <text class="record-page__record-description">{{
              item.description || item.title
            }}</text>
            <view class="record-page__record-time">{{
              item.created_at || item.time
            }}</view>
          </view>
          <text
            class="record-page__record-amount"
            :class="{ 'record-page__record-amount--income': item.type !== 0 }"
          >
            {{ item.type == 0 ? "-" : "+" }}¥{{ item.amount || item.money }}
          </text>
        </view>
      </view>

      <empty
        v-if="cardStore.records.length === 0"
        content="暂无交易记录"
        class="record-page__empty"
      />
    </view>
  </view>
</template>

<script setup>
import { onMounted } from "vue";
import empty from "@/components/empty.vue";
import { useCardStore } from "@/store/card";

// 校园卡 store
const cardStore = useCardStore();

// 页面加载时获取数据
onMounted(async () => {
  try {
    await cardStore.fetchCardRecords({ page: 1, limit: 20 });
  } catch (error) {
    console.error("获取交易记录失败:", error);
  }
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.record-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding-bottom: 96rpx;

  &__loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 100rpx;

    &-spinner {
      width: 40rpx;
      height: 40rpx;
      border: 4rpx solid $border-light;
      border-top-color: $primary;
      border-radius: $border-radius-xl;
      animation: spin 1s linear infinite;
      margin-bottom: $spacing-16;
    }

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

  &__empty {
    padding: $spacing-64;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
