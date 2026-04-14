<template>
  <view class="min-h-screen bg-page px-24 py-16">
    <!-- 冲突检测卡片 -->
    <view class="bg-white rounded-lg shadow-sm p-24 mb-16 hover-shadow">
      <view class="text-xl font-bold text-primary mb-30">冲突检测</view>
      <view class="text-base text-regular">当前已选课程无时间冲突</view>
    </view>

    <!-- 名额刷新卡片 -->
    <view class="bg-white rounded-lg shadow-sm p-24 mb-16 hover-shadow">
      <view class="text-xl font-bold text-primary mb-30">名额刷新</view>
      <view class="text-base text-regular">待抢课程</view>
      <view class="mt-20">
        <view
          class="border-b border-light pb-20 mb-20"
          v-for="item in waitList"
          :key="item.id"
        >
          <view class="flex-between">
            <view>
              <view class="text-base text-main">{{ item.name }}</view>
              <view class="text-sm text-secondary mt-20"
                >剩余名额 {{ item.quota }}</view
              >
            </view>
            <view
              class="px-20 py-12 bg-primary text-white rounded-lg text-sm font-medium"
              >刷新</view
            >
          </view>
        </view>
      </view>
    </view>

    <empty v-if="!waitList.length" content="暂无待抢课程" />
  </view>
</template>

<script setup>
import { ref } from "vue";
import empty from "@/components/empty.vue";

// 模拟待抢课程数据
const waitList = ref([
  { id: 1, name: "Python数据分析", quota: 3 },
  { id: 2, name: "UI设计基础", quota: 5 },
]);
</script>

<style lang="scss">
/* 全局样式 */
</style>

<style scoped lang="scss">
@import "@/styles/variables.scss";

/* 页面个性化样式 */
.min-h-screen {
  min-height: 100vh;
}

.px-24 {
  padding-left: $spacing-24;
  padding-right: $spacing-24;
}

.py-16 {
  padding-top: $spacing-16;
  padding-bottom: $spacing-16;
}

.bg-white {
  background-color: $bg-white;
}

.rounded-lg {
  border-radius: $border-radius-lg;
}

.shadow-sm {
  box-shadow: $shadow-sm;
}

.p-24 {
  padding: $spacing-24;
}

.mb-16 {
  margin-bottom: $spacing-16;
}

.text-xl {
  font-size: $font-size-xl;
}

.font-bold {
  font-weight: $font-weight-bold;
}

.text-primary {
  color: $text-primary;
}

.mb-30 {
  margin-bottom: $spacing-32;
}

.text-base {
  font-size: $font-size-base;
}

.text-regular {
  color: $text-regular;
}

.mt-20 {
  margin-top: $spacing-20;
}

.border-b {
  border-bottom: $border-width solid $border-light;
}

.border-light {
  border-color: $border-light;
}

.pb-20 {
  padding-bottom: $spacing-20;
}

.flex-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.text-main {
  color: $primary;
}

.text-sm {
  font-size: $font-size-sm;
}

.text-secondary {
  color: $text-secondary;
}

.px-20 {
  padding-left: $spacing-20;
  padding-right: $spacing-20;
}

.py-12 {
  padding-top: $spacing-12;
  padding-bottom: $spacing-12;
}

.bg-primary {
  background-color: $primary;
}

.text-white {
  color: $text-white;
}

.font-medium {
  font-weight: $font-weight-medium;
}
</style>
