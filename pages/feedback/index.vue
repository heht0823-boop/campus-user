<template>
  <view class="min-h-screen bg-page">
    <!-- 顶部标签栏（全局规范） -->
    <view class="flex border-b border-light bg-white sticky top-0 z-10">
      <view
        class="flex-1 flex-center py-20 text-base text-regular relative transition"
        :class="activeTab === 0 ? 'text-primary font-medium' : ''"
        @click="switchTab(0)"
      >
        全部反馈
        <view
          v-if="activeTab === 0"
          class="absolute bottom-0 left-half transform translate-x-negative-half w-40 h-4 bg-primary rounded-full"
        ></view>
      </view>
      <view
        class="flex-1 flex-center py-20 text-base text-regular relative transition"
        :class="activeTab === 1 ? 'text-primary font-medium' : ''"
        @click="switchTab(1)"
      >
        我的反馈
        <view
          v-if="activeTab === 1"
          class="absolute bottom-0 left-half transform translate-x-negative-half w-40 h-4 bg-primary rounded-full"
        ></view>
      </view>
    </view>

    <!-- 加载状态 -->
    <view
      v-if="feedbackStore.isLoading"
      class="flex-center h-200 text-secondary pulse"
    >
      <text>加载中...</text>
    </view>

    <!-- 全部反馈列表 -->
    <view v-else-if="activeTab === 0" class="px-24 py-16">
      <view
        v-for="(item, index) in feedbackStore.feedbackList"
        :key="item.id || index"
        class="bg-white rounded-lg shadow-sm p-24 mb-16 hover-shadow"
        @click="goDetail(item.id)"
      >
        <view class="flex-between">
          <view class="text-base font-medium text-main flex-1">{{
            item.title
          }}</view>
          <view
            class="px-16 py-8 rounded-full text-sm"
            :class="
              item.status === 'replied'
                ? 'bg-primary/10 text-primary'
                : 'bg-gray text-regular'
            "
          >
            {{ item.status === "replied" ? "已回复" : "待处理" }}
          </view>
        </view>
        <view class="text-sm text-secondary mt-20">{{ item.content }}</view>
        <view class="text-xs text-secondary mt-20 flex-between">
          <text>{{ item.created_at || item.time }}</text>
          <text>点击查看详情</text>
        </view>
      </view>
      <!-- 空数据 -->
      <empty
        v-if="feedbackStore.feedbackList.length === 0"
        text="暂无公开反馈"
      />
    </view>

    <!-- 我的反馈列表 -->
    <view v-else class="px-24 py-16">
      <view
        v-for="(item, index) in feedbackStore.myFeedbackList"
        :key="item.id || index"
        class="bg-white rounded-lg shadow-sm p-24 mb-16 hover-shadow"
        @click="goDetail(item.id)"
      >
        <view class="flex-between">
          <view class="text-base font-medium text-main flex-1">{{
            item.title
          }}</view>
          <view
            class="px-16 py-8 rounded-full text-sm"
            :class="
              item.status === 'replied'
                ? 'bg-primary/10 text-primary'
                : 'bg-gray text-regular'
            "
          >
            {{ item.status === "replied" ? "已回复" : "待处理" }}
          </view>
        </view>
        <view class="text-sm text-secondary mt-20">{{ item.content }}</view>
        <view class="text-xs text-secondary mt-20 flex-between">
          <text>{{ item.created_at || item.time }}</text>
          <text>点击查看详情</text>
        </view>
      </view>
      <!-- 空数据 -->
      <empty
        v-if="feedbackStore.myFeedbackList.length === 0"
        text="你还未提交任何反馈"
      />
    </view>

    <!-- 固定提交按钮（悬浮底部） -->
    <view class="fixed bottom-120 left-0 right-0 p-30 bg-gray">
      <view
        class="bg-primary rounded-xl flex-center py-24 text-white font-medium hover-scale"
        @click="goPublish"
      >
        <text>提交反馈</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import empty from "@/components/empty.vue";
import { useFeedbackStore } from "@/store/feedback";

// 顶部标签激活状态
const activeTab = ref(0);

// 反馈 store
const feedbackStore = useFeedbackStore();

// 切换标签
const switchTab = async (tab) => {
  activeTab.value = tab;
  if (tab === 0) {
    await feedbackStore.fetchFeedbackList();
  } else {
    await feedbackStore.fetchMyFeedbackList();
  }
};

// 跳转详情页
const goDetail = (id) => {
  uni.navigateTo({ url: `/pages/feedback/detail?id=${id}` });
};

// 跳转提交页
const goPublish = () => {
  uni.navigateTo({ url: "/pages/feedback/publish" });
};

// 页面加载时获取数据
onMounted(async () => {
  try {
    await feedbackStore.fetchFeedbackList();
  } catch (error) {
    console.error("获取反馈列表失败:", error);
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

.border-b {
  border-bottom: $border-width solid $border-light;
}

.border-light {
  border-color: $border-light;
}

.bg-white {
  background-color: $bg-white;
}

.sticky {
  position: sticky;
}

.top-0 {
  top: 0;
}

.z-10 {
  z-index: 10;
}

.flex {
  display: flex;
}

.flex-1 {
  flex: 1;
}

.flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

.py-20 {
  padding-top: $spacing-20;
  padding-bottom: $spacing-20;
}

.text-base {
  font-size: $font-size-base;
}

.text-regular {
  color: $text-regular;
}

.relative {
  position: relative;
}

.text-primary {
  color: $text-primary;
}

.font-medium {
  font-weight: $font-weight-medium;
}

.absolute {
  position: absolute;
}

.bottom-0 {
  bottom: 0;
}

.left-half {
  left: 50%;
}

.transform {
  transform: translateX(-50%);
}

.translate-x-negative-half {
  transform: translateX(-50%);
}

.w-40 {
  width: 40rpx;
}

.h-4 {
  height: 4rpx;
}

.bg-primary {
  background-color: $primary;
}

.rounded-full {
  border-radius: 50%;
}

.flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

.h-200 {
  height: $spacing-160;
}

.text-secondary {
  color: $text-secondary;
}

.px-24 {
  padding-left: $spacing-24;
  padding-right: $spacing-24;
}

.py-16 {
  padding-top: $spacing-16;
  padding-bottom: $spacing-16;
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

.flex-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.text-main {
  color: $primary;
}

.px-16 {
  padding-left: $spacing-16;
  padding-right: $spacing-16;
}

.py-8 {
  padding-top: $spacing-8;
  padding-bottom: $spacing-8;
}

.text-sm {
  font-size: $font-size-sm;
}

.bg-gray {
  background-color: $bg-gray;
}

.mt-20 {
  margin-top: $spacing-20;
}

.text-xs {
  font-size: $font-size-xs;
}

.fixed {
  position: fixed;
}

.bottom-120 {
  bottom: 120rpx;
}

.left-0 {
  left: 0;
}

.right-0 {
  right: 0;
}

.p-30 {
  padding: $spacing-32;
}

.rounded-xl {
  border-radius: $border-radius-xl;
}

.py-24 {
  padding-top: $spacing-24;
  padding-bottom: $spacing-24;
}

.text-white {
  color: $text-white;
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
