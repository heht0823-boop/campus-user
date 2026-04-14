<template>
  <view
    class="func-button"
    :class="[`func-button--${variant}`, `func-button--${size}`]"
    @click="handleClick"
  >
    <view class="func-button__content">
      <text class="func-button__title">{{ title }}</text>
      <text class="func-button__desc">{{ desc }}</text>
    </view>
    <image
      src="/static/icons/arrow-right.png"
      class="func-button__arrow"
    ></image>
  </view>
</template>

<script setup>
const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  desc: {
    type: String,
    required: true,
  },
  variant: {
    type: String,
    default: "default",
    validator: (value) => ["default", "primary"].includes(value),
  },
  size: {
    type: String,
    default: "md",
    validator: (value) => ["sm", "md", "lg"].includes(value),
  },
});

const emit = defineEmits(["click"]);

const handleClick = () => {
  emit("click");
};
</script>

<style lang="scss" scoped>
@import "@/styles/index.scss";

.func-button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $spacing-24;
  border-radius: $border-radius-xl;
  background: $bg-white;
  border: $border-width solid $border-light;
  transition: all $transition-base;
  cursor: pointer;
  box-shadow: $shadow-sm;

  &:active {
    background: $bg-light;
    border-color: $primary;
    transform: translateY(0);
  }

  &--primary {
    background: $bg-primary;
    color: $text-white;
    border-color: $primary;

    &:active {
      background: darken($bg-primary, 5%);
    }
  }

  &--sm {
    padding: $spacing-16;

    .func-button__title {
      font-size: $font-desc;
    }

    .func-button__desc {
      font-size: $font-tip;
    }
  }

  &--md {
    padding: $spacing-28;

    .func-button__title {
      font-size: $font-content;
    }

    .func-button__desc {
      font-size: $font-desc;
    }
  }

  &--lg {
    padding: $spacing-32;

    .func-button__title {
      font-size: $font-xl;
    }

    .func-button__desc {
      font-size: $font-content;
    }
  }
}

.func-button__content {
  flex: 1;
}

.func-button__title {
  font-weight: $font-weight-medium;
  margin-bottom: $spacing-8;
  transition: all $transition-base;
}

.func-button__desc {
  color: $text-regular;
  transition: all $transition-base;
  line-height: 1.4;
}

.func-button__arrow {
  width: 28rpx;
  height: 28rpx;
  transition: all $transition-base;
  margin-left: $spacing-16;
  flex-shrink: 0;
}

.func-button--primary .func-button__desc {
  color: rgba(255, 255, 255, 0.85);
}

.func-button--primary .func-button__arrow {
  filter: brightness(0) invert(1);
}

.func-button:active .func-button__arrow {
  transform: translateX(8rpx);
}
</style>
