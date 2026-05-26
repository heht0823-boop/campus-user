<template>
  <view
    v-if="item"
    class="order-card"
    :class="`order-card--${type}`"
    @tap="$emit('select', item)"
  >
    <view class="order-card__head flex-between">
      <view class="order-card__head-main flex-start">
        <view class="order-card__icon flex-center">
          <image
            class="order-card__icon-image icon-card"
            :src="icon"
            mode="aspectFit"
          />
        </view>
        <view class="order-card__head-copy">
          <text class="order-card__title ellipsis-2">{{ title }}</text>
          <text class="order-card__no ellipsis"
            >订单号: {{ item.orderNo }}</text
          >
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
        <image
          v-if="item.image && !imgError"
          class="order-card__product-image"
          :src="item.image"
          mode="aspectFill"
          lazy-load
          @error="imgError = true"
        />
        <view
          v-else
          class="order-card__product-image order-card__product-image-empty flex-center"
        >
          <text>二手</text>
        </view>
        <view class="order-card__product-copy">
          <text class="order-card__product-title ellipsis-2">{{
            item.businessTitle
          }}</text>
          <text class="order-card__product-no"
            >订单编号 {{ item.orderNo }}</text
          >
          <view class="order-card__product-meta flex-between">
            <text class="order-card__product-price">¥{{ amount }}</text>
            <text class="order-card__product-date">{{ dateText }}</text>
          </view>
        </view>
      </view>
      <view class="order-card__actions flex-end">
        <button class="order-card__action">查看详情</button>
        <button class="order-card__action order-card__action--primary">
          再次购买
        </button>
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
import { computed, ref } from "vue";

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
});

defineEmits(["select"]);

const imgError = ref(false);

const type = computed(() => props.item.businessType || "run");
const title = computed(
  () =>
    props.item.businessTitle ||
    (type.value === "second"
      ? "二手笔记本"
      : type.value === "run"
        ? "代取快递"
        : "代买食堂晚餐"),
);
const icon = computed(() => {
  if (type.value === "second") return "/static/icons/order-delivery.png";
  if (title.value.includes("餐") || title.value.includes("食堂"))
    return "/static/icons/order-eat.png";
  return "/static/icons/order-delivery.png";
});
const amount = computed(() =>
  Number(props.item.amount || 0).toFixed(type.value === "second" ? 0 : 2),
);
const dateText = computed(() =>
  String(props.item.createTime || "2023-10-10").slice(0, 10),
);
const statusText = computed(() => {
  if (props.item.status === 1) return "进行中";
  if (props.item.status === 2) return "交易成功";
  return type.value === "second" ? "交易成功" : "已结束";
});
</script>
