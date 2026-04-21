<template>
  <view class="">
    <!-- 加载状态 -->
    <view
      v-if="scoreStore.isLoading"
      class=""
    >
      <text>加载中...</text>
    </view>

    <view v-else>
      <!-- 统计卡片 -->
      <view class="">
        <view class="">加权平均分</view>
        <view class="">{{
          scoreStore.scoreSummary?.avgScore || scoreStore.scoreSummary?.average || "0.0"
        }}</view>
        <view class=""
          >已修课程 {{ scoreStore.scoreSummary?.total || scoreStore.scoreSummary?.course_count || 0 }} 门</view
        >
      </view>

      <!-- 成绩列表 -->
      <view class="">
        <view
          class=""
          v-for="(item, index) in scoreStore.scoreList"
          :key="item.id || index"
        >
          <view class="">
            <view class="">
              <view class="">{{
                item.course_name || item.name
              }}</view>
              <view class=""
                >{{ item.credit || 0 }} 学分</view
              >
            </view>
            <view class="">{{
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

<style scoped>

@import '@/styles/variables.scss';

  min-height: 100vh;
  background-color: $bg-page;
  padding: $spacing-24 $spacing-24 $spacing-16;

  &__loading-container {
    display: flex;
    align-items: center;
    justify-content: center;
    height: $spacing-160;
    color: $text-secondary;
  }

  &__card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    padding: $spacing-24;
    margin-bottom: $spacing-16;
  }

  &__card-label {
    font-size: $font-size-base;
    color: $text-primary;
  }

  &__score-value {
    font-size: $font-size-2xl;
    font-weight: $font-weight-bold;
    color: $primary;
    margin-top: $spacing-20;
  }

  &__course-count {
    font-size: $font-size-sm;
    color: $text-secondary;
    margin-top: $spacing-20;
  }

  &__score-list {
    margin-top: $spacing-20;
  }

  &__score-item {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    padding: $spacing-24;
    margin-bottom: $spacing-16;
  }

  &__score-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__score-info {
    flex: 1;
  }

  &__course-name {
    font-size: $font-size-base;
    color: $text-primary;
  }

  &__course-credit {
    font-size: $font-size-sm;
    color: $text-secondary;
    margin-top: $spacing-20;
  }

  &__score-number {
    font-size: $font-size-xl;
    font-weight: $font-weight-bold;
    color: $primary;
  }
}

</style>
