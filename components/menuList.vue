<template>
  <view
    class="bg-white rounded-xl shadow-sm overflow-hidden transition hover-shadow"
  >
    <view
      class="flex items-center justify-between p-28 border-b border-light transition pointer hover-scale"
      v-for="(item, index) in menuItems"
      :key="item.id"
      :class="index === menuItems.length - 1 ? 'border-b-0' : ''"
      @click="handleItemClick(item.path)"
    >
      <view class="flex items-center">
        <view
          class="w-72 h-72 bg-light rounded-md flex-center mr-20 shadow-sm transition hover-scale"
        >
          <image
            :src="item.icon"
            class="w-36 h-36 transition"
            mode="aspectFit"
          ></image>
        </view>
        <text class="text-base text-primary font-medium transition">
          {{ item.name }}
        </text>
      </view>
      <image
        src="/static/icons/arrow-right.png"
        class="w-28 h-28 transition flex-shrink-0"
      ></image>
    </view>
  </view>
</template>

<script setup>
const props = defineProps({
  menuItems: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(["itemClick"]);

const handleItemClick = (path) => {
  emit("itemClick", path);
};
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

/* 页面个性化样式 */
.border-b-0 {
  border-bottom: none;
}

.w-72 {
  width: 72rpx;
}

.h-72 {
  height: 72rpx;
}

.w-36 {
  width: 36rpx;
}

.h-36 {
  height: 36rpx;
}

/* 交互样式 */
:deep(view):active {
  background-color: $bg-light;
}

:deep(view):active .bg-light {
  transform: scale(1.05);
  background: $bg-primary;
  box-shadow: $shadow-md;
}

:deep(view):active .w-36 {
  filter: brightness(0) invert(1);
  transform: scale(1.1);
}

:deep(view):active .text-primary {
  color: $primary;
}

:deep(view):active .w-28 {
  transform: translateX(8rpx);
}
</style>
