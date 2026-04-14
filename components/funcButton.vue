<template>
  <view
    class="flex rounded-xl border border-light bg-white shadow-sm transition pointer"
    :class="[
      variant === 'primary' ? 'bg-primary border-main text-white' : '',
      size === 'sm' ? 'p-16' : size === 'lg' ? 'p-32' : 'p-28',
    ]"
    @click="handleClick"
  >
    <view class="flex-1">
      <text
        class="font-medium mb-8 transition"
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
      class="transition ml-16"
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
.border-main {
  border-color: $primary;
}

/* 交互样式 */
:deep(view):active {
  background-color: $bg-light;
  border-color: $primary;
  transform: translateY(0);
}

:deep(view):active image {
  transform: translateX($spacing-8);
}

:deep(view.bg-primary):active {
  background-color: darken($primary, 10%);
}
</style>
