<template>
  <view
    class="flex items-center justify-between rounded-xl border border-light bg-white shadow-sm transition pointer"
    :class="[
      variant === 'primary' ? 'bg-primary border-main text-white' : '',
      size === 'sm' ? 'p-16' : size === 'lg' ? 'p-32' : 'p-28',
    ]"
    @click="handleClick"
  >
    <view class="flex-1">
      <text
        class="font-medium mb-8 transition block"
        :class="
          size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-xl' : 'text-base'
        "
        >{{ title }}</text
      >
      <text
        class="text-regular transition"
        :class="
          size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-base' : 'text-sm'
        "
        :style="
          variant === 'primary' ? { color: 'rgba(255, 255, 255, 0.85)' } : {}
        "
        >{{ desc }}</text
      >
    </view>
    <image
      src="/static/icons/arrow-right.png"
      class="w-28 h-28 transition ml-16 flex-shrink-0"
      :style="
        variant === 'primary' ? { filter: 'brightness(0) invert(1)' } : {}
      "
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
@import "@/styles/variables.scss";

/* 页面个性化样式 */
.items-center {
  align-items: center;
}

.justify-between {
  justify-content: space-between;
}

.border-light {
  border-color: $border-light;
}

.bg-primary {
  background-color: $bg-primary;
}

.border-main {
  border-color: $primary;
}

.text-white {
  color: $text-white;
}

.p-16 {
  padding: $spacing-16;
}

.p-28 {
  padding: $spacing-28;
}

.p-32 {
  padding: $spacing-32;
}

.font-medium {
  font-weight: $font-weight-medium;
}

.mb-8 {
  margin-bottom: $spacing-8;
}

.text-regular {
  color: $text-regular;
}

.w-28 {
  width: 28rpx;
}

.h-28 {
  height: 28rpx;
}

.ml-16 {
  margin-left: $spacing-16;
}

/* 交互样式 */
:deep(view):active {
  background-color: $bg-light;
  border-color: $primary;
  transform: translateY(0);
}

:deep(view):active image {
  transform: translateX(8rpx);
}

:deep(view.bg-primary):active {
  background-color: #53a8e6;
}
</style>
