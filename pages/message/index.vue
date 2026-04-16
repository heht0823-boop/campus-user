<template>
  <view class="message-container">
    <!-- 顶部导航栏 -->
    <view class="navbar">
      <view
        class="back-btn"
        @touchstart="isPressed = true"
        @touchend="isPressed = false"
        @click="goBack"
      >
        <image src="/static/icons/arrow-left.png" class="icon-size"></image>
      </view>
      <text class="navbar-title">消息通知</text>
      <view
        class="read-all-btn"
        @touchstart="isPressed = true"
        @touchend="isPressed = false"
        @click="markReadAll"
      >
        <text class="read-all-text">全部已读</text>
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="messageStore.isLoading" class="loading-container">
      <text>加载中...</text>
    </view>

    <view class="content">
      <view v-if="messageStore.messageList.length === 0">
        <empty content="暂未更多消息" />
      </view>

      <view v-else>
        <view
          class="message-item"
          v-for="(item, index) in messageStore.messageList"
          :key="item.id || index"
          @touchstart="pressIndex = index"
          @touchend="pressIndex = -1"
          @click="goDetail(item.id)"
        >
          <view class="message-icon">
            <image :src="iconMap[item.type]" class="icon-function"></image>
            <view class="unread-dot" v-if="item.is_read === 0"></view>
          </view>
          <view class="message-content">
            <view class="message-header">
              <text class="message-title">{{ item.title }}</text>
              <text class="message-time">{{
                item.created_at || item.time
              }}</text>
            </view>
            <text class="message-text">{{ item.content }}</text>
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
const isPressed = ref(false);
const pressIndex = ref(-1);

// 获取消息列表
const getMessageList = async () => {
  try {
    await messageStore.fetchMessageList();
  } catch (error) {
    console.error("获取消息列表失败:", error);
  }
};

onMounted(() => {
  getMessageList();
});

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
@import "@/styles/variables.scss";

/* 消息页面样式 */
.message-container {
  min-height: 100vh;
  background-color: $bg-gray;
}

.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 24rpx;
  border-bottom: 1rpx solid $border-base;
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

.read-all-btn {
  width: 60rpx;
  text-align: right;
}

.read-all-btn:active {
  opacity: 0.7;
}

.read-all-text {
  font-size: $font-size-sm;
  color: $text-regular;
}

.loading-container {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 160rpx;
  color: $text-regular;
  animation: pulse 1.5s infinite;
}

.content {
  margin-top: 20rpx;
  padding: 0 24rpx;
}

.message-item {
  display: flex;
  background-color: $bg-white;
  border-radius: $radius-md;
  box-shadow: $shadow-sm;
  padding: 30rpx;
  margin-bottom: 20rpx;
  transition: $transition-base;
}

.message-item:active {
  background-color: $bg-gray;
  transform: scale(0.98);
}

.message-icon {
  margin-right: 20rpx;
  position: relative;
}

.icon {
  border-radius: $radius-md;
  background-color: $bg-white;
}

.unread-dot {
  width: 16rpx;
  height: 16rpx;
  background-color: $error-color;
  border-radius: $radius-full;
  position: absolute;
  top: 30rpx;
  left: 36rpx;
}

.message-content {
  flex: 1;
}

.message-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10rpx;
}

.message-title {
  font-size: $font-size-base;
  color: $text-primary;
  font-weight: $font-weight-medium;
}

.message-time {
  font-size: 22rpx;
  color: $text-secondary;
}

.message-text {
  font-size: $font-size-sm;
  color: $text-regular;
  line-height: 36rpx;
}

/* 动画效果 */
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
