<template>
  <view class="min-h-screen bg-page">
    <!-- 顶部导航栏 -->
    <view
      class="flex-between px-24 py-20 border-b border-light bg-white sticky top-0 z-10"
    >
      <view class="w-60" @click="goBack">
        <image src="/static/icons/arrow-left.png" class="icon-size"></image>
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
          class="bg-white rounded-lg shadow-sm p-30 mb-20 flex"
          v-for="(item, index) in messageStore.messageList"
          :key="item.id || index"
          @click="goDetail(item.id)"
        >
          <view class="mr-20">
            <image
              :src="iconMap[item.type]"
              class="w-100 h-100 rounded-lg bg-white"
            ></image>
            <view
              class="w-16 h-16 bg-error rounded-full absolute top-30 left-36"
              v-if="item.is_read === 0"
            ></view>
          </view>
          <view class="flex-1">
            <view class="flex-between">
              <text class="text-primary">{{ item.title }}</text>
              <text class="text-sm text-secondary">{{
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

.w-60 {
  width: 60rpx;
}

.w-100 {
  width: 100rpx;
}

.h-100 {
  height: 100rpx;
}

.w-16 {
  width: 16rpx;
}

.h-16 {
  height: 16rpx;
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
