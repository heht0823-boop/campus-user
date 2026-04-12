<template>
  <view class="page-container">
    <!-- 加载状态 -->
    <view v-if="lostFoundStore.isLoading" class="loading-container">
      <text>加载中...</text>
    </view>

    <!-- 内容区域 -->
    <view v-else>
      <!-- 物品信息 -->
      <view class="card">
        <view class="flex-between">
          <text
            class="text-title"
            style="font-size: 36rpx; font-weight: bold"
            >{{ detail.title }}</text
          >
          <text class="tag">{{ detail.statusText }}</text>
        </view>
        <view class="divider mt-20"></view>
        <view class="mt-20">
          <view class="flex-between mb-20">
            <text class="text-desc">丢失/捡到时间</text>
            <text class="text-content">{{ detail.time }}</text>
          </view>
          <view class="flex-between mb-20">
            <text class="text-desc">地点</text>
            <text class="text-content">{{ detail.place }}</text>
          </view>
          <view class="flex-between">
            <text class="text-desc">类型</text>
            <text class="text-content">{{ detail.typeText }}</text>
          </view>
        </view>
      </view>

      <!-- 物品描述 -->
      <view class="card mt-20">
        <text class="text-title">物品描述</text>
        <view class="divider mt-20"></view>
        <text class="text-content mt-20" style="line-height: 1.8">{{
          detail.desc
        }}</text>
      </view>

      <!-- 物品图片 -->
      <view class="card mt-20" v-if="detail.images?.length > 0">
        <text class="text-title">物品图片</text>
        <view class="divider mt-20"></view>
        <view class="image-list mt-20">
          <image
            v-for="(img, index) in detail.images"
            :key="index"
            :src="img"
            class="item-image"
            mode="aspectFill"
            @click="previewImage(index)"
          ></image>
        </view>
      </view>

      <!-- 联系人信息 -->
      <view class="card mt-20">
        <text class="text-title">联系人信息</text>
        <view class="divider mt-20"></view>
        <view class="flex mt-20">
          <image
            :src="detail.avatar || '/static/icons/avatar.png'"
            class="user-avatar"
          ></image>
          <view class="ml-20 flex-1">
            <text class="text-content">{{
              detail.contactName || "匿名用户"
            }}</text>
            <view class="text-desc mt-10">{{
              detail.contact
                ? "联系方式：" + detail.contact
                : "联系方式：请通过平台联系"
            }}</view>
          </view>
        </view>
      </view>

      <!-- 评论列表 -->
      <view class="card mt-20" v-if="detail.comments?.length > 0">
        <text class="text-title">评论</text>
        <view class="divider mt-20"></view>
        <view class="comment-list mt-20">
          <view
            v-for="comment in detail.comments"
            :key="comment.id"
            class="comment-item"
          >
            <view class="flex">
              <image
                :src="comment.avatar || '/static/icons/avatar.png'"
                class="comment-avatar"
              ></image>
              <view class="ml-20 flex-1">
                <text class="comment-nickname">{{
                  comment.nickname || "匿名用户"
                }}</text>
                <text class="comment-content mt-10">{{ comment.content }}</text>
                <view class="flex-between mt-10">
                  <text class="comment-time">{{ comment.time }}</text>
                  <view class="comment-like" @click="likeComment(comment.id)">
                    <text>{{ comment.likeCount || 0 }}</text>
                  </view>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>

      <!-- 底部操作按钮 -->
      <view class="p-30">
        <view class="btn" @click="contactOwner">联系发布者</view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import { useLostFoundStore } from "@/store/lostFound";

const lostFoundStore = useLostFoundStore();

// 页面参数
const pageId = ref("");

// 页面加载时获取参数
onLoad((options) => {
  const { id } = options;
  if (id) {
    pageId.value = id;
    fetchDetail(id);
  }
});

// 计算属性获取详情数据
const detail = computed(() => {
  // 从 lostFound store 中获取数据
  const data = lostFoundStore.lostFoundDetail;
  if (!data) {
    return {
      id: "",
      title: "加载中...",
      time: "",
      place: "",
      type: 0,
      typeText: "",
      desc: "",
      status: 0,
      statusText: "",
      images: [],
      avatar: "",
      contactName: "",
      contact: "",
      comments: [],
    };
  }
  return {
    id: data.id || "",
    title: data.title || "加载中...",
    time: data.time || "",
    place: data.location || "",
    type: data.type || 0,
    typeText: data.type === 0 ? "捡到" : "丢失",
    desc: data.desc || "",
    status: data.status || 0,
    statusText: data.status === 0 ? "待认领" : "已认领",
    images: data.images || [],
    avatar: data.avatar || "",
    contactName: data.nickname || "",
    contact: data.contact || "",
    comments: data.comments || [],
  };
});

// 获取失物招领详情
const fetchDetail = async (id) => {
  try {
    await lostFoundStore.fetchLostFoundDetail(id);
  } catch (error) {
    console.error("获取失物招领详情失败:", error);
    uni.showToast({
      title: "获取失物招领详情失败",
      icon: "none",
    });
  }
};

// 预览图片
const previewImage = (index) => {
  uni.previewImage({
    current: detail.value.images[index],
    urls: detail.value.images,
  });
};

// 联系发布者
const contactOwner = () => {
  uni.showModal({
    title: "联系发布者",
    content: `联系人：${detail.value.contactName || "匿名用户"}\n联系方式：${detail.value.contact || "请通过平台联系"}`,
    showCancel: false,
  });
};

// 点赞评论
const likeComment = (commentId) => {
  // 这里可以实现评论点赞功能
  uni.showToast({
    title: "点赞成功",
    icon: "success",
  });
};
</script>

<style lang="scss" scoped>
@import "@/styles/common.scss";

.page-container {
  padding: 20rpx;
  padding-bottom: 120rpx;
}

.card {
  background: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin: 20rpx;
}

.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40rpx 0;
  color: #999;
}

.image-list {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
}

.item-image {
  width: 200rpx;
  height: 200rpx;
  border-radius: 12rpx;
}

.user-avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
}

.comment-avatar {
  width: 60rpx;
  height: 60rpx;
  border-radius: 50%;
}

.comment-item {
  margin-bottom: 20rpx;
  padding-bottom: 20rpx;
  border-bottom: 1rpx solid #f0f0f0;
}

.comment-item:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.comment-nickname {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
}

.comment-content {
  font-size: 26rpx;
  color: #666;
  line-height: 1.5;
}

.comment-time {
  font-size: 24rpx;
  color: #999;
}

.comment-like {
  font-size: 24rpx;
  color: #999;
}

.tag {
  padding: 8rpx 20rpx;
  background: #e8f4f8;
  color: #2a9d8f;
  border-radius: 8rpx;
  font-size: 24rpx;
}
</style>
