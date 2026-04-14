<template>
  <view class="bg-white rounded-xl p-32 shadow-sm transition hover-shadow">
    <view class="flex justify-around items-center">
      <view
        class="flex-1 py-20 relative hover-scale text-center"
        v-for="item in stats"
        :key="item.id"
      >
        <text class="block text-2xl font-bold text-main mb-12">{{
          item.num
        }}</text>
        <text class="text-sm text-regular">{{ item.name }}</text>
        <view
          v-if="stats.indexOf(item) < stats.length - 1"
          class="absolute right-0 top-50 border-l border-light h-32"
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

<style lang="scss" scoped>
@import "@/styles/variables.scss";

/* 页面个性化样式 */
.block {
  display: block;
}

.justify-around {
  justify-content: space-around;
}

.text-center {
  text-align: center;
}

.top-50 {
  top: 50%;
  transform: translateY(-50%);
}

.border-l {
  border-left: $border-width solid $border-light;
}

.h-32 {
  height: 32rpx;
}
</style>
