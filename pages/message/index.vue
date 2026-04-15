<template>
  <view class="min-h-screen bg-page">
    <!-- 顶部导航栏 -->
    <view
      class="flex-between px-24 py-20 border-b border-light bg-white sticky top-0 z-10"
    >
      <view class="w-60" @click="goBack">
    >
      <view class="w-60" @click="goBack">
      <text class="text-xl font-bold text-primary">消息通知</text>
      <view class="w-60 text-right" @click="markReadAll">
        <text class="text-sm text-secondary">全部已读</text>
      <view class="w-60 text-right" @click="markReadAll">
        <text class="text-sm text-secondary">全部已读</text>
      </view>
    </view>
    <view
      v-if="messageStore.isLoading"
      class="flex-center h-200 text-secondary pulse"
    >
    <!-- 加载状态 -->
    <view
      v-if="messageStore.isLoading"
    <view class="mt-20 px-24">
    >
      <text>加载中...</text>
    </view>

    <view class="mt-20 px-24">
      <view v-if="messageStore.messageList.length === 0">
          class="bg-white rounded-lg shadow-sm p-30 mb-20 flex"
      </view>

          class="bg-white rounded-lg shadow-sm p-30 mb-20 flex"
          v-for="(item, index) in messageStore.messageList"
          <view class="mr-20">
          @click="goDetail(item.id)"
        >
              class="w-100 h-100 rounded-lg bg-white"
            <image
              :src="iconMap[item.type]"
              class="w-16 h-16 bg-error rounded-full absolute top-30 left-36"
            ></image>
            <view
              class="w-16 h-16 bg-error rounded-full absolute top-30 left-36"
          <view class="flex-1">
            <view class="flex-between">
              <text class="text-primary">{{ item.title }}</text>
              <text class="text-sm text-secondary">{{
            <view class="flex-between">
              <text class="text-primary">{{ item.title }}</text>
              <text class="text-sm text-secondary">{{
            <text class="text-sm text-secondary mt-10">{{ item.content }}</text>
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
</style>
<style scoped lang="scss">
@import "@/styles/variables.scss";
.w-60 {
.pulse {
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
}

.h-100 {
}

.h-16 {
