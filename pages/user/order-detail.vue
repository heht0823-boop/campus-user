<template>
  <view class="page-container order-detail">
    <AppHeader title="订单详情" show-back />
    <view class="page-body order-detail__body">
      <StateBlock
        v-if="loading || error || !detail"
        :loading="loading"
        :error="error"
        :empty="!loading && !detail"
        @retry="load"
      />

      <template v-else>
        <view class="order-detail__hero">
          <view class="order-detail__hero-icon">
            <image :src="statusIcon" mode="aspectFit" />
          </view>
          <view class="order-detail__hero-copy">
            <text class="order-detail__status">{{ detail.statusText || statusText }}</text>
            <text class="order-detail__hint">{{ statusHint }}</text>
          </view>
          <view class="order-detail__no" @tap="copyOrderNo">
            <text>{{ detail.orderNo }}</text>
            <text>复制</text>
          </view>
        </view>

        <view class="order-detail__card order-detail__product">
          <view class="order-detail__product-head">
            <view class="order-detail__type-chip">{{ detail.businessType === "run" ? "校园跑腿" : "二手交易" }}</view>
            <text class="order-detail__amount">¥{{ money(detail.amount) }}</text>
          </view>
          <text class="order-detail__title">{{ detail.businessTitle || "校园服务订单" }}</text>
          <text v-if="detail.businessSnapshot?.description" class="order-detail__desc">
            {{ detail.businessSnapshot.description }}
          </text>
        </view>

        <view class="order-detail__card">
          <text class="order-detail__section">订单信息</text>
          <view class="order-detail__row"><text>订单金额</text><text class="order-detail__strong">¥{{ money(detail.amount) }}</text></view>
          <view class="order-detail__row"><text>支付状态</text><text :class="payToneClass">{{ payText }}</text></view>
          <view class="order-detail__row"><text>支付方式</text><text>{{ payMethodText }}</text></view>
          <view class="order-detail__row"><text>创建时间</text><text>{{ formatTime(detail.createTime) }}</text></view>
          <view v-if="detail.payTime" class="order-detail__row"><text>支付时间</text><text>{{ formatTime(detail.payTime) }}</text></view>
          <view v-if="detail.finishTime" class="order-detail__row"><text>结束时间</text><text>{{ formatTime(detail.finishTime) }}</text></view>
        </view>

        <view v-if="counterpartId" class="order-detail__chat-entry" @tap="openChat">
          <view class="order-detail__chat-icon flex-center">
            <image src="/static/icons/feature_message.png" mode="aspectFit" />
          </view>
          <view class="order-detail__chat-copy">
            <text class="order-detail__chat-title">联系对方</text>
            <text class="order-detail__chat-desc">通过私信沟通交付细节与进度</text>
          </view>
          <image class="order-detail__chat-arrow" src="/static/icons/arrow_right.png" mode="aspectFit" />
        </view>

        <view
          v-if="detail.contactName || detail.contactPhone || detail.address || detail.remark"
          class="order-detail__card"
        >
          <text class="order-detail__section">联系与交付</text>
          <view v-if="detail.contactName" class="order-detail__row"><text>联系人</text><text>{{ detail.contactName }}</text></view>
          <view v-if="detail.contactPhone" class="order-detail__row"><text>联系电话</text><text>{{ detail.contactPhone }}</text></view>
          <view v-if="detail.address" class="order-detail__row"><text>交付地址</text><text class="order-detail__row-value">{{ detail.address }}</text></view>
          <view v-if="detail.remark" class="order-detail__note"><text>备注</text><text>{{ detail.remark }}</text></view>
        </view>

        <view v-if="detail.businessSnapshot?.location" class="order-detail__card">
          <text class="order-detail__section">服务地点</text>
          <view class="order-detail__location">
            <image src="/static/icons/publish_location_line.png" mode="aspectFit" />
            <text>{{ detail.businessSnapshot.location }}</text>
          </view>
        </view>
      </template>
    </view>

    <view v-if="detail && (canPay || canComplete || canCancel)" class="order-detail__footer">
      <button v-if="canCancel" class="order-detail__secondary" @tap="cancel">取消订单</button>
      <button v-if="canPay" class="order-detail__primary" @tap="openPay">
        校园卡支付 ¥{{ money(detail.amount) }}
      </button>
      <button v-else-if="canComplete" class="order-detail__primary" @tap="complete">确认完成</button>
    </view>

    <view v-if="payVisible" class="order-detail__mask" @tap="closePay">
      <view class="order-detail__sheet" @tap.stop>
        <view class="order-detail__sheet-bar"></view>
        <text class="order-detail__sheet-title">校园卡支付</text>
        <text class="order-detail__sheet-amount">¥{{ money(detail?.amount) }}</text>
        <view class="order-detail__balance">
          <text>校园卡余额</text>
          <text>¥{{ money(cardInfo?.card?.balance) }}</text>
        </view>
        <view class="order-detail__password">
          <input
            v-model="password"
            type="password"
            placeholder="请输入登录密码"
            :focus="payVisible"
            confirm-type="done"
            @confirm="confirmPay"
          />
        </view>
        <text class="order-detail__sheet-tip">支付将从校园卡余额扣款，取消订单后原路退回</text>
        <button class="order-detail__sheet-button" :loading="paying" :disabled="paying" @tap="confirmPay">
          确认支付
        </button>
        <button class="order-detail__sheet-cancel" @tap="closePay">取消</button>
      </view>
    </view>

    <AppDialog
      v-model="cancelVisible"
      title="取消订单"
      content="取消后订单将关闭，已支付金额会原路退回校园卡。"
      confirm-text="确认取消"
      cancel-text="再想想"
      danger
      @confirm="doCancel"
    />
  </view>
