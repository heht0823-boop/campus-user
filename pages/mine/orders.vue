<template>
  <view class="min-h-screen bg-page">
    <!-- 顶部导航栏 -->
    <view class="navbar">
      <view class="back-btn" @click="goBack">
        <image src="/static/icons/arrow-left.png" class="icon-size"></image>
      </view>
      <text class="navbar-title">我的订单</text>
      <view class="placeholder"></view>
    </view>

    <!-- 加载状态 -->
    <view v-if="isLoading" class="loading-wrap">
      <text class="loading-text">加载中...</text>
    </view>

    <!-- 订单列表 -->
    <view v-else class="content">
      <view v-if="orderList.length === 0" class="empty-wrap">
        <text class="empty-text">暂无订单</text>
      </view>

      <view v-else>
        <view
          v-for="item in orderList"
          :key="item.id"
          class="order-item"
          @click="goToDetail(item.id)"
        >
          <view class="order-header">
            <text class="order-title">{{ item.title }}</text>
            <text class="order-status" :class="`order-status--${item.status}`">
              {{ getStatusText(item.status) }}
            </text>
          </view>
          <view class="order-info">
            <text class="order-time">{{ item.created_at }}</text>
            <text class="order-price">¥{{ item.price }}</text>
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
const isLoading = ref(false);

const orderList = computed(() => {
  return userStore.orders || [];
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

const goBack = () => {
  uni.navigateBack();
};

const goToDetail = (id) => {
  // 根据订单类型跳转到不同的详情页
  uni.navigateTo({
    url: `/pages/mine/orderDetail?id=${id}`,
  });
};

onMounted(async () => {
  isLoading.value = true;
  try {
    await userStore.fetchOrders();
  } catch (error) {
    console.error("获取订单列表失败:", error);
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped lang="scss">
@import "@/styles/variables.scss";

.min-h-screen {
  min-height: 100vh;
}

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
  padding: $spacing-24;
}

.empty-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 400rpx;
}

.empty-text {
  font-size: $font-size-base;
  color: $text-secondary;
}

.order-item {
  background-color: $bg-white;
  border-radius: $border-radius-lg;
  box-shadow: $shadow-sm;
  padding: $spacing-24;
  margin-bottom: $spacing-20;
  transition: $transition-base;
}

.order-item:active {
  background-color: $bg-gray;
  transform: scale(0.98);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: $spacing-16;
}

.order-title {
  font-size: $font-size-base;
  color: $text-primary;
  font-weight: $font-weight-medium;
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
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.order-time {
  font-size: $font-size-sm;
  color: $text-secondary;
}

.order-price {
  font-size: $font-size-base;
  color: $primary;
  font-weight: $font-weight-bold;
}
</style>
