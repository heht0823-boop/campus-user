<template>
  <view class="bg-gray">
    <!-- 顶部导航栏 -->
    <view class="flex-between px-24 py-20 bg-white">
      <view
        class="flex-center"
        @touchstart="isPressed = true"
        @touchend="isPressed = false"
        @click="goBack"
      >
        <image src="/static/icons/arrow-left.png" class="icon-size"></image>
      </view>
      <text class="text-lg font-bold text-primary">消息通知</text>
      <view
        class="text-right"
        @touchstart="isPressed = true"
        @touchend="isPressed = false"
        @click="markReadAll"
      >
        <text class="text-sm text-regular">全部已读</text>
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="messageStore.isLoading" class="flex-center text-secondary">
      <text>加载中...</text>
    </view>

    <view class="mt-20 px-24">
      <view v-if="(messageStore.messageList || []).length === 0">
        <empty content="暂未更多消息" />
      </view>

      <view v-else>
        <view
          class="flex bg-white rounded-md shadow-sm mb-20"
          v-for="(item, index) in messageStore.messageList || []"
          :key="item.id || index"
          @touchstart="pressIndex = index"
          @touchend="pressIndex = -1"
          @click="goDetail(item.id)"
        >
          <view class="mr-20">
            <image :src="iconMap[item.type]" class="icon-function"></image>
            <view class="bg-error rounded-full" v-if="item.is_read === 0"></view>
          </view>
          <view class="flex-1">
            <view class="flex-between">
              <text class="text-base font-medium text-primary">{{ item.title }}</text>
              <text class="text-xs text-secondary">{{
                item.created_at || item.time
              }}</text>
            </view>
            <text class="text-sm text-regular">{{ item.content }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { onShow } from "@dcloudio/uni-app";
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

onShow(() => {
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

const goDetail = (id) => {
  uni.navigateTo({
    url: `/pages/message/detail?id=${id}`,
  });
};
</script>

<style scoped>

@import "@/styles/variables.scss";

</style>
