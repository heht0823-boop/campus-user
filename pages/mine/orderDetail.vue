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
            {{ orderDetail.statusText || getStatusText(orderDetail.status) }}
          </text>
        </view>
        
        <view v-if="orderDetail.coverImage" class="order-image">
          <image :src="orderDetail.coverImage" mode="aspectFill" class="order-img"></image>
        </view>
        
        <view class="order-info">
          <view class="info-item">
            <text class="info-label">订单类型</text>
            <text class="info-value">{{ orderDetail.orderTypeText || getOrderTypeText(orderDetail.orderType) }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">订单时间</text>
            <text class="info-value">{{ formatTime(orderDetail.createTime) }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">订单金额</text>
            <text class="info-value price">¥{{ orderDetail.price }}</text>
          </view>
          
          <!-- 跑腿订单特有字段 -->
          <view v-if="orderDetail.orderType === 'errands' || orderDetail.errandType" class="info-item">
            <text class="info-label">跑腿类型</text>
            <text class="info-value">{{ orderDetail.errandType || "普通跑腿" }}</text>
          </view>
          <view v-if="orderDetail.address" class="info-item">
            <text class="info-label">服务地址</text>
            <text class="info-value">{{ orderDetail.address }}</text>
          </view>
          <view v-if="orderDetail.deadline" class="info-item">
            <text class="info-label">截止时间</text>
            <text class="info-value">{{ formatTime(orderDetail.deadline) }}</text>
          </view>
          
          <!-- 订单描述 -->
          <view v-if="orderDetail.content || orderDetail.remark" class="info-item">
            <text class="info-label">订单描述</text>
            <text class="info-value">{{ orderDetail.content || orderDetail.remark }}</text>
          </view>
        </view>
        
        <!-- 交易双方信息 -->
        <view class="order-participants" v-if="orderDetail.employerInfo || orderDetail.runnerInfo || orderDetail.otherSideInfo">
          <text class="section-title">交易信息</text>
          <view class="participant-item" v-if="orderDetail.employerInfo">
            <text class="participant-label">雇主信息</text>
            <view class="participant-info">
              <image v-if="orderDetail.employerInfo.avatar" :src="orderDetail.employerInfo.avatar" class="participant-avatar"></image>
              <text class="participant-name">{{ orderDetail.employerInfo.nickname || "未知" }}</text>
            </view>
          </view>
          <view class="participant-item" v-if="orderDetail.runnerInfo">
            <text class="participant-label">跑腿信息</text>
            <view class="participant-info">
              <image v-if="orderDetail.runnerInfo.avatar" :src="orderDetail.runnerInfo.avatar" class="participant-avatar"></image>
              <text class="participant-name">{{ orderDetail.runnerInfo.nickname || "未接单" }}</text>
            </view>
          </view>
          <view class="participant-item" v-if="orderDetail.otherSideInfo">
            <text class="participant-label">对方信息</text>
            <view class="participant-info">
              <image v-if="orderDetail.otherSideInfo.avatar" :src="orderDetail.otherSideInfo.avatar" class="participant-avatar"></image>
              <text class="participant-name">{{ orderDetail.otherSideInfo.nickname || "未知" }}</text>
            </view>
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
  return userStore.orderDetail || {};
});

const getStatusText = (status) => {
  const statusMap = {
    pending: "待接单",
    on_sale: "在售中",
    sold: "已售出",
    off_shelf: "已下架",
    completed: "已完成",
    cancelled: "已取消"
  };
  return statusMap[status] || "未知";
};

const getOrderTypeText = (type) => {
  const typeMap = {
    secondhand: "二手交易",
    errands: "校园跑腿",
    recharge: "校园卡充值"
  };
  return typeMap[type] || "其他";
};

const formatTime = (time) => {
  if (!time) return "";
  const date = new Date(time);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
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
    align-items: flex-start;
    margin-bottom: $spacing-24;
    padding-bottom: $spacing-16;
    border-bottom: $border-width solid $border-light;
  }

  .order-title {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
    flex: 1;
    margin-right: $spacing-16;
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

  .order-status--on_sale {
    background-color: $bg-info;
    color: $text-info;
  }

  .order-status--sold {
    background-color: $bg-success;
    color: $text-success;
  }

  .order-status--off_shelf {
    background-color: $bg-gray;
    color: $text-secondary;
  }

  .order-status--completed {
    background-color: $bg-success;
    color: $text-success;
  }

  .order-status--cancelled {
    background-color: $bg-gray;
    color: $text-secondary;
  }

  .order-image {
    width: 100%;
    height: 200rpx;
    border-radius: $border-radius-md;
    overflow: hidden;
    margin-bottom: $spacing-24;

    .order-img {
      width: 100%;
      height: 100%;
    }
  }

  .order-info {
    margin-bottom: $spacing-24;
    padding-bottom: $spacing-24;
    border-bottom: $border-width solid $border-light;

    .info-item {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: $spacing-16;

      &:last-child {
        margin-bottom: 0;
      }
    }

    .info-label {
      font-size: $font-size-base;
      color: $text-secondary;
      flex-shrink: 0;
      width: 120rpx;
    }

    .info-value {
      font-size: $font-size-base;
      color: $text-primary;
      font-weight: $font-weight-medium;
      flex: 1;
      text-align: right;

      &.price {
        color: $primary;
        font-weight: $font-weight-bold;
      }
    }
  }

  .order-participants {
    .section-title {
      font-size: $font-size-base;
      font-weight: $font-weight-bold;
      color: $text-primary;
      margin-bottom: $spacing-16;
    }

    .participant-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: $spacing-16;

      &:last-child {
        margin-bottom: 0;
      }
    }

    .participant-label {
      font-size: $font-size-base;
      color: $text-secondary;
    }

    .participant-info {
      display: flex;
      align-items: center;
    }

    .participant-avatar {
      width: 48rpx;
      height: 48rpx;
      border-radius: 50%;
      margin-right: $spacing-12;
    }

    .participant-name {
      font-size: $font-size-base;
      color: $text-primary;
      font-weight: $font-weight-medium;
    }
  }
}
</style>