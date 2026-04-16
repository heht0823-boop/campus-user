<template>
  <view class="message-detail-page">
    <!-- 顶部导航栏 -->
    <view class="navbar">
      <view class="back-btn" @click="goBack">
        <image src="/static/icons/arrow-left.png" class="icon-size"></image>
      </view>
      <text class="navbar-title">消息详情</text>
      <view class="placeholder"></view>
    </view>

    <!-- 加载状态 -->
    <view v-if="isLoading" class="loading-wrap">
      <text class="loading-text">加载中...</text>
    </view>

    <!-- 消息内容 -->
    <view v-else class="content">
      <view class="message-header">
        <text class="message-title">{{ messageDetail.title }}</text>
        <text class="message-time">{{ messageDetail.created_at || messageDetail.time }}</text>
      </view>
      <view class="message-body">
        <text class="message-content">{{ messageDetail.content }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useMessageStore } from "@/store/message";

const messageStore = useMessageStore();
const isLoading = ref(true);

const messageDetail = computed(() => {
  return messageStore.currentMessage || {};
});

const goBack = () => {
  uni.navigateBack();
};

onMounted(async () => {
  try {
    const { id } = getCurrentPages()[getCurrentPages().length - 1].options;
    if (id) {
      await messageStore.fetchMessageDetail(id);
      // 标记为已读
      await messageStore.markAsRead(id);
    }
  } catch (error) {
    console.error("获取消息详情失败:", error);
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped lang="scss">
@import "@/styles/variables.scss";

.message-detail-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding-bottom: $spacing-40;

  .navbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: $spacing-24;
    border-bottom: $border-width solid $border-light;
    background-color: $bg-white;
    position: sticky;
    top: 0;
    z-index: 10;
  }

  .back-btn {
    width: 60rpx;
    height: 60rpx;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .back-btn:active {
    opacity: 0.7;
  }

  .navbar-title {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
  }

  .placeholder {
    width: 60rpx;
  }

  .loading-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 400rpx;
    color: $text-secondary;
    opacity: 0.8;
  }

  .loading-text {
    font-size: $font-size-base;
  }

  .content {
    padding: $spacing-32;
  }

  .message-header {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    padding: $spacing-24;
    margin-bottom: $spacing-24;
  }

  .message-title {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
    display: block;
    margin-bottom: $spacing-16;
  }

  .message-time {
    font-size: $font-size-sm;
    color: $text-secondary;
    display: block;
  }

  .message-body {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    padding: $spacing-24;
  }

  .message-content {
    font-size: $font-size-base;
    color: $text-primary;
    line-height: $line-height;
  }
}
</style>