<template>
  <view class="page-container">
    <!-- 顶部导航栏 -->
    <view class="page-header flex-between items-center">
      <view class="nav-left" @click="goBack">
        <image src="/static/icons/arrow-left.png" class="icon-arrow"></image>
      </view>
      <text class="nav-title text-title">消息通知</text>
      <view class="nav-right" @click="markReadAll">
        <text class="text-desc">全部已读</text>
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="messageStore.isLoading" class="loading-container">
      <text>加载中...</text>
    </view>

    <view class="list-wrap mt-20">
      <view v-if="messageStore.messageList.length === 0">
        <empty content="暂未更多消息" />
      </view>

      <view v-else>
        <view
          class="card message-item flex items-start m-20 p-30 rounded-lg shadow-sm"
          v-for="(item, index) in messageStore.messageList"
          :key="item.id || index"
          @click="goDetail(item.id)"
        >
          <view class="msg-left flex-shrink-0">
            <view class="avatar-wrap relative">
              <image
                :src="iconMap[item.type]"
                class="msg-avatar rounded-lg bg-white"
              ></image>
              <view
                class="dot absolute top-0 right-0"
                v-if="item.is_read === 0"
              ></view>
            </view>
          </view>
          <view class="msg-content flex-1 ml-20">
            <view class="flex-between items-center">
              <text class="text-title">{{ item.title }}</text>
              <text class="text-tip">{{ item.created_at || item.time }}</text>
            </view>
            <text class="text-desc mt-10">{{ item.content }}</text>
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

<style lang="scss" scoped>
@import '@/styles/common.scss';

.nav-left,
.nav-right {
  width: 60rpx;
}

.icon-back {
  width: 32rpx;
  height: 32rpx;
}

.msg-avatar {
  width: 100rpx;
  height: 100rpx;
}

.dot {
  width: 16rpx;
  height: 16rpx;
  background: $error-color;
  border-radius: $border-radius-full;
}

.relative {
  position: relative;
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
</style>
