<template>
  <view class="page-container">
    <!-- 公告标题 -->
    <view class="card">
      <text class="text-title" style="font-size: 36rpx; font-weight: bold">{{
        detail.title
      }}</text>
      <view class="flex mt-20">
        <text class="text-tip">发布时间：{{ detail.time }}</text>
      </view>
    </view>

    <!-- 公告内容 -->
    <view class="card mt-20">
      <text class="text-content" style="line-height: 1.8">{{
        detail.content
      }}</text>
    </view>

    <!-- 附件（如果有） -->
    <view class="card mt-20" v-if="detail.attachments?.length > 0">
      <text class="text-title">附件</text>
      <view class="divider mt-20"></view>
      <view
        v-for="(item, index) in detail.attachments"
        :key="index"
        class="attachment-item mt-20"
      >
        <image src="/static/icons/file.png" class="file-icon"></image>
        <text class="text-desc ml-20">{{ item.name }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import { useEduStore } from "@/store/edu";

const eduStore = useEduStore();

// 页面加载时获取参数
onLoad((options) => {
  const { id } = options;
  if (id) {
    fetchDetail(id);
  }
});

// 计算属性获取详情数据
const detail = computed(() => {
  const data = eduStore.noticeDetail;
  if (!data) {
    return {
      id: "",
      title: "加载中...",
      content: "",
      time: "",
      attachments: [],
    };
  }
  return {
    id: data.id || "",
    title: data.title || "加载中...",
    content: data.content || "",
    time: data.date || "",
    attachments: [],
  };
});

// 获取公告详情
const fetchDetail = async (id) => {
  try {
    await eduStore.fetchNoticeDetail(id);
  } catch (error) {
    console.error("获取公告详情失败:", error);
    uni.showToast({
      title: "获取公告详情失败",
      icon: "none",
    });
  }
};
</script>

<style lang="scss" scoped>
.page-container {
  padding: 20rpx;
}

.card {
  background: #fff;
  border-radius: 12rpx;
  padding: 30rpx;
}

.mt-20 {
  margin-top: 20rpx;
}

.flex {
  display: flex;
}

.text-title {
  font-size: 32rpx;
  color: #333;
}

.text-content {
  font-size: 28rpx;
  color: #333;
  line-height: 1.6;
}

.text-tip {
  font-size: 24rpx;
  color: #999;
}

.text-desc {
  font-size: 28rpx;
  color: #666;
}

.divider {
  height: 1rpx;
  background: #f0f0f0;
  margin: 20rpx 0;
}

.attachment-item {
  display: flex;
  align-items: center;
  padding: 20rpx;
  background: #f5f5f5;
  border-radius: 8rpx;
}

.file-icon {
  width: 40rpx;
  height: 40rpx;
}

.ml-20 {
  margin-left: 20rpx;
}
</style>
