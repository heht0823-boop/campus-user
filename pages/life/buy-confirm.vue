<template>
  <view class="page-container buy-page">
    <view class="page-header">
      <AppHeader title="确认购买" show-back />
    </view>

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
          <view v-else class="buy-page__product-image buy-page__product-empty flex-center">
            <image class="buy-page__product-empty-icon" src="/static/icons/fallback_product.png" mode="aspectFit" />
          </view>
          <view class="buy-page__product-info">
            <text class="buy-page__product-title ellipsis-2">{{ detail.title || detail.name }}</text>
            <view class="buy-page__seller flex-start">
              <image v-if="detail.publisherAvatar" class="buy-page__seller-avatar" :src="detail.publisherAvatar" mode="aspectFill" />
              <view v-else class="buy-page__seller-avatar buy-page__seller-avatar--empty flex-center">
                <text>{{ sellerInitial }}</text>
              </view>
              <text class="buy-page__seller-name ellipsis">{{ detail.publisherName || "Jie" }}</text>
              <text class="buy-page__seller-dot">·</text>
              <text class="buy-page__product-meta ellipsis">{{ detail.location || "思奇大学本部" }}</text>
            </view>
            <text class="buy-page__price">¥ {{ money(detail.price) }}</text>
          </view>
        </view>

        <view class="buy-page__section flex-start">
          <image class="buy-page__section-icon" src="/static/icons/order-address.png" mode="aspectFit" />
          <text class="buy-page__section-title">收货及联系信息</text>
        </view>

        <view class="buy-page__field">
          <text class="buy-page__label">收货人姓名</text>
          <input class="buy-page__input" v-model="contactName" placeholder="请输入姓名" placeholder-class="buy-page__placeholder" />
        </view>
        <view class="buy-page__field">
          <text class="buy-page__label">联系电话</text>
          <input class="buy-page__input" v-model="contactPhone" type="number" placeholder="请输入手机号" placeholder-class="buy-page__placeholder" />
        </view>
        <view class="buy-page__field">
          <text class="buy-page__label">详细收货/见面地址</text>
          <textarea class="buy-page__textarea" v-model="address" placeholder="请填写校区、楼栋或约定见面位置" placeholder-class="buy-page__placeholder" />
        </view>

        <view class="buy-page__safe flex-start">
          <image class="buy-page__safe-icon" src="/static/icons/fallback_safe.png" mode="aspectFit" />
          <view class="buy-page__safe-copy">
            <text class="buy-page__safe-title">校园安全保障</text>
            <text class="buy-page__safe-desc">交易前请核实对方身份，建议在校园公共场所进行线下交易，平台提供交易行为留存保障。</text>
          </view>
        </view>
      </template>
    </view>

    <view v-if="detail" class="buy-page__footer">
      <view class="buy-page__footer-card">
        <view class="buy-page__footer-row flex-between">
          <view>
            <text class="buy-page__footer-label">待支付金额</text>
            <text class="buy-page__footer-price">¥ {{ money(detail.price) }}</text>
          </view>
        </view>
        <button class="buy-page__submit" :loading="businessStore.isLoading" @tap="submitOrder">立即确认购买</button>
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useBusinessStore } from "@/store/business";
import { useUserStore } from "@/store/user";
import { formatUserAddress } from "@/utils/location";

const businessStore = useBusinessStore();
const userStore = useUserStore();
const id = ref("");
const contactName = ref("");
const contactPhone = ref("");
const address = ref("");
const addressId = ref(null);
const idempotencyKey = ref(`second_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`);
const detail = computed(() => businessStore.detail);
const cover = computed(() => detail.value?.image || detail.value?.imageList?.[0] || "");
const sellerInitial = computed(() => String(detail.value?.publisherName || "J").slice(0, 1));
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
  if (!/^1\d{10}$/.test(contactPhone.value.trim())) {
    uni.showToast({ title: "请输入正确的 11 位手机号", icon: "none" });
    return;
  }
  try {
    await businessStore.createSecondOrder(id.value, {
      contactName: contactName.value.trim(),
      contactPhone: contactPhone.value.trim(),
      address: address.value.trim(),
      addressId: addressId.value,
      idempotencyKey: idempotencyKey.value,
    });
    uni.showToast({ title: "订单已创建", icon: "none" });
    uni.navigateTo({ url: "/pages/user/orders" });
  } catch (error) {}
}

onLoad((options) => {
  id.value = options?.id || "";
});

