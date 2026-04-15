<template>
  <view class="message-page">
    <!-- 顶部导航栏 -->
    <view class="message-page__navbar">
      <view class="message-page__back-btn" @click="goBack">
        <image src="/static/icons/arrow-left.png" class="message-page__icon-size"></image>
      </view>
      <text class="message-page__navbar-title">消息通知</text>
      <view class="message-page__read-all-btn" @click="markReadAll">
        <text class="message-page__read-all-text">全部已读</text>
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="messageStore.isLoading" class="message-page__loading-container">
      <text>加载中...</text>
    </view>

    <view class="message-page__content">
      <view v-if="messageStore.messageList.length === 0">
        <empty content="暂未更多消息" />
      </view>

      <view v-else>
        <view
          class="message-page__message-item"
          v-for="(item, index) in messageStore.messageList"
          :key="item.id || index"
          @click="goDetail(item.id)"
        >
          <view class="message-page__message-icon">
            <image :src="iconMap[item.type]" class="message-page__icon"></image>
            <view class="message-page__unread-dot" v-if="item.is_read === 0"></view>
          </view>
          <view class="message-page__message-content">
            <view class="message-page__message-header">
              <text class="message-page__message-title">{{ item.title }}</text>
              <text class="message-page__message-time">{{
                item.created_at || item.time
              }}</text>
            </view>
            <text class="message-page__message-text">{{ item.content }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import empty from "@/components/empty.vue";
import { useMessageStore } from "@/store/message";

const iconMap = ref({
  comment: "/static/icons/functionIcon/评论.png",
  notice: "/static/icons/functionIcon/通知.png",
  like: "/static/icons/functionIcon/点赞.png",
  system: "/static/icons/functionIcon/系统维护.png",
});

// 消息 store
const messageStore = useMessageStore();

onMounted(() => {
  getMessageList();
});

// 获取消息列表
const getMessageList = async () => {
  try {
    await messageStore.fetchMessageList();
  } catch (error) {
    console.error("获取消息列表失败:", error);
  }
};

const goBack = () => {
  uni.navigateBack();
};

const markReadAll = async () => {
  uni.showModal({
    title: "提示",
    content: "确定标记所有消息为已读？",
    success: async (res) => {
      if (res.confirm) {
        try {
          await messageStore.readAllMessage();
          await getMessageList();
          uni.showToast({ title: "已全部标记", icon: "success" });
        } catch (error) {
          console.error("标记全部已读失败:", error);
          uni.showToast({ title: "操作失败", icon: "none" });
        }
      }
    },
  });
};

const goDetail = async (id) => {
  try {
    await messageStore.readMessage(id);
    await getMessageList();
    uni.navigateTo({
      url: `/pages/message/detail/detail?id=${id}`,
    });
  } catch (error) {
    console.error("标记已读失败:", error);
  }
};
</script>

<style scoped lang="scss">
@import '@/styles/variables.scss';

.message-page {
  min-height: 100vh;
  background-color: $bg-page;

  &__navbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: $spacing-20 $spacing-24;
    border-bottom: $border-width solid $border-light;
    background-color: $bg-white;
  }

  &__back-btn {
    width: 60rpx;
    height: 60rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: opacity $transition-base;

    &:active {
      opacity: 0.7;
    }
  }

  &__icon-size {
    width: 32rpx;
    height: 32rpx;
  }

  &__navbar-title {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
  }

  &__read-all-btn {
    width: 120rpx;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    transition: opacity $transition-base;

    &:active {
      opacity: 0.7;
    }
  }

  &__read-all-text {
    font-size: $font-size-xs;
    color: $text-secondary;
  }

  &__loading-container {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 160rpx;
    color: $text-secondary;
  }

  &__content {
    margin-top: $spacing-20;
    padding: 0 $spacing-24;
  }

  &__message-item {
    display: flex;
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    padding: $spacing-30;
    margin-bottom: $spacing-20;
    transition: background-color $transition-base;

    &:active {
      background-color: $bg-light;
    }
  }

  &__message-icon {
    margin-right: $spacing-20;
    position: relative;
    flex-shrink: 0;
  }

  &__icon {
    width: 100rpx;
    height: 100rpx;
    border-radius: $border-radius-md;
    background-color: $bg-white;
  }

  &__unread-dot {
    width: 16rpx;
    height: 16rpx;
    background-color: #ff4d4f;
    border-radius: 50%;
    position: absolute;
    top: 0;
    right: 0;
  }

  &__message-content {
    flex: 1;
    overflow: hidden;
  }

  &__message-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-10;
  }

  &__message-title {
    font-size: $font-size-sm;
    color: $text-primary;
    font-weight: $font-weight-medium;
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__message-time {
    font-size: $font-size-xs;
    color: $text-tertiary;
    flex-shrink: 0;
    margin-left: $spacing-16;
  }

  &__message-text {
    font-size: $font-size-sm;
    color: $text-secondary;
    line-height: $line-height-base;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
}
</style>
