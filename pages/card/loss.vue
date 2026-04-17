<template>
  <view class="card-loss-page">
    <!-- 顶部导航栏 -->
    <view class="card-loss-page__header">
      <view class="card-loss-page__back" @click="goBack">
        <image
          src="/static/icons/arrow-left.png"
          class="card-loss-page__back-icon"
        ></image>
      </view>
      <text class="card-loss-page__title">挂失卡</text>
      <view class="card-loss-page__header-right"></view>
    </view>

    <!-- 内容区域 -->
    <view class="card-loss-page__content">
      <!-- 卡片信息 -->
      <view class="card-loss-page__card-info">
        <text class="card-loss-page__card-label">卡号</text>
        <text class="card-loss-page__card-value">{{
          cardStore.cardInfo?.card_no || "加载中..."
        }}</text>
      </view>

      <!-- 认证信息 -->
      <view class="card-loss-page__form">
        <text class="card-loss-page__form-title">身份认证</text>

        <view class="card-loss-page__form-item">
          <text class="card-loss-page__form-label">手机号码</text>
          <input
            class="card-loss-page__form-input"
            v-model="form.phone"
            placeholder="请输入绑定的手机号码"
            type="number"
            maxlength="11"
          />
        </view>

        <view class="card-loss-page__form-item">
          <text class="card-loss-page__form-label">密码</text>
          <input
            class="card-loss-page__form-input"
            v-model="form.password"
            placeholder="请输入校园卡密码"
            type="password"
          />
        </view>
      </view>

      <!-- 注意事项 -->
      <view class="card-loss-page__notice">
        <text class="card-loss-page__notice-title">挂失注意事项</text>
        <view class="card-loss-page__notice-list">
          <view class="card-loss-page__notice-item">
            <text class="card-loss-page__notice-dot">•</text>
            <text class="card-loss-page__notice-text"
              >挂失后卡片将立即失效，无法进行任何消费操作</text
            >
          </view>
          <view class="card-loss-page__notice-item">
            <text class="card-loss-page__notice-dot">•</text>
            <text class="card-loss-page__notice-text"
              >挂失后如需恢复使用，请携带有效证件到校园卡服务中心办理</text
            >
          </view>
          <view class="card-loss-page__notice-item">
            <text class="card-loss-page__notice-dot">•</text>
            <text class="card-loss-page__notice-text"
              >挂失操作需要身份验证，确保是卡片本人操作</text
            >
          </view>
          <view class="card-loss-page__notice-item">
            <text class="card-loss-page__notice-dot">•</text>
            <text class="card-loss-page__notice-text"
              >如有疑问，请联系校园卡服务中心：12345678</text
            >
          </view>
        </view>
      </view>

      <!-- 确认按钮 -->
      <view class="card-loss-page__footer">
        <view class="card-loss-page__confirm-btn" @click="showConfirmDialog">
          确认挂失
        </view>
      </view>
    </view>

    <!-- 确认提示框 -->
    <confirm-dialog
      :visible="confirmDialogData.visible"
      :title="confirmDialogData.title"
      :message="confirmDialogData.message"
      :confirm-text="confirmDialogData.confirmText"
      :cancel-text="confirmDialogData.cancelText"
      @confirm="handleConfirm"
      @cancel="handleCancel"
      @close="handleClose"
    />
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import confirmDialog from "@/components/confirmDialog.vue";
import { useCardStore } from "@/store/card";

const cardStore = useCardStore();

// 表单数据
const form = ref({
  phone: "",
  password: "",
});

// 确认提示框
const confirmDialogData = ref({
  visible: false,
  title: "确认挂失",
  message: "您确定要挂失此校园卡吗？挂失后卡片将立即失效。",
  confirmText: "确认挂失",
  cancelText: "取消",
});

// 页面加载时获取卡片信息
onMounted(async () => {
  try {
    await cardStore.fetchCardInfo();
  } catch (error) {
    console.error("获取卡片信息失败:", error);
  }
});

// 返回上一页
const goBack = () => {
  uni.navigateBack();
};

