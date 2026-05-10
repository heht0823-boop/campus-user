<template>
  <view class="order-card" :class="`order-card--${type}`" @tap="$emit('select', item)">
    <view class="order-card__head flex-between">
      <view class="order-card__head-main flex-start">
        <view class="order-card__icon flex-center">
          <image class="order-card__icon-image icon-card" :src="icon" mode="aspectFit" />
        </view>
        <view class="order-card__head-copy">
          <text class="order-card__title ellipsis-2">{{ title }}</text>
          <text class="order-card__no ellipsis">订单号: {{ item.orderNo }}</text>
        </view>
      </view>
      <text class="order-card__status">{{ statusText }}</text>
    </view>

    <template v-if="type === 'run'">
      <view class="order-card__total">
        <text class="order-card__total-label">合计</text>
        <text class="order-card__total-value">¥{{ amount }}</text>
      </view>
    </template>

    <template v-else-if="type === 'second'">
      <view class="order-card__product flex-start">
        <image v-if="item.image" class="order-card__product-image" :src="item.image" mode="aspectFill" />
        <view class="order-card__product-copy">
          <text class="order-card__product-title ellipsis-2">{{ item.businessTitle }}</text>
          <text class="order-card__product-no">订单编号 {{ item.orderNo }}</text>
          <view class="order-card__product-meta flex-between">
            <text class="order-card__product-price">¥{{ amount }}</text>
            <text class="order-card__product-date">{{ dateText }}</text>
          </view>
        </view>
      </view>
      <view class="order-card__actions flex-end">
        <button class="order-card__action">查看详情</button>
        <button class="order-card__action order-card__action--primary">再次购买</button>
      </view>
    </template>

    <template v-else>
      <view class="order-card__total order-card__total--plain">
        <text class="order-card__total-label">合计</text>
        <text class="order-card__total-value">¥{{ amount }}</text>
        <text class="order-card__total-link">查看评价</text>
      </view>
    </template>
  </view>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
});

defineEmits(["select"]);

const type = computed(() => props.item.businessType || "run");
const title = computed(() => props.item.businessTitle || (type.value === "second" ? "二手笔记本" : type.value === "run" ? "代取快递" : "代买食堂晚餐"));
const icon = computed(() => {
  if (type.value === "second") return "/static/icons/order-delivery.png";
  if (title.value.includes("餐") || title.value.includes("食堂")) return "/static/icons/order-eat.png";
  return "/static/icons/order-delivery.png";
});
const amount = computed(() => Number(props.item.amount || 0).toFixed(type.value === "second" ? 0 : 2));
const dateText = computed(() => String(props.item.createTime || "2023-10-10").slice(0, 10));
const statusText = computed(() => {
  if (props.item.status === 1) return "进行中";
  if (props.item.status === 2) return "交易成功";
  return type.value === "second" ? "交易成功" : "已结束";
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.order-card {
  margin-bottom: 40rpx;
  padding: 44rpx 48rpx;
  border-radius: 38rpx;
  background: #ffffff;
  box-shadow: 0 18rpx 54rpx rgba(52, 76, 136, 0.06);

  &__head-main {
    min-width: 0;
  }

  &__head-copy {
    flex: 1;
    min-width: 0;
    max-width: 360rpx;
  }

  &__icon {
    flex-shrink: 0;
    width: 88rpx;
    height: 88rpx;
    margin-right: 26rpx;
    border-radius: $radius-full;
    background: #dcecff;
  }

  &__icon-image,
  &__line-image {
    display: block;
    flex-shrink: 0;
  }

  &__title {
    display: block;
    color: #172852;
    font-size: 30rpx;
    line-height: 1.35;
  }

  &__no,
  &__line {
    color: #53658f;
    font-size: 24rpx;
  }

  &__no {
    display: block;
    margin-top: 6rpx;
  }

  &__status {
    flex-shrink: 0;
    max-width: 138rpx;
    padding: 14rpx 24rpx;
    border-radius: 28rpx;
    background: #55a9ff;
    color: #0069b7;
    font-size: 22rpx;
    text-align: center;
  }

  &__line {
    margin-top: 26rpx;
  }

  &__line-image {
    margin-right: 12rpx;
  }

  &__total {
    margin-top: 38rpx;
    padding-top: 34rpx;
    border-top: 1rpx solid #e8edf7;
  }

  &__total-label {
    color: #53658f;
    font-size: 24rpx;
  }

  &__total-value {
    margin-left: 12rpx;
    color: #0069b7;
    font-size: 40rpx;
  }

  &__total--plain {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__total-link {
    color: #0069b7;
    font-size: 24rpx;
  }

  &__product {
    margin-top: 34rpx;
  }

  &__product-image {
    flex-shrink: 0;
    width: 170rpx;
    height: 170rpx;
    margin-right: 34rpx;
    border-radius: 20rpx;
    background: #eef3ff;
  }

  &__product-copy {
    flex: 1;
    min-width: 0;
  }

  &__product-title {
    display: block;
    color: #172852;
    font-size: 32rpx;
  }

  &__product-no,
  &__product-date {
    display: block;
    margin-top: 8rpx;
    color: #53658f;
    font-size: 24rpx;
  }

  &__product-meta {
    margin-top: 24rpx;
  }

  &__product-price {
    color: #172852;
    font-size: 40rpx;
  }

  &__actions {
    margin-top: 36rpx;
  }

  &__action {
    width: 156rpx;
    height: 74rpx;
    margin-left: 16rpx;
    padding: 0;
    border-radius: 20rpx;
    background: #dce7ff;
    color: #40527d;
    font-size: 24rpx;
    line-height: 74rpx;
  }

  &__action--primary {
    background: #0069b7;
    color: #ffffff;
  }
}
</style>
