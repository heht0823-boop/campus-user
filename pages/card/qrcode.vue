<template>
  <view class="min-h-screen bg-page">
    <!-- 顶部导航栏 -->
    <view class="navbar">
      <view class="back-btn" @click="goBack">
        <image src="/static/icons/arrow-left.png" class="icon-size"></image>
      </view>
      <text class="navbar-title">付款码</text>
      <view class="placeholder"></view>
    </view>

    <!-- 加载状态 -->
    <view v-if="isLoading" class="loading-wrap">
      <text class="loading-text">加载中...</text>
    </view>

    <!-- 付款码内容 -->
    <view v-else class="content">
      <!-- 二维码区域 -->
      <view class="qrcode-section">
        <view class="qrcode-wrap">
          <image
            v-if="qrCodeSrc"
            :src="qrCodeSrc"
            class="qrcode-img"
            mode="aspectFill"
          ></image>
          <text v-else class="qrcode-placeholder">付款码</text>
        </view>
        <text class="qrcode-tip">向商家出示此二维码完成支付</text>
      </view>

      <!-- 卡片信息 -->
      <view class="card-info">
        <view class="info-item">
          <text class="info-label">校园卡号</text>
          <text class="info-value">{{ cardNumber }}</text>
        </view>
        <view class="info-item">
          <text class="info-label">当前余额</text>
          <text class="info-value balance">¥{{ balance }}</text>
        </view>
      </view>

      <!-- 操作按钮 -->
      <view class="action-section">
        <view class="action-btn" @click="refreshQRCode">
          <text class="action-btn-text">刷新二维码</text>
        </view>
        <view class="action-btn action-btn--secondary" @click="goToRecharge">
          <text class="action-btn-text">立即充值</text>
        </view>
      </view>

      <!-- 温馨提示 -->
      <view class="tips-section">
        <text class="tips-title">温馨提示</text>
        <text class="tips-text">1. 二维码每 60 秒自动刷新一次</text>
        <text class="tips-text">2. 请在光线充足的环境下出示二维码</text>
        <text class="tips-text">3. 二维码仅限本人使用，请妥善保管</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useCardStore } from "@/store/card";

const cardStore = useCardStore();
const isLoading = ref(true);
const qrCodeSrc = ref("");

const cardInfo = computed(() => {
  return cardStore.cardInfo || {};
});

const cardNumber = computed(() => {
  return cardInfo.value.card_no || "加载中...";
});

const balance = computed(() => {
  return cardInfo.value.balance || "0.00";
});

const goBack = () => {
  uni.navigateBack();
};

const generateQRCode = () => {
  // 使用Uniapp内置的二维码生成API
  const qrContent = cardNumber.value;
  uni.makeQRCode({
    text: qrContent,
    width: 300,
    height: 300,
    success: (res) => {
      qrCodeSrc.value = res.tempFilePath;
    },
    fail: (err) => {
      console.error("生成二维码失败:", err);
      // 生成失败时使用默认图片或文本
      qrCodeSrc.value = "";
    },
  });
};

const refreshQRCode = async () => {
  isLoading.value = true;
  try {
    await cardStore.refreshQRCode();
    generateQRCode();
    uni.showToast({
      title: "二维码已刷新",
      icon: "success",
    });
  } catch (error) {
    console.error("刷新二维码失败:", error);
    uni.showToast({
      title: "刷新失败",
      icon: "none",
    });
  } finally {
    isLoading.value = false;
  }
};

const goToRecharge = () => {
  uni.navigateTo({ url: "/pages/card/recharge" });
};

onMounted(async () => {
  try {
    await cardStore.fetchCardInfo();
    generateQRCode();
  } catch (error) {
    console.error("获取卡片信息失败:", error);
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
  padding: $spacing-32;
}

.qrcode-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: $spacing-48 0;
  margin-bottom: $spacing-32;
}

.qrcode-wrap {
  width: 400rpx;
  height: 400rpx;
  border-radius: $border-radius-lg;
  background: linear-gradient(135deg, $primary, $accent-blue);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: $shadow-lg;
  margin-bottom: $spacing-24;
}

.qrcode-placeholder {
  font-size: $font-size-xl;
  font-weight: $font-weight-bold;
  color: $text-white;
}

.qrcode-img {
  width: 300rpx;
  height: 300rpx;
  background-color: $bg-white;
  padding: 20rpx;
  border-radius: $border-radius-md;
}

.qrcode-tip {
  font-size: $font-size-base;
  color: $text-secondary;
}

.card-info {
  background-color: $bg-white;
  border-radius: $border-radius-lg;
  box-shadow: $shadow-sm;
  padding: $spacing-24;
  margin-bottom: $spacing-32;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: $spacing-16 0;
  border-bottom: $border-width solid $border-light;
}

.info-item:last-child {
  border-bottom: none;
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

.info-value.balance {
  font-size: $font-size-xl;
  color: $primary;
  font-weight: $font-weight-bold;
}

.action-section {
  display: flex;
  flex-direction: column;
  gap: $spacing-16;
  margin-bottom: $spacing-32;
}

.action-btn {
  background-color: $primary;
  color: $text-white;
  border-radius: $border-radius-lg;
  padding: $spacing-24;
  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  text-align: center;
  transition: $transition-base;
}

.action-btn:active {
  opacity: 0.9;
}

.action-btn--secondary {
  background-color: $bg-white;
  color: $text-primary;
  border: $border-width solid $border-base;
}

.action-btn--secondary:active {
  background-color: $bg-gray;
}

.action-btn-text {
  font-size: $font-size-base;
  font-weight: $font-weight-medium;
}

.tips-section {
  background-color: $bg-white;
  border-radius: $border-radius-lg;
  box-shadow: $shadow-sm;
  padding: $spacing-24;
}

.tips-title {
  font-size: $font-size-base;
  color: $text-primary;
  font-weight: $font-weight-bold;
  margin-bottom: $spacing-16;
  display: block;
}

.tips-text {
  font-size: $font-size-sm;
  color: $text-regular;
  line-height: $line-height;
  display: block;
  margin-bottom: $spacing-12;
}

.tips-text:last-child {
  margin-bottom: 0;
}
</style>
