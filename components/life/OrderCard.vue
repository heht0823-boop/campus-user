<template>
  <view v-if="item" class="order-card" @tap="$emit('select', item)">
    <view class="order-card__header">
      <text class="order-card__number">订单号 {{ item.orderNo }}</text>
      <text class="order-card__status">{{ statusText }}</text>
    </view>
    <view class="order-card__body">
      <image v-if="item.image && !imgError" class="order-card__image" :src="item.image" mode="aspectFill" lazy-load @error="imgError = true" />
      <view v-else class="order-card__symbol">
        <image class="order-card__icon" :src="icon" mode="aspectFit" />
      </view>
      <view class="order-card__copy">
        <text class="order-card__title ellipsis-2">{{ title }}</text>
        <text v-if="dateText" class="order-card__date">{{ dateText }}</text>
      </view>
    </view>
    <view class="order-card__footer">
      <view class="order-card__total">
        <text class="order-card__label">合计</text>
        <text class="order-card__amount">¥{{ amount }}</text>
      </view>
      <button class="order-card__action" @tap.stop="$emit('select', item)">查看详情</button>
      <button v-if="type === 'second' && item.businessId" class="order-card__action order-card__action--primary" @tap.stop="$emit('repurchase', item)">再次购买</button>
    </view>
  </view>
</template>

<script setup>
import { computed, ref, watch } from "vue";

const props = defineProps({ item: { type: Object, required: true } });
defineEmits(["select", "repurchase"]);
const imgError = ref(false);
watch(() => props.item?.image, () => { imgError.value = false; });

const type = computed(() => props.item.businessType);
const title = computed(() => props.item.businessTitle || "校园服务订单");
const icon = computed(() => {
  if (type.value === "run" && /餐|食堂/.test(title.value)) return "/static/icons/order-eat.png";
  return "/static/icons/order-delivery.png";
});
const amount = computed(() => Number(props.item.amount || 0).toFixed(2));
const dateText = computed(() => String(props.item.createTime || "").slice(0, 10));
const statusLabels = { 0: "待接单", 1: "待支付", 2: "进行中", 3: "已完成", 4: "已取消" };
const statusText = computed(() => props.item.statusText || statusLabels[props.item.status] || "未知状态");
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.order-card {
  padding: $spacing-24;
  border: $border-width solid $border-light;
  border-radius: $radius-xl;
  background: $bg-card;
  box-shadow: $shadow-sm;

  &__header, &__body, &__footer {
    display: flex;
    align-items: center;
    gap: $spacing-12;
  }
  &__header { justify-content: space-between; }
  &__number, &__date, &__label { color: $text-secondary; font-size: $font-tip; }
  &__number { min-width: 0; overflow-wrap: anywhere; }
  &__status {
    flex: none;
    padding: $spacing-4 $spacing-12;
    border-radius: $radius-md;
    background: $primary-tint;
    color: $primary;
    font-size: $font-tip;
  }
  &__body { gap: $spacing-20; padding: $spacing-20 0; }
  &__image, &__symbol {
    flex: none;
    width: 84rpx;
    height: 84rpx;
    border-radius: $radius-lg;
    background: $surface_container_low;
  }
  &__symbol { display: flex; align-items: center; justify-content: center; }
  &__icon { width: 42rpx; height: 42rpx; }
  &__copy { flex: 1; min-width: 0; }
  &__title { color: $text-title; font-weight: 600; font-size: $font-content; line-height: 1.4; }
  &__date { display: block; margin-top: $spacing-4; }
  &__footer {
    flex-wrap: wrap;
    padding-top: $spacing-16;
    border-top: $border-width solid $border-light;
  }
  &__total { margin-right: auto; display: flex; gap: $spacing-8; align-items: baseline; }
  &__amount { color: $text-title; font-weight: 700; font-size: $font-content; font-variant-numeric: tabular-nums; }
  &__action {
    min-height: 44px;
    margin: 0;
    padding: 0 $spacing-20;
    border-radius: $radius-lg;
    background: $surface_container_low;
    color: $text-title;
    font-size: $font-tip;
    &::after { border: 0; }
  }
  &__action--primary { background: $primary; color: $on_primary; }
}
</style>
