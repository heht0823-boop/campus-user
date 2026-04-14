<template>
  <view class="min-h-screen bg-page px-24 py-16">
    <!-- 加载状态 -->
    <view
      v-if="scoreStore.isLoading"
      class="flex-center h-200 text-secondary pulse"
    >
      <text>加载中...</text>
    </view>

    <view v-else>
      <!-- 统计卡片 -->
      <view class="bg-white rounded-lg shadow-sm p-24 mb-16">
        <view class="text-base text-regular">加权平均分</view>
        <view class="text-2xl font-bold text-primary mt-20">{{
          scoreStore.scoreSummary?.average || "0.0"
        }}</view>
        <view class="text-sm text-secondary mt-20"
          >已修课程 {{ scoreStore.scoreSummary?.course_count || 0 }} 门</view
        >
      </view>

      <!-- 成绩列表 -->
      <view class="mt-20">
        <view
          class="bg-white rounded-lg shadow-sm p-24 mb-16"
          v-for="(item, index) in scoreStore.scoreList"
          :key="item.id || index"
        >
          <view class="flex-between">
            <view>
              <view class="text-base text-main">{{
                item.course_name || item.name
              }}</view>
              <view class="text-sm text-secondary mt-20"
                >{{ item.credit || 0 }} 学分</view
              >
            </view>
            <view class="text-xl font-bold text-primary">{{
              item.score || 0
            }}</view>
          </view>
        </view>
      </view>

      <empty v-if="scoreStore.scoreList.length === 0" content="暂无成绩数据" />
    </view>
  </view>
</template>

<script setup>
import { onMounted } from "vue";
import empty from "@/components/empty.vue";
import { useScoreStore } from "@/store/score";

// 成绩 store
const scoreStore = useScoreStore();

// 页面加载时获取数据
onMounted(async () => {
  try {
    await scoreStore.fetchScoreSummary();
    await scoreStore.fetchScoreList();
  } catch (error) {
    console.error("获取成绩数据失败:", error);
  }
});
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

.h-200 {
  height: $spacing-160;
}

/* 动画 */
.pulse {
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0% {
    opacity: 0.6;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0.6;
  }
}
</style>
