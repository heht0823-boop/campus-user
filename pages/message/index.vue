<template>
  <view class="min-h-screen bg-page">
    <!-- 顶部导航栏 -->
    <view
      class="flex-between items-center px-24 py-20 border-b border-light bg-white sticky top-0 z-10"
    >
      <view class="w-60" @click="goBack">
        <image src="/static/icons/arrow-left.png" class="w-32 h-32"></image>
      </view>
      <text class="text-xl font-bold text-primary">消息通知</text>
      <view class="w-60 text-right" @click="markReadAll">
        <text class="text-sm text-secondary">全部已读</text>
      </view>
    </view>

    <!-- 加载状态 -->
    <view
      v-if="messageStore.isLoading"
      class="flex-center h-200 text-secondary pulse"
    >
      <text>加载中...</text>
    </view>

    <view class="mt-20 px-24">
      <view v-if="messageStore.messageList.length === 0">
        <empty content="暂未更多消息" />
      </view>

      <view v-else>
        <view
          class="bg-white rounded-lg shadow-sm p-30 mb-20 hover-shadow flex items-start"
          v-for="(item, index) in messageStore.messageList"
          :key="item.id || index"
          @click="goDetail(item.id)"
        >
          <view class="flex-shrink-0">
            <view class="relative">
              <image
                :src="iconMap[item.type]"
                class="w-100 h-100 rounded-lg bg-white"
              ></image>
              <view
                class="absolute top-0 right-0 w-16 h-16 bg-error rounded-full"
                v-if="item.is_read === 0"
              ></view>
            </view>
          </view>
          <view class="flex-1 ml-20">
            <view class="flex-between items-center">
              <text class="text-base font-medium text-main">{{
                item.title
              }}</text>
              <text class="text-xs text-secondary">{{
                item.created_at || item.time
              }}</text>
            </view>
            <text class="text-sm text-secondary mt-10">{{ item.content }}</text>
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

<style lang="scss">
/* 全局样式 */
</style>

<style scoped lang="scss">
@import "@/styles/variables.scss";

/* 页面个性化样式 */
.min-h-screen {
  min-height: 100vh;
}

.flex-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.px-24 {
  padding-left: $spacing-24;
  padding-right: $spacing-24;
}

.py-20 {
  padding-top: $spacing-20;
  padding-bottom: $spacing-20;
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

.w-60 {
  width: 60rpx;
}

.w-32 {
  width: 32rpx;
}

.h-32 {
  height: 32rpx;
}

.text-xl {
  font-size: $font-size-xl;
}

.font-bold {
  font-weight: $font-weight-bold;
}

.text-primary {
  color: $text-primary;
}

.text-right {
  text-align: right;
}

.text-sm {
  font-size: $font-size-sm;
}

.text-secondary {
  color: $text-secondary;
}

.flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

.h-200 {
  height: $spacing-200;
}

.mt-20 {
  margin-top: $spacing-20;
}

.rounded-lg {
  border-radius: $border-radius-lg;
}

.shadow-sm {
  box-shadow: $shadow-sm;
}

.p-30 {
  padding: $ $spacing-20;
}

.flex {
  display: flex;
}

.items-start {
  align-items: flex-start;
}

.flex-shrink-0 {
  flex-shrink: 0;
}

.relative {
  position: relative;
}

.w-100 {
  width: 100rpx;
}

.h-100 {
  height: 100rpx;
}

.absolute {
  position: absolute;
}

.top-0 {
  top: 0;
}

.right-0 {
  right: 0;
}

.w-16 {
  width: 16rpx;
}

.h-16 {
  height: 16rpx;
}

.bg-error {
  background-color: $error-color;
}

.rounded-full {
  border-radius: 50%;
}

.ml-20 {
  margin-left: $spacing-20;
}

.flex-1 {
  flex: 1;
}

.text-base {
  font-size: $font-size-base;
}

.font-medium {
  font-weight: $font-weight-medium;
}

.text-main {
  color: $primary;
}

.text-xs {
  font-size: $font-size-xs;
}

.mt-10 {
  margin-top: $spacing-10;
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
