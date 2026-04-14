<template>
  <view class="bg-white rounded-xl p-32 shadow-sm transition hover-shadow">
    <view class="flex">
      <view
        class="flex-1 py-20 hover-scale text-center"
        v-for="item in stats"
        :key="item.id"
      >
        <text class="text-2xl font-bold text-main mb-12">{{ item.num }}</text>
        <text class="text-sm text-regular">{{ item.name }}</text>
        <view
          v-if="stats.indexOf(item) < stats.length - 1"
          class="border-l border-light h-32"
        ></view>
      </view>
    </view>
  </view>
</template>

<script setup>
const props = defineProps({
  stats: {
    type: Array,
    default: () => [],
  },
});
</script>

<style scss scoped>
@import "@/styles/variables.scss";

/* 页面个性化样式 */
.h-32 {
  height: 32rpx;
}
</style>
