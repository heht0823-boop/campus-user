<template>
  <view class="page-container buy-page">
    <AppHeader title="确认购买" show-back />

    <view class="page-body buy-page__body">
      <StateBlock
        v-if="businessStore.isLoading || businessStore.error || !detail"
        :loading="businessStore.isLoading"
        :error="businessStore.error"
        :empty="!businessStore.isLoading && !detail"
        empty-text="未找到商品信息"
        @retry="loadDetail"
      />

      <template v-else>
        <text class="buy-page__title">核对订单信息</text>
        <text class="buy-page__desc">请在支付前确认商品详情及联系方式</text>

        <view class="buy-page__product">
          <image v-if="cover" class="buy-page__product-image" :src="cover" mode="aspectFill" />
          <IconBox v-else class="buy-page__product-image" glyph="▣" />
          <view class="buy-page__product-info">
            <text class="buy-page__product-title">{{ detail.title || detail.name }}</text>
            <text v-if="detail.location" class="buy-page__product-meta">{{ detail.location }}</text>
            <text class="buy-page__price">¥ {{ money(detail.price) }}</text>
          </view>
        </view>

        <view class="buy-page__section">
          <IconBox class="buy-page__section-icon" glyph="▤" />
          <text>收货及联系信息</text>
        </view>
        <input v-model="contactName" placeholder="请输入姓名" />
        <input v-model="contactPhone" placeholder="请输入联系电话" />
        <textarea v-model="address" placeholder="请填写校区、楼栋或约定见面位置" />

        <view class="buy-page__safe">
          <IconBox class="buy-page__safe-icon" glyph="✓" tone="green" />
          <text>校园安全保障</text>
          <text>交易前请核实对方身份，建议在校园公共场所进行线下交易。</text>
        </view>
      </template>
    </view>

    <view v-if="detail" class="buy-page__footer">
      <view>
        <text class="buy-page__footer-label">待支付金额</text>
        <text class="buy-page__footer-price">¥ {{ money(detail.price) }}</text>
      </view>
      <button :loading="businessStore.isLoading" @tap="submitOrder">立即确认购买</button>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import IconBox from "@/components/IconBox.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useBusinessStore } from "@/store/business";

const businessStore = useBusinessStore();
const id = ref("");
const contactName = ref("");
const contactPhone = ref("");
const address = ref("");
const detail = computed(() => businessStore.detail);
const cover = computed(() => detail.value?.image || detail.value?.imageList?.[0] || "");

async function loadDetail() {
  if (!id.value) return;
  await businessStore.fetchDetail("second", id.value);
}

function money(value) {
  return Number(value || 0).toFixed(2);
}

async function submitOrder() {
  if (!contactName.value.trim() || !contactPhone.value.trim() || !address.value.trim()) {
    uni.showToast({ title: "请完善收货及联系信息", icon: "none" });
    return;
  }
  try {
    await businessStore.createSecondOrder(id.value, {
      contactName: contactName.value.trim(),
      contactPhone: contactPhone.value.trim(),
      address: address.value.trim(),
    });
    uni.showToast({ title: "订单已创建", icon: "none" });
    uni.navigateTo({ url: "/pages/user/orders" });
  } catch (error) {}
}

onLoad((options) => {
  id.value = options?.id || "";
});

onMounted(loadDetail);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.buy-page {
  min-height: 100vh;
  padding-bottom: 220rpx;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-56;
  }

  &__title {
    display: block;
    color: $text-primary;
    font-size: $font-size-3xl-rpx;
    line-height: 1.2;
  }

  &__desc {
    display: block;
    margin: $spacing-16 0 $spacing-36;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__product {
    display: flex;
    align-items: center;
    padding: $spacing-32;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__product-image {
    flex-shrink: 0;
    width: 160rpx;
    height: 160rpx;
    margin-right: $spacing-28;
    border-radius: $radius-lg;
  }

  &__product-info {
    flex: 1;
    min-width: 0;
  }

  &__product-title,
  &__product-meta,
  &__price {
    display: block;
  }

  &__product-title {
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    line-height: 1.35;
  }

  &__product-meta {
    margin-top: $spacing-10;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__price {
    margin-top: $spacing-10;
    color: $primary;
    font-size: $font-size-xl-rpx;
  }

  &__section {
    display: flex;
    align-items: center;
    margin: $spacing-48 0 $spacing-20;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__section-icon {
    width: 40rpx;
    height: 40rpx;
    margin-right: $spacing-12;
  }

  input,
  textarea {
    width: 100%;
    margin-bottom: $spacing-24;
    padding: 0 $spacing-28;
    border-radius: $radius-lg;
    background: $surface_container_high;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
    box-sizing: border-box;
  }

  input {
    height: 104rpx;
  }

  textarea {
    height: 180rpx;
    padding-top: $spacing-28;
  }

  &__safe {
    margin-top: $spacing-24;
    padding: $spacing-24;
    border-radius: $radius-lg;
    background: $bg-success;
  }

  &__safe-icon {
    width: 48rpx;
    height: 48rpx;
    margin-bottom: $spacing-12;
  }

  &__safe text {
    display: block;
    color: $tertiary;
    font-size: $font-size-xs-rpx;
    line-height: 1.6;
  }

  &__safe text:nth-child(2) {
    margin-bottom: $spacing-8;
    font-size: $font-size-sm-rpx;
  }

  &__footer {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    padding: $spacing-28 $spacing-32 calc(#{$spacing-28} + env(safe-area-inset-bottom));
    background: $surface_container_lowest;
    box-shadow: $shadow-lg;
  }

  &__footer-label,
  &__footer-price {
    display: block;
  }

  &__footer-label {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__footer-price {
    margin-top: $spacing-8;
    color: $text-primary;
    font-size: $font-size-2xl-rpx;
  }

  &__footer button {
    height: 96rpx;
    margin-top: $spacing-24;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-base-rpx;
  }
}
</style>
