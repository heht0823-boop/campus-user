<template>
  <view class="min-h-screen bg-page px-24 py-16">
    <!-- 冲突检测卡片 -->
    <view class="bg-white rounded-lg shadow-sm p-24 mb-16">
      <view class="text-xl font-bold text-primary mb-30">冲突检测</view>
      <view class="text-base text-regular">当前已选课程无时间冲突</view>
    </view>

    <!-- 名额刷新卡片 -->
    <view class="bg-white rounded-lg shadow-sm p-24 mb-16">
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

.mb-30 {
  margin-bottom: $spacing-32;
}
</style>
