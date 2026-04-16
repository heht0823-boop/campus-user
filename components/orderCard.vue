<template>
  <view class="order-card" @click="handleClick">
    <view class="order-card__header">
      <text class="order-card__title">{{ order.title }}</text>
      <text
        class="order-card__status"
        :class="`order-card__status--${order.status}`"
      >
        {{ order.statusText || getStatusText(order.status) }}
      </text>
    </view>
    <view v-if="order.coverImage" class="order-card__image">
      <image
        :src="order.coverImage"
        mode="aspectFill"
        class="order-card__img"
      ></image>
    </view>
    <view class="order-card__info">
      <view class="order-card__info-row">
        <text class="order-card__info-label">订单类型</text>
        <text class="order-card__info-value">{{
          order.orderTypeText || getOrderTypeText(order.orderType)
        }}</text>
      </view>
      <view class="order-card__info-row">
        <text class="order-card__info-label">订单时间</text>
        <text class="order-card__info-value">{{
          formatTime(order.createTime)
        }}</text>
      </view>
      <view class="order-card__info-row">
        <text class="order-card__info-label">订单金额</text>
        <text class="order-card__info-value price">¥{{ order.price }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { defineProps, defineEmits } from "vue";

const props = defineProps({
  order: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["click"]);

const handleClick = () => {
  emit("click", props.order);
};

const getStatusText = (status) => {
  const statusMap = {
    pending: "待接单",
    on_sale: "在售中",
    sold: "已售出",
    off_shelf: "已下架",
    completed: "已完成",
    cancelled: "已取消",
  };
  return statusMap[status] || "未知";
};

const getOrderTypeText = (type) => {
  const typeMap = {
    secondhand: "二手交易",
    errands: "校园跑腿",
    recharge: "校园卡充值",
  };
  return typeMap[type] || "其他";
};

const formatTime = (time) => {
  if (!time) return "";
  const date = new Date(time);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")} ${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
};
</script>

<style scoped lang="scss">
@import "@/styles/variables.scss";

.order-card {
  background-color: $bg-white;
  border-radius: $border-radius-lg;
  box-shadow: $shadow-sm;
  padding: $spacing-24;
  margin-bottom: $spacing-20;
  transition: $transition-base;
  position: relative;

  &:active {
    background-color: $bg-gray;
    transform: scale(0.98);
  }

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: $spacing-16;
  }

  &__title {
    font-size: $font-size-base;
    color: $text-primary;
    font-weight: $font-weight-medium;
    flex: 1;
    margin-right: $spacing-16;
  }

  &__status {
    font-size: $font-size-sm;
    padding: $spacing-8 $spacing-16;
    border-radius: $border-radius-md;
  }

  &__status--pending {
    background-color: $bg-warning;
    color: $text-warning;
  }

  &__status--on_sale {
    background-color: $bg-info;
    color: $text-info;
  }

  &__status--sold {
    background-color: $bg-success;
    color: $text-success;
  }

  &__status--off_shelf {
    background-color: $bg-gray;
    color: $text-secondary;
  }

  &__status--completed {
    background-color: $bg-success;
    color: $text-success;
  }

  &__status--cancelled {
    background-color: $bg-gray;
    color: $text-secondary;
  }

  &__image {
    width: 120rpx;
    height: 120rpx;
    border-radius: $border-radius-md;
    overflow: hidden;
    margin-bottom: $spacing-16;

    &-img {
      width: 100%;
      height: 100%;
    }
  }

  &__info {
    &-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: $spacing-8;

      &:last-child {
        margin-bottom: 0;
      }
    }

    &-label {
      font-size: $font-size-sm;
      color: $text-secondary;
    }

    &-value {
      font-size: $font-size-sm;
      color: $text-primary;
      font-weight: $font-weight-medium;

      &.price {
        color: $primary;
        font-weight: $font-weight-bold;
        font-size: $font-size-base;
      }
    }
  }
}
</style>
