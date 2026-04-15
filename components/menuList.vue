<template>
  <view
    class="bg-white rounded-xl shadow-sm overflow-hidden transition hover-shadow"
  >
    <view
      class="flex p-28 border-light transition pointer hover-scale"
      v-for="(item, index) in menuItems"
      :key="item.id"
      :class="index === menuItems.length - 1 ? 'border-b-0' : ''"
      @click="handleItemClick(item.path)"
    >
      <view class="flex">
        <view
          class="w-72 h-72 bg-light rounded-md flex-center mr-20 shadow-sm transition hover-scale"
        >
          <image
            :src="item.icon"
            class="transition icon-size"
            mode="aspectFit"
          ></image>
        </view>
        <text class="text-base text-primary font-medium transition mt-16">
          {{ item.name }}
        </text>
      </view>
      <image
        src="/static/icons/arrow-right.png"
        class="transition ml-16 icon-card mt-16"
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

/* 交互样式 */
:deep(view):active {
  background-color: $bg-light;
}

:deep(view):active .bg-light {
  transform: scale(1.05);
  background: $bg-primary;
  box-shadow: $shadow-md;
}

:deep(view):active .text-primary {
  color: $primary;
}
</style>
