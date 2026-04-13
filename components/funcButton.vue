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
@import "@/styles/common.scss";
@import "@/styles/variables.scss";

.func-button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $spacing-24;
  border-radius: $border-radius-lg;
  background: $bg-white;
  border: $border-width solid $border-color;
  transition: all 0.3s ease;
  cursor: pointer;
  margin-bottom: $spacing-16;
  box-shadow: $shadow-sm;

  &:hover {
    background: $bg-light;
    border-color: $main-color;
    transform: translateY(-2rpx);
    box-shadow: $shadow-md;
  }

  &:active {
    background: $bg-main;
    color: $text-white;
    transform: translateY(0);
  }

  &--primary {
    background: $bg-main;
    color: $text-white;
    border-color: $main-color;

    &:hover {
      background: darken($bg-main, 5%);
      box-shadow: $shadow-md;
    }

    &:active {
      background: darken($bg-main, 10%);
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
    padding: $spacing-24;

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
      font-size: $font-title;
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
  transition: all 0.3s ease;
}

.func-button__desc {
  color: $text-desc;
  transition: all 0.3s ease;
  line-height: 1.4;
}

.func-button__arrow {
  width: 24rpx;
  height: 24rpx;
  transition: all 0.3s ease;
  margin-left: $spacing-16;
}

.func-button--active .func-button__title,
.func-button--active .func-button__desc {
  color: $text-white;
}

.func-button--active .func-button__arrow {
  filter: brightness(0) invert(1);
}

.func-button--hover .func-button__arrow {
  transform: translateX(4rpx);
}
</style>
