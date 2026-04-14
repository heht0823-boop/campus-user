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
      <view class="bg-white rounded-lg shadow-sm p-24 mb-16 hover-shadow">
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
          class="bg-white rounded-lg shadow-sm p-24 mb-16 hover-shadow"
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

.px-24 {
  padding-left: $spacing-24;
  padding-right: $spacing-24;
}

.py-16 {
  padding-top: $spacing-16;
  padding-bottom: $spacing-16;
}

.flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

.h-200 {
  height: $spacing-200;
}

.text-secondary {
  color: $text-secondary;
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

.text-base {
  font-size: $font-size-base;
}

.text-regular {
  color: $text-regular;
}

.text-2xl {
  font-size: $font-size-2xl;
}

.font-bold {
  font-weight: $font-weight-bold;
}

.text-primary {
  color: $text-primary;
}

.mt-20 {
  margin-top: $spacing-20;
}

.text-sm {
  font-size: $font-size-sm;
}

.text-main {
  color: $primary;
}

.text-xl {
  font-size: $font-size-xl;
}

.flex-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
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
