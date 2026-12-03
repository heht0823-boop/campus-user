<template>
  <view v-if="modelValue" class="app-dialog">
    <view class="app-dialog__mask" @tap="handleMask"></view>
    <view class="app-dialog__panel" role="dialog" aria-modal="true">
      <view class="app-dialog__icon" :class="{ 'app-dialog__icon--danger': danger }">
        <text>{{ danger ? "!" : "i" }}</text>
      </view>
      <text class="app-dialog__title">{{ title }}</text>
      <text v-if="content" class="app-dialog__content">{{ content }}</text>
      <view class="app-dialog__actions">
        <button v-if="showCancel" class="app-dialog__button app-dialog__button--cancel" @tap="handleCancel">
          {{ cancelText }}
        </button>
        <button
          class="app-dialog__button app-dialog__button--confirm"
          :class="{ 'app-dialog__button--danger': danger }"
          @tap="handleConfirm"
        >
          {{ confirmText }}
        </button>
      </view>
    </view>
  </view>
</template>

<script setup>
const props = defineProps({
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: "提示" },
  content: { type: String, default: "" },
  confirmText: { type: String, default: "确定" },
  cancelText: { type: String, default: "取消" },
  showCancel: { type: Boolean, default: true },
  danger: { type: Boolean, default: false },
  maskClosable: { type: Boolean, default: false },
});

const emit = defineEmits(["update:modelValue", "confirm", "cancel"]);

function close() {
  emit("update:modelValue", false);
}

function handleCancel() {
  emit("cancel");
  close();
}

function handleConfirm() {
  emit("confirm");
  close();
}

function handleMask() {
  if (props.maskClosable) close();
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.app-dialog {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 $spacing-48;

  &__mask {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    background: rgba(6, 18, 40, 0.48);
    backdrop-filter: blur(6rpx);
    -webkit-backdrop-filter: blur(6rpx);
  }

  &__panel {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 600rpx;
    padding: $spacing-48 $spacing-40 $spacing-36;
    border-radius: 36rpx;
    background: #ffffff;
    box-shadow: 0 40rpx 100rpx rgba(6, 18, 40, 0.28);
    text-align: center;
    animation: app-dialog-in $duration-base $ease-out both;
  }

  &__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 88rpx;
    height: 88rpx;
    margin: 0 auto $spacing-24;
    border-radius: 50%;
    background: $primary-tint;
    color: $primary;
    font-size: 40rpx;
    font-weight: 700;
  }

  &__icon--danger {
    background: $bg-error;
    color: $error-color;
  }

  &__title {
    display: block;
    color: $text-primary;
    font-size: 34rpx;
    font-weight: 600;
    line-height: 1.4;
  }

  &__content {
    display: block;
    margin-top: $spacing-16;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.65;
  }

  &__actions {
    display: flex;
    gap: $spacing-20;
    margin-top: $spacing-40;
  }

  &__button {
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: center;
    height: 92rpx;
    border: 0;
    border-radius: $radius-xl;
    font-size: $font-size-sm-rpx;
    font-weight: 600;
    line-height: 1;
  }

  &__button--cancel {
    background: $surface_container_low;
    color: $text-secondary;
  }

  &__button--confirm {
    background: $gradient-primary;
    color: #ffffff;
    box-shadow: 0 12rpx 28rpx rgba(47, 107, 255, 0.22);
  }

  &__button--danger {
    background: linear-gradient(135deg, #ef4444 0%, #f87171 100%);
    box-shadow: 0 12rpx 28rpx rgba(239, 68, 68, 0.22);
  }

  &__button:active {
    transform: scale(0.97);
  }
}

@keyframes app-dialog-in {
  from { opacity: 0; transform: translateY(24rpx) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

@media (prefers-reduced-motion: reduce) {
  .app-dialog__panel { animation: none; }
}
</style>