onMounted(async () => {
  await Promise.allSettled([loadDetail(), userStore.fetchAddresses(true)]);
  const selected = userStore.addresses.find((item) => Number(item.isDefault) === 1) || userStore.addresses[0];
  if (selected) {
    addressId.value = selected.id;
    contactName.value = selected.contactName || "";
    contactPhone.value = selected.contactPhone || "";
    address.value = formatUserAddress(selected);
  }
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.buy-page {
  min-height: 100vh;
  padding-bottom: 280rpx;
  background: $surface;

  &__body {
    padding: 28rpx 44rpx 56rpx;
  }

  &__title {
    display: block;
    color: $text-primary;
    font-size: 42rpx;
    font-weight: $font-weight-bold;
    line-height: 1.2;
  }

  &__desc {
    display: block;
    margin: 12rpx 0 34rpx;
    color: $text-secondary;
    font-size: 22rpx;
  }

  &__product {
    display: flex;
    align-items: center;
    padding: 30rpx;
    border-radius: 28rpx;
    background: #ffffff;
    box-shadow: 0 16rpx 44rpx rgba(52, 76, 136, 0.06);
  }

  &__product-image {
    flex-shrink: 0;
    width: 150rpx;
    height: 150rpx;
    margin-right: 26rpx;
    border-radius: 18rpx;
    background: $primary-tint;
  }

  &__product-empty-icon {
    width: 70rpx;
    height: 70rpx;
  }

  &__product-info {
    flex: 1;
    min-width: 0;
  }

  &__product-title {
    display: block;
    color: $text-primary;
    font-size: 28rpx;
    line-height: 1.35;
  }

  &__seller {
    min-width: 0;
    margin-top: 10rpx;
    color: $text-secondary;
    font-size: 20rpx;
  }

  &__seller-avatar {
    flex-shrink: 0;
    width: 26rpx;
    height: 26rpx;
    margin-right: 8rpx;
    border-radius: $radius-full;
    background: $primary-tint;
    color: $primary;
    font-size: 16rpx;
  }

  &__seller-name,
  &__seller-dot {
    flex-shrink: 0;
  }

  &__seller-dot {
    margin: 0 8rpx;
  }

  &__product-meta {
    flex: 1;
    min-width: 0;
  }

  &__price {
    display: block;
    margin-top: 10rpx;
    color: $primary;
    font-size: 30rpx;
    font-weight: $font-weight-bold;
  }

  &__section {
    margin: 50rpx 0 24rpx;
  }

  &__section-icon {
    flex-shrink: 0;
    width: 34rpx;
    height: 34rpx;
    margin-right: 12rpx;
  }

  &__section-title {
    color: $text-primary;
    font-size: 28rpx;
    font-weight: $font-weight-medium;
  }

  &__field {
    margin-bottom: 24rpx;
  }

  &__label {
    display: block;
    margin-bottom: 12rpx;
    color: $text-secondary;
    font-size: 22rpx;
  }

  &__input,
  &__textarea {
    width: 100%;
    padding: 0 30rpx;
    border-radius: 18rpx;
    background: $primary-tint;
    color: $text-primary;
    font-size: 26rpx;
    box-sizing: border-box;
  }

  &__input {
    height: 104rpx;
    line-height: 104rpx;
  }

  &__textarea {
    height: 174rpx;
    padding-top: 28rpx;
    line-height: 1.45;
  }

  &__placeholder {
    color: $text-placeholder;
  }

  &__safe {
    align-items: flex-start;
    margin-top: 34rpx;
    padding: 24rpx;
    border-radius: 18rpx;
    background: $tertiary_container;
    box-shadow: inset 0 0 0 1rpx rgba(36, 105, 0, 0.08);
  }

  &__safe-icon {
    flex-shrink: 0;
    width: 42rpx;
    height: 42rpx;
    margin-right: 16rpx;
  }

  &__safe-copy {
    flex: 1;
    min-width: 0;
  }

  &__safe-title,
  &__safe-desc {
    display: block;
    color: #16a34a;
  }

  &__safe-title {
    font-size: 24rpx;
    font-weight: $font-weight-bold;
  }

  &__safe-desc {
    margin-top: 8rpx;
    font-size: 20rpx;
    line-height: 1.6;
  }

  &__footer {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    padding: 0 44rpx calc(20rpx + env(safe-area-inset-bottom));
  }

  &__footer-card {
    padding: 30rpx;
    border-radius: 28rpx 28rpx 0 0;
    background: #ffffff;
    box-shadow: 0 -12rpx 34rpx rgba(52, 76, 136, 0.08);
  }

  &__footer-label,
  &__footer-price {
    display: block;
  }

  &__footer-label {
    color: $text-secondary;
    font-size: 22rpx;
  }

  &__footer-price {
    margin-top: 6rpx;
    color: $text-primary;
    font-size: 38rpx;
  }

  &__save {
    height: 38rpx;
    padding: 0 18rpx;
    border-radius: 19rpx;
    background: $tertiary_container;
    color: $success-color;
    font-size: 20rpx;
    line-height: 38rpx;
  }

  &__submit {
    width: 100%;
    height: 96rpx;
    margin: 24rpx 0 0;
    padding: 0;
    border-radius: 20rpx;
    background: $gradient-primary;
    color: #ffffff;
    font-size: 30rpx;
    line-height: 96rpx;
  }
}
</style>