// 显示确认提示框
const showConfirmDialog = () => {
  // 验证表单
  if (!form.value.phone) {
    uni.showToast({ title: "请输入手机号码", icon: "none" });
    return;
  }
  if (!form.value.password) {
    uni.showToast({ title: "请输入密码", icon: "none" });
    return;
  }
  confirmDialogData.value.visible = true;
};

// 处理确认
const handleConfirm = async () => {
  confirmDialogData.value.visible = false;
  uni.showLoading({ title: "挂失中..." });
  try {
    await cardStore.reportLoss();
    uni.showToast({
      title: "挂失成功",
      icon: "success",
      duration: 2000,
    });
    // 2秒后返回上一页
    setTimeout(() => {
      uni.navigateBack();
    }, 2000);
  } catch (error) {
    uni.showToast({
      title: "挂失失败",
      icon: "none",
    });
  } finally {
    uni.hideLoading();
  }
};

// 处理取消
const handleCancel = () => {
  confirmDialogData.value.visible = false;
};

// 处理关闭
const handleClose = () => {
  confirmDialogData.value.visible = false;
};
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.card-loss-page {
  min-height: 100vh;
  background-color: $bg-page;

  /* 顶部导航栏 */
  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: $spacing-20 $spacing-24;
    background-color: $bg-white;
    border-bottom: $border-width solid $border-light;
    position: sticky;
    top: 0;
    z-index: 10;
  }

  &__back {
    width: 44rpx;
    height: 44rpx;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__back-icon {
    width: 32rpx;
    height: 32rpx;
  }

  &__title {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
  }

  &__header-right {
    width: 44rpx;
  }

  /* 内容区域 */
  &__content {
    padding: $spacing-32 $spacing-24;
  }

  /* 卡片信息 */
  &__card-info {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    padding: $spacing-24;
    margin-bottom: $spacing-32;
    box-shadow: $shadow-sm;
  }

  &__card-label {
    font-size: $font-size-sm;
    color: $text-secondary;
    margin-bottom: $spacing-8;
    display: block;
  }

  &__card-value {
    font-size: $font-size-base;
    color: $text-primary;
    font-weight: $font-weight-medium;
  }

  /* 表单 */
  &__form {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    padding: $spacing-32;
    margin-bottom: $spacing-32;
    box-shadow: $shadow-sm;
  }

  &__form-title {
    font-size: $font-size-base;
    font-weight: $font-weight-bold;
    color: $text-primary;
    margin-bottom: $spacing-32;
    display: block;
  }

  &__form-item {
    margin-bottom: $spacing-24;

    &:last-child {
      margin-bottom: 0;
    }
  }

  &__form-label {
    font-size: $font-size-sm;
    color: $text-secondary;
    margin-bottom: $spacing-8;
    display: block;
  }

  &__form-input {
    width: 100%;
    padding: $spacing-16;
    border: $border-width solid $border-light;
    border-radius: $border-radius-md;
    font-size: $font-size-base;
    color: $text-primary;

    &:focus {
      border-color: $primary;
    }
  }

  /* 注意事项 */
  &__notice {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    padding: $spacing-32;
    margin-bottom: $spacing-32;
    box-shadow: $shadow-sm;
  }

  &__notice-title {
    font-size: $font-size-base;
    font-weight: $font-weight-bold;
    color: $text-primary;
    margin-bottom: $spacing-24;
    display: block;
  }

  &__notice-list {
    display: flex;
    flex-direction: column;
    gap: $spacing-16;
  }

  &__notice-item {
    display: flex;
    align-items: flex-start;
  }

  &__notice-dot {
    color: $text-secondary;
    margin-right: $spacing-12;
    font-size: $font-size-base;
  }

  &__notice-text {
    flex: 1;
    font-size: $font-size-sm;
    color: $text-secondary;
    line-height: $line-height;
  }

  /* 底部按钮 */
  &__footer {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    padding: $spacing-24;
    background-color: $bg-white;
    border-top: $border-width solid $border-light;
    box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);
  }

  &__confirm-btn {
    width: 100%;
    padding: $spacing-20;
    background-color: $primary;
    color: $text-white;
    border-radius: $border-radius-md;
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    text-align: center;
    transition: $transition-base;

    &:active {
      opacity: 0.8;
    }
  }
}
</style>
