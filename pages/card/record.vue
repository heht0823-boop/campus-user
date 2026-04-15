<template>
  <view class="record-page">
    <!-- 加载状态 -->
    <view v-if="cardStore.isLoading" class="record-page__loading">
      <text class="record-page__loading-text">加载中...</text>
    </view>

    <view v-else class="record-page__content">
      <view class="record-page__card" v-for="(item, index) in cardStore.records" :key="item.id || index">
        <view class="record-page__record-item">
          <view class="record-page__record-info">
            <text class="record-page__record-description">{{ item.description || item.title }}</text>
            <view class="record-page__record-time">{{ item.created_at || item.time }}</view>
          </view>
          <text class="record-page__record-amount" :class="{ 'record-page__record-amount--income': item.type !== 0 }">
            {{ item.type == 0 ? '-' : '+' }}¥{{ item.amount || item.money }}
          </text>
        </view>
      </view>

      <empty v-if="cardStore.records.length === 0" content="暂无交易记录" class="record-page__empty" />
    </view>
  </view>
</template>

<script setup>
import { onMounted } from 'vue'
import empty from '@/components/empty.vue'
import { useCardStore } from '@/store/card'

// 校园卡 store
const cardStore = useCardStore()

// 页面加载时获取数据
onMounted(async () => {
  try {
    await cardStore.fetchCardRecords({ page: 1, limit: 20 })
  } catch (error) {
    console.error('获取交易记录失败:', error)
  }
})
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.record-page {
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
    margin-bottom: $spacing-16;

    &:last-child {
      margin-bottom: 0;
    }
  }

  &__record-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__record-info {
    flex: 1;
  }

  &__record-description {
    font-size: $font-size-base;
    color: $text-primary;
    margin-bottom: $spacing-8;
  }

  &__record-time {
    font-size: $font-size-sm;
    color: $text-secondary;
  }

  &__record-amount {
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    color: $text-primary;

    &--income {
      color: $primary;
    }
  }

  &__empty {
    padding: $spacing-40;
  }
}
</style>