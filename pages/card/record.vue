<template>
  <view class="min-h-screen bg-page pb-96">
    <!-- 加载状态 -->
    <view
      v-if="cardStore.isLoading"
      class="flex flex-col items-center justify-center py-100"
    >
      <view
        class="w-40 h-40 border-4 border-light border-t-primary rounded-full animate-spin mb-16"
      ></view>
      <text class="text-secondary text-base">加载中...</text>
    </view>

    <view v-else class="p-24">
      <view
        class="bg-white rounded-lg shadow-sm p-24 mb-16 transition"
        v-for="(item, index) in cardStore.records"
        :key="item.id || index"
      >
        <view class="flex items-center">
          <view
            class="w-56 h-56 rounded-xl bg-light flex items-center justify-center mr-16"
            :class="item.type !== 0 ? 'bg-primary/10' : ''"
          >
            <image
              :src="
                item.type !== 0
                  ? '/static/icons/income.png'
                  : '/static/icons/expense.png'
              "
              class="w-32 h-32"
              mode="aspectFit"
            ></image>
          </view>
          <view class="flex-1">
            <text class="text-base text-primary font-medium mb-8">{{
              item.description || item.title
            }}</text>
            <view class="text-sm text-secondary">{{
              item.created_at || item.time
            }}</view>
          </view>
          <text
            class="text-lg font-bold text-primary min-w-120 text-right"
            :class="{ 'text-primary': item.type !== 0 }"
          >
            {{ item.type == 0 ? "-" : "+" }}¥{{ item.amount || item.money }}
          </text>
        </view>
      </view>

      <empty
        v-if="cardStore.records.length === 0"
        content="暂无交易记录"
        class="py-64"
      />
    </view>
  </view>
</template>

<script setup>
import { onMounted } from "vue";
import empty from "@/components/empty.vue";
import { useCardStore } from "@/store/card";

// 校园卡 store
const cardStore = useCardStore();

// 页面加载时获取数据
onMounted(async () => {
  try {
    await cardStore.fetchCardRecords({ page: 1, limit: 20 });
  } catch (error) {
    console.error("获取交易记录失败:", error);
  }
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

/* 页面个性化样式 */
.min-h-screen {
  min-height: 100vh;
}

.w-40 {
  width: 40rpx;
}

.h-40 {
  height: 40rpx;
}

.border-4 {
  border-width: 4rpx;
}

.border-t-primary {
  border-top-color: $primary;
}

.animate-spin {
  animation: spin 1s linear infinite;
}

.w-56 {
  width: 56rpx;
}

.h-56 {
  height: 56rpx;
}

.mr-16 {
  margin-right: $spacing-16;
}

.w-32 {
  width: 32rpx;
}

.h-32 {
  height: 32rpx;
}

.min-w-120 {
  min-width: 120rpx;
}

.py-100 {
  padding: 100rpx 0;
}

.py-64 {
  padding: $spacing-64 0;
}

.bg-primary\/10 {
  background-color: rgba($primary, 0.1);
}

/* 交互样式 */
.transition {
  transition: $transition-base;
}

.transition:active {
  transform: translateY(2rpx);
  box-shadow: $shadow-sm;
}

/* 动画 */
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
