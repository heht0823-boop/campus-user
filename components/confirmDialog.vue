<template>
  <view class="confirm-dialog" v-if="visible">
    <view class="confirm-dialog__overlay" @click="handleOverlayClick"></view>
    <view class="confirm-dialog__content">
      <view v-if="title" class="confirm-dialog__title">{{ title }}</view>
      <view class="confirm-dialog__message">{{ message }}</view>
      <view class="confirm-dialog__footer">
        <view
          v-if="showCancel"
          class="confirm-dialog__btn confirm-dialog__btn--cancel"
          @click="handleCancel"
        >
          {{ cancelText }}
        </view>
        <view
          class="confirm-dialog__btn confirm-dialog__btn--confirm"
          @click="handleConfirm"
        >
          {{ confirmText }}
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { defineProps, defineEmits } from "vue";

const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: "",
  },
  message: {
    type: String,
    required: true,
  },
  confirmText: {
    type: String,
    default: "确认",
  },
  cancelText: {
    type: String,
    default: "取消",
  },
  showCancel: {
    type: Boolean,
    default: true,
  },
});

const emit = defineEmits(["confirm", "cancel", "close"]);

const handleConfirm = () => {
  emit("confirm");
};

const handleCancel = () => {
  emit("cancel");
};

const handleOverlayClick = () => {
  emit("close");
};
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.confirm-dialog {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;

  &__overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
  }

  &__content {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    padding: $spacing-32;
    width: 80%;
    max-width: 500rpx;
    position: relative;
    z-index: 1;

    &::after {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: $border-width;
      background-color: $border-light;
    }
  }

  &__title {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
    margin-bottom: $spacing-20;
    text-align: center;
  }

  &__message {
    font-size: $font-size-base;
    color: $text-regular;
    line-height: $line-height;
    margin-bottom: $spacing-32;
    text-align: center;
  }

  &__footer {
    display: flex;
    border-top: $border-width solid $border-light;
    margin: 0 -$spacing-32 -$spacing-32;

    &::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: $border-width;
      background-color: $border-light;
    }
  }

  &__btn {
    flex: 1;
    padding: $spacing-20;
    text-align: center;
    font-size: $font-size-base;
    font-weight: $font-weight-medium;

    &--cancel {
      color: $text-secondary;
      border-right: $border-width solid $border-light;

      &:active {
        background-color: $bg-page;
      }
    }

    &--confirm {
      color: $primary;

      &:active {
        background-color: rgba($primary, 0.1);
      }
    }
  }
}
</style>
