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
        <view class="message-header-top">
          <text class="message-type-badge" :class="`message-type--${messageDetail.type}`">
            {{ getTypeText(messageDetail.type) }}
          </text>
          <text class="message-status" :class="{ 'message-status--read': messageDetail.isRead === 1 }">
            {{ messageDetail.isRead === 1 ? '已读' : '未读' }}
          </text>
        </view>
        <text class="message-title">{{ messageDetail.title || '暂无标题' }}</text>
        <text class="message-time">{{ formatTime(messageDetail.createTime) }}</text>
      </view>
      <view class="message-body">
        <text class="message-content-label">消息内容</text>
        <text class="message-content">{{ messageDetail.content || '暂无内容' }}</text>
      </view>
      <view v-if="messageDetail.relatedType" class="message-related">
        <text class="message-related-label">关联信息</text>
        <text class="message-related-text">{{ getRelatedText() }}</text>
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
  return messageStore.messageDetail || {};
});

const goBack = () => {
  uni.navigateBack();
};

const getTypeText = (type) => {
  const typeMap = {
    notice: '通知',
    comment: '评论',
    like: '点赞',
    system: '系统',
  };
  return typeMap[type] || '未知';
};

const formatTime = (time) => {
  if (!time) return '暂无时间';
  const date = new Date(time);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
};

const getRelatedText = () => {
  const { relatedType, relatedId } = messageDetail;
  if (!relatedType) return '';
  const relatedMap = {
    order: '订单',
    errand: '跑腿',
    secondhand: '二手交易',
    lost: '失物招领',
  };
  return `相关${relatedMap[relatedType] || '信息'} #${relatedId}`;
};

onMounted(async () => {
  const pages = getCurrentPages();
  const currentPage = pages[pages.length - 1];
  const options = currentPage?.options || {};
  const id = options.id;
  if (id) {
    try {
      // 先获取消息详情
      await messageStore.fetchMessageDetail(id);
      // 检查消息是否已读，未读才标记
      if (messageDetail.value && messageDetail.value.isRead !== 1) {
        // 标记为已读，不阻塞页面加载
        messageStore.markAsRead(id).catch(error => {
          console.error("标记已读失败:", error);
        });
      }
    } catch (error) {
      console.error("获取消息详情失败:", error);
    } finally {
      isLoading.value = false;
    }
  } else {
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

  .message-header-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-16;
  }

  .message-type-badge {
    font-size: $font-size-xs;
    padding: $spacing-8 $spacing-16;
    border-radius: $border-radius-full;
    background-color: rgba($primary, 0.1);
    color: $primary;
  }

  .message-type--system {
    background-color: rgba($accent-blue, 0.1);
    color: $accent-blue;
  }

  .message-type--comment {
    background-color: rgba($success-color, 0.1);
    color: $success-color;
  }

  .message-type--like {
    background-color: rgba($error-color, 0.1);
    color: $error-color;
  }

  .message-status {
    font-size: $font-size-xs;
    color: $text-secondary;
  }

  .message-status--read {
    color: $text-placeholder;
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
    margin-bottom: $spacing-24;
  }

  .message-content-label {
    font-size: $font-size-sm;
    color: $text-secondary;
    display: block;
    margin-bottom: $spacing-16;
  }

  .message-content {
    font-size: $font-size-base;
    color: $text-primary;
    line-height: $line-height;
  }

  .message-related {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    padding: $spacing-24;
  }

  .message-related-label {
    font-size: $font-size-sm;
    color: $text-secondary;
    display: block;
    margin-bottom: $spacing-12;
  }

  .message-related-text {
    font-size: $font-size-base;
    color: $primary;
  }
}
</style>
