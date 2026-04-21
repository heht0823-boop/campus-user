<template>
  <view class="bg-page">
    <!-- 加载状态 -->
    <view v-if="isLoading" class="flex-center text-secondary">
      <text class="text-base">加载中...</text>
    </view>

    <!-- 消息内容 -->
    <view v-else class="p-32">
      <view class="bg-white rounded-lg shadow-sm p-24 mb-24">
        <view class="flex-between mb-16">
          <text
            class="text-xs px-16 py-8 rounded-full"
            :class=""
          >
            {{ getTypeText(messageDetail.type) }}
          </text>
          <text
            class="text-xs"
            :class=""
          >
            {{ messageDetail.isRead === 1 ? "已读" : "未读" }}
          </text>
        </view>
        <text class="text-lg font-bold text-primary mb-16">{{
          messageDetail.title || "暂无标题"
        }}</text>
        <text class="text-sm text-secondary">{{
          formatTime(messageDetail.createTime)
        }}</text>
      </view>
      <view class="bg-white rounded-lg shadow-sm p-24 mb-24">
        <text class="text-sm text-secondary mb-16">消息内容</text>
        <text class="text-base text-primary">{{
          messageDetail.content || "暂无内容"
        }}</text>
      </view>
      <view v-if="messageDetail.relatedType" class="bg-white rounded-lg shadow-sm p-24">
        <text class="text-sm text-secondary mb-12">关联信息</text>
        <text class="text-base text-primary">{{ getRelatedText() }}</text>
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

const getTypeText = (type) => {
  const typeMap = {
    notice: "通知",
    comment: "评论",
    like: "点赞",
    system: "系统",
  };
  return typeMap[type] || "未知";
};

const formatTime = (time) => {
  if (!time) return "暂无时间";
  const date = new Date(time);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")} ${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
};

const getRelatedText = () => {
  const { relatedType, relatedId } = messageDetail;
  if (!relatedType) return "";
  const relatedMap = {
    order: "订单",
    errand: "跑腿",
    secondhand: "二手交易",
    lost: "失物招领",
  };
  return `相关${relatedMap[relatedType] || "信息"} #${relatedId}`;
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
        messageStore.markAsRead(id).catch((error) => {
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

<style scoped>

@import "@/styles/variables.scss";

</style>