</template>

<script setup>
import { computed, ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import AppDialog from "@/components/AppDialog.vue";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import { getCardInfo } from "@/apis/card";
import { useAuthStore } from "@/store/auth";
import { useBusinessStore } from "@/store/business";

const authStore = useAuthStore();
const businessStore = useBusinessStore();
const orderId = ref("");
const detail = ref(null);
const cardInfo = ref(null);
const loading = ref(false);
const error = ref(null);
const cancelVisible = ref(false);
const payVisible = ref(false);
const paying = ref(false);
const password = ref("");

const payerId = computed(() =>
  detail.value?.businessType === "second"
    ? detail.value?.buyerUserId
    : detail.value?.publisherUserId,
);
const isPayer = computed(() => Number(payerId.value) === Number(authStore.user?.id));
const counterpartId = computed(() => {
  const me = Number(authStore.user?.id || 0);
  if (!me) return "";
  const buyer = Number(detail.value?.buyerUserId || detail.value?.publisherUserId || 0);
  const seller = Number(detail.value?.sellerUserId || detail.value?.acceptUserId || 0);
  if (me === buyer) return seller;
  if (me === seller) return buyer;
  return "";
});
const canPay = computed(
  () => isPayer.value && Number(detail.value?.status) === 1 && Number(detail.value?.payStatus) === 0,
);
const canComplete = computed(
  () => isPayer.value && Number(detail.value?.status) === 2 && Number(detail.value?.payStatus) === 1,
);
const canCancel = computed(
  () =>
    [1, 2].includes(Number(detail.value?.status)) &&
    (isPayer.value || Number(detail.value?.payStatus) === 0),
);

const statusText = computed(
  () =>
    ({ 0: "待接单", 1: "待支付", 2: "进行中", 3: "已完成", 4: "已取消" })[
      Number(detail.value?.status)
    ] || "未知",
);
const statusHint = computed(
  () =>
    ({
    0: "等待对方确认接单",
    1: "完成支付后订单将进入进行中",
    2: "订单进行中，完成后请及时确认",
    3: "订单已完成，感谢使用校园服务",
    4: "订单已关闭",
  })[Number(detail.value?.status)] || "",
);
const statusIcon = computed(
  () =>
    ({
    1: "/static/icons/order_pay.png",
    2: "/static/icons/order_progress.png",
    3: "/static/icons/order_complete.png",
    4: "/static/icons/order_cancel.png",
  })[Number(detail.value?.status)] || "/static/icons/order_pay.png",
);
const payText = computed(
  () => ({ 0: "未支付", 1: "已支付", 2: "已退款" })[Number(detail.value?.payStatus)] || "未知",
);
const payToneClass = computed(() =>
  Number(detail.value?.payStatus) === 1 ? "order-detail__paid" : "",
);
const payMethodText = computed(() => {
  if (Number(detail.value?.payStatus) === 0) return "待选择";
  return Number(detail.value?.payType) === 3 ? "校园卡余额" : "校园卡余额";
});

function money(value) {
  return Number(value || 0).toFixed(2);
}
function formatTime(value) {
  return String(value || "").replace("T", " ").slice(0, 16);
}

async function load() {
  if (!orderId.value) return;
  loading.value = true;
  error.value = null;
  try {
    detail.value = await businessStore.fetchOrderDetail(orderId.value);
    try {
      cardInfo.value = await getCardInfo();
    } catch (cardError) {
      cardInfo.value = null;
    }
  } catch (err) {
    error.value = err;
  } finally {
    loading.value = false;
  }
}

function copyOrderNo() {
  uni.setClipboardData({
    data: String(detail.value?.orderNo || ""),
    success: () => uni.showToast({ title: "订单号已复制", icon: "none" }),
  });
}

function openChat() {
  if (!counterpartId.value) return;
  uni.navigateTo({
    url: `/pages/chat/index?targetUserId=${counterpartId.value}`,
  });
}

function openPay() {
  password.value = "";
  payVisible.value = true;
}

function closePay() {
  if (paying.value) return;
  payVisible.value = false;
}

async function confirmPay() {
  if (!String(password.value || "")) {
    uni.showToast({ title: "请输入登录密码", icon: "none" });
    return;
  }
  paying.value = true;
  try {
    await businessStore.payOrder(orderId.value, password.value);
    uni.showToast({ title: "支付成功", icon: "none" });
    payVisible.value = false;
    await load();
  } catch (error) {
  } finally {
    paying.value = false;
  }
}

async function complete() {
  try {
    await businessStore.completeOrder(orderId.value);
    uni.showToast({ title: "订单已完成", icon: "none" });
    await load();
  } catch (error) {}
}

function cancel() {
  cancelVisible.value = true;
}

async function doCancel() {
  try {
    await businessStore.cancelOrder(orderId.value);
    uni.showToast({ title: "订单已取消", icon: "none" });
    await load();
  } catch (error) {}
}

onLoad((options) => {
  orderId.value = options?.id || "";
  load();
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.order-detail {
  min-height: 100vh;
  padding-bottom: 190rpx;
  background: $surface;

  &__body {
    padding: 28rpx 32rpx 40rpx;
  }

  &__hero {
    display: flex;
    align-items: center;
    gap: 22rpx;
    margin-bottom: 24rpx;
    padding: 34rpx 32rpx;
    border-radius: $radius-2xl;
    background: $gradient-hero;
    box-shadow: 0 18rpx 40rpx rgba(47, 107, 255, 0.22);
  }

  &__hero-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 88rpx;
    height: 88rpx;
    border-radius: 26rpx;
    background: rgba(255, 255, 255, 0.18);
    border: 1rpx solid rgba(255, 255, 255, 0.26);
  }

  &__hero-icon image {
    width: 52rpx;
    height: 52rpx;
    filter: brightness(0) invert(1);
  }

  &__hero-copy {
    flex: 1;
    min-width: 0;
  }

  &__status {
    display: block;
    color: #ffffff;
    font-size: 36rpx;
    font-weight: 700;
    letter-spacing: 0.5rpx;
  }

  &__hint {
    display: block;
    margin-top: 8rpx;
    color: rgba(255, 255, 255, 0.72);
    font-size: 23rpx;
    line-height: 1.5;
  }

  &__no {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 4rpx;
    flex-shrink: 0;
    color: rgba(255, 255, 255, 0.66);
    font-size: 18rpx;
  }

  &__no text:last-child {
    color: rgba(255, 255, 255, 0.9);
    font-size: 20rpx;
  }

  &__card {
    margin-bottom: 24rpx;
    padding: 30rpx 32rpx;
    border: 1rpx solid rgba(216, 224, 236, 0.8);
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-sm;
  }

  &__chat-entry {
    display: flex;
    align-items: center;
    gap: 20rpx;
    margin-bottom: 24rpx;
    padding: 24rpx 28rpx;
    border: 1rpx solid $primary-tint;
    border-radius: $radius-2xl;
    background: linear-gradient(135deg, $primary-tint 0%, $surface_container_lowest 100%);
  }

  &__chat-icon {
    width: 64rpx;
    height: 64rpx;
    flex-shrink: 0;
    border-radius: $radius-full;
    background: $surface_container_lowest;

    image {
      width: 34rpx;
      height: 34rpx;
    }
  }

  &__chat-copy {
    flex: 1;
    min-width: 0;
  }

  &__chat-title,
  &__chat-desc {
    display: block;
  }

  &__chat-title {
    color: $on_surface;
    font-size: 28rpx;
    font-weight: 600;
  }

  &__chat-desc {
    margin-top: 6rpx;
    color: $on_surface_variant;
    font-size: 22rpx;
  }

  &__chat-arrow {
    width: 28rpx;
    height: 28rpx;
    flex-shrink: 0;
    opacity: 0.55;
  }

  &__product-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20rpx;
    margin-bottom: 18rpx;
  }

  &__type-chip {
    padding: 6rpx 16rpx;
    border-radius: $radius-pill;
    background: $primary-tint;
    color: $primary;
    font-size: 20rpx;
    font-weight: 600;
  }

  &__amount {
    color: $text-primary;
    font-size: 32rpx;
    font-weight: 700;
  }

  &__title {
    display: block;
    color: $text-primary;
    font-size: 30rpx;
    font-weight: 600;
    line-height: 1.5;
  }

  &__desc {
    display: block;
    margin-top: 12rpx;
    color: $text-secondary;
    font-size: 24rpx;
    line-height: 1.7;
  }

  &__section {
    display: block;
    margin-bottom: 18rpx;
    color: $text-primary;
    font-size: 27rpx;
    font-weight: 650;
  }

  &__row {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 24rpx;
    padding: 14rpx 0;
    border-bottom: 1rpx solid rgba(216, 224, 236, 0.5);
    color: $text-secondary;
    font-size: 24rpx;
  }

  &__row:last-child {
    border-bottom: 0;
  }

  &__row > text:first-child {
    flex-shrink: 0;
  }

  &__row-value {
    text-align: right;
    line-height: 1.6;
  }

  &__strong {
    color: $text-primary;
    font-weight: 650;
  }

  &__paid {
    color: $success-color;
    font-weight: 600;
  }

  &__note {
    margin-top: 16rpx;
    padding: 20rpx;
    border-radius: $radius-lg;
    background: $surface_container_low;
    color: $text-secondary;
    font-size: 23rpx;
    line-height: 1.7;
  }

  &__note text:first-child {
    display: block;
    margin-bottom: 8rpx;
    color: $text-primary;
    font-weight: 600;
  }

  &__location {
    display: flex;
    align-items: center;
    gap: 12rpx;
    color: $text-secondary;
    font-size: 24rpx;
  }

  &__location image {
    width: 30rpx;
    height: 30rpx;
  }

  &__footer {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    gap: 18rpx;
    padding: 20rpx 32rpx calc(20rpx + env(safe-area-inset-bottom));
    border-top: 1rpx solid rgba(216, 224, 236, 0.7);
    background: rgba(255, 255, 255, 0.94);
    box-shadow: 0 -10rpx 30rpx rgba(31, 53, 102, 0.06);
    backdrop-filter: blur(20rpx);
  }

  &__primary,
  &__secondary {
    flex: 1;
    height: 88rpx;
    border-radius: $radius-xl;
    font-size: 27rpx;
    font-weight: 600;
  }

  &__primary {
    background: $gradient-primary;
    color: #ffffff;
    box-shadow: 0 12rpx 26rpx rgba(47, 107, 255, 0.24);
  }

  &__secondary {
    background: $surface_container;
    color: $text-primary;
  }

  &__mask {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 40;
    display: flex;
    align-items: flex-end;
    background: rgba(10, 20, 40, 0.46);
    backdrop-filter: blur(4rpx);
  }

  &__sheet {
    width: 100%;
    padding: 18rpx 36rpx calc(28rpx + env(safe-area-inset-bottom));
    border-radius: 38rpx 38rpx 0 0;
    background: #ffffff;
    box-shadow: 0 -20rpx 60rpx rgba(10, 25, 60, 0.2);
  }

  &__sheet-bar {
    width: 64rpx;
    height: 8rpx;
    margin: 0 auto 24rpx;
    border-radius: 4rpx;
    background: $border-base;
  }

  &__sheet-title {
    display: block;
    color: $text-primary;
    font-size: 30rpx;
    font-weight: 650;
    text-align: center;
  }

  &__sheet-amount {
    display: block;
    margin: 18rpx 0 8rpx;
    color: $text-primary;
    font-size: 54rpx;
    font-weight: 750;
    letter-spacing: -1rpx;
    text-align: center;
  }

  &__balance {
    display: flex;
    justify-content: space-between;
    margin: 22rpx 0;
    padding: 16rpx 20rpx;
    border-radius: $radius-lg;
    background: $surface_container_low;
    color: $text-secondary;
    font-size: 23rpx;
  }

  &__password {
    padding: 0 24rpx;
    border: 1rpx solid $border-base;
    border-radius: $radius-lg;
    background: $surface_container_low;
  }

  &__password input {
    height: 86rpx;
    color: $text-primary;
    font-size: 27rpx;
  }

  &__sheet-tip {
    display: block;
    margin: 16rpx 0 24rpx;
    color: $text-placeholder;
    font-size: 21rpx;
    line-height: 1.5;
    text-align: center;
  }

  &__sheet-button {
    height: 88rpx;
    border-radius: $radius-xl;
    background: $gradient-primary;
    color: #ffffff;
    font-size: 28rpx;
    font-weight: 600;
    box-shadow: 0 12rpx 26rpx rgba(47, 107, 255, 0.24);
  }

  &__sheet-cancel {
    height: 72rpx;
    margin-top: 10rpx;
    background: transparent;
    color: $text-secondary;
    font-size: 25rpx;
  }
}
</style>
