<template>
  <view class="bg-white rounded-xl p-32 shadow-sm transition hover-shadow">
    <view class="flex">
      <image
        class="w-112 h-112 rounded-full shadow-md mr-28 hover-scale"
        :src="userInfo?.avatar || '/static/icons/avatar.png'"
        mode="aspectFill"
      ></image>
      <view class="flex-1 flex-col ml-12 text-center">
        <text class="text-xl font-bold text-primary mb-12">{{
          userInfo?.nickname || "用户"
        }}</text>
        <text class="text-sm text-regular mb-12">{{
          `学号：${userInfo?.stuId || "暂未信息"} | 学院：${userInfo?.college || "暂未信息"}`
        }}</text>
        <text
          class="text-xs px-16 py-8 rounded-md bg-light text-primary font-medium hover-scale"
          :class="userInfo?.is_verified ? 'bg-success text-success' : ''"
          @click="handleAuthClick"
        >
          {{ userInfo?.is_verified ? "已实名" : "未实名" }}
        </text>
      </view>
    </view>
  </view>
</template>

<script setup>
const props = defineProps({
  userInfo: {
    type: Object,
    default: () => ({}),
  },
});

const emit = defineEmits(["authClick"]);

const handleAuthClick = () => {
  emit("authClick");
};
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

/* 页面个性化样式 */
.w-112 {
  width: 112rpx;
}

.h-112 {
  height: 112rpx;
}
</style>
