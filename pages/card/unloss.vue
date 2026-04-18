<template>
  <view class="unloss-page">
    <!-- 顶部导航栏 -->
    <view class="unloss-page__header">
      <view class="unloss-page__back" @click="goBack">
        <image src="/static/icons/arrow-left.png" class="unloss-page__back-icon"></image>
      </view>
      <text class="unloss-page__title">解除挂失</text>
      <view class="unloss-page__header-right"></view>
    </view>

    <!-- 内容区域 -->
    <view class="unloss-page__content">
      <!-- 卡片信息 -->
      <view class="unloss-page__card-info">
        <text class="unloss-page__card-label">卡号</text>
        <text class="unloss-page__card-value">{{ cardStore.cardInfo?.card_no || '加载中...' }}</text>
      </view>

      <!-- 认证信息 -->
      <view class="unloss-page__form">
        <text class="unloss-page__form-title">身份认证</text>
        
        <view class="unloss-page__form-item">
          <text class="unloss-page__form-label">校园卡卡号</text>
          <input 
            class="unloss-page__form-input" 
            v-model="form.cardNo" 
            placeholder="请输入校园卡卡号" 
            maxlength="20"
          />
        </view>

        <view class="unloss-page__form-item">
          <text class="unloss-page__form-label">学号</text>
          <input 
            class="unloss-page__form-input" 
            v-model="form.studentId" 
            placeholder="请输入学号" 
            maxlength="20"
          />
        </view>
      </view>

      <!-- 注意事项 -->
      <view class="unloss-page__notice">
        <text class="unloss-page__notice-title">解挂注意事项</text>
        <view class="unloss-page__notice-list">
          <view class="unloss-page__notice-item">
            <text class="unloss-page__notice-dot">•</text>
            <text class="unloss-page__notice-text">解挂后卡片将恢复正常使用状态</text>
          </view>
          <view class="unloss-page__notice-item">
            <text class="unloss-page__notice-dot">•</text>
            <text class="unloss-page__notice-text">解挂操作需要身份验证，确保是卡片本人操作</text>
          </view>
          <view class="unloss-page__notice-item">
            <text class="unloss-page__notice-dot">•</text>
            <text class="unloss-page__notice-text">解挂后请妥善保管好您的校园卡</text>
          </view>
          <view class="unloss-page__notice-item">
            <text class="unloss-page__notice-dot">•</text>
            <text class="unloss-page__notice-text">如有疑问，请联系校园卡服务中心：12345678</text>
          </view>
        </view>
      </view>

      <!-- 确认按钮 -->
      <view class="unloss-page__footer">
        <view class="unloss-page__confirm-btn" @click="showConfirmDialog">
          确认解挂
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
  cardNo: '',
  studentId: ''
});

// 确认提示框
const confirmDialogData = ref({
  visible: false,
  title: '确认解挂',
  message: '您确定要解除此校园卡的挂失状态吗？解挂后卡片将恢复正常使用。',
  confirmText: '确认解挂',
  cancelText: '取消'
});

// 页面加载时获取卡片信息
onMounted(async () => {
  try {
    await cardStore.fetchCardInfo();
  } catch (error) {
    console.error('获取卡片信息失败:', error);
  }
});

// 返回上一页
const goBack = () => {
  uni.navigateBack();
};

// 显示确认提示框
const showConfirmDialog = () => {
  // 验证表单
  if (!form.value.cardNo) {
    uni.showToast({ title: '请输入校园卡卡号', icon: 'none' });
    return;
  }
  if (!form.value.studentId) {
    uni.showToast({ title: '请输入学号', icon: 'none' });
    return;
  }
  confirmDialogData.value.visible = true;
};

// 处理确认
const handleConfirm = async () => {
  confirmDialogData.value.visible = false;
  uni.showLoading({ title: '解挂中...' });
  try {
    await cardStore.unReportLoss({
      cardNo: form.value.cardNo,
      studentId: form.value.studentId
    });
    uni.showToast({ 
      title: '解挂成功', 
      icon: 'success',
      duration: 2000
    });
    // 2秒后返回上一页
    setTimeout(() => {
      uni.navigateBack();
    }, 2000);
  } catch (error) {
    uni.showToast({ 
      title: '解挂失败', 
      icon: 'none' 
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

.unloss-page {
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