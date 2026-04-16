<template>
  <view class="order-detail-page">
    <!-- 顶部导航栏 -->
    <view class="navbar">
      <view class="back-btn" @click="goBack">
        <image src="/static/icons/arrow-left.png" class="icon-size"></image>
      </view>
      <text class="navbar-title">订单详情</text>
      <view class="placeholder"></view>
    </view>

    <!-- 加载状态 -->
    <view v-if="isLoading" class="loading-wrap">
      <text class="loading-text">加载中...</text>
    </view>

    <!-- 订单内容 -->
    <view v-else class="content">
      <view class="order-card">
        <view class="order-header">
          <text class="order-title">{{ orderDetail.title }}</text>
          <text class="order-status" :class="`order-status--${orderDetail.status}`">
            {{ getStatusText(orderDetail.status) }}
          </text>
        </view>
        <view class="order-info">
          <view class="info-item">
            <text class="info-label">订单时间</text>
            <text class="info-value">{{ orderDetail.created_at || orderDetail.time }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">订单金额</text>
            <text class="info-value price">¥{{ orderDetail.price }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">订单类型</text>
            <text class="info-value">{{ getOrderTypeText(orderDetail.type) }}</text>
          </view>
          <view class="info-item" v-if="orderDetail.description">
            <text class="info-label">订单描述</text>
            <text class="info-value">{{ orderDetail.description }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useUserStore } from "@/store/user";

const userStore = useUserStore();
const isLoading = ref(true);

const orderDetail = computed(() => {
  return userStore.currentOrder || {};
});

const getStatusText = (status) => {
  const statusMap = {
    pending: "待支付",
    paid: "已支付",
    completed: "已完成",
    cancelled: "已取消",
  };
  return statusMap[status] || "未知";
};

const getOrderTypeText = (type) => {
  const typeMap = {
    secondhand: "二手交易",
    errand: "校园跑腿",
    recharge: "校园卡充值",
  };
  return typeMap[type] || "其他";
};

const goBack = () => {
  uni.navigateBack();
};

onMounted(async () => {
  try {
    const { id } = getCurrentPages()[getCurrentPages().length - 1].options;
    if (id) {
      await userStore.fetchOrderDetail(id);
    }
  } catch (error) {
    console.error("获取订单详情失败:", error);
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped lang="scss">
@import "@/styles/variables.scss";

.order-detail-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding-bottom: $spacing-40;

  .navbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: $spacing-24;
    border-bottom: $border-width solid $border-light;
    background-color: $bg-white;
    position: sticky;
    top: 0;
    z-index: 10;
  }

  .back-btn {
    width: 60rpx;
    height: 60rpx;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .back-btn:active {
    opacity: 0.7;
  }

  .navbar-title {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
  }

  .placeholder {
    width: 60rpx;
  }

  .loading-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 400rpx;
    color: $text-secondary;
    opacity: 0.8;
  }

  .loading-text {
    font-size: $font-size-base;
  }

  .content {
    padding: $spacing-32;
  }

  .order-card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    padding: $spacing-24;
  }

  .order-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-24;
    padding-bottom: $spacing-16;
    border-bottom: $border-width solid $border-light;
  }

  .order-title {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
  }

  .order-status {
    font-size: $font-size-sm;
    padding: $spacing-8 $spacing-16;
    border-radius: $border-radius-md;
  }

  .order-status--pending {
    background-color: $bg-warning;
    color: $text-warning;
  }

  .order-status--paid {
    background-color: $bg-info;
    color: $text-info;
  }

  .order-status--completed {
    background-color: $bg-success;
    color: $text-success;
  }

  .order-status--cancelled {
    background-color: $bg-gray;
    color: $text-secondary;
  }

  .order-info {
    .info-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: $spacing-16;

      &:last-child {
        margin-bottom: 0;
      }
    }

    .info-label {
      font-size: $font-size-base;
      color: $text-secondary;
    }

    .info-value {
      font-size: $font-size-base;
      color: $text-primary;
      font-weight: $font-weight-medium;
    }

    .info-value.price {
      color: $primary;
      font-weight: $font-weight-bold;
    }
  }
}
</style>