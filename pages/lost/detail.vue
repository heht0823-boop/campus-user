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
          <view class="flex-between mb-20">
            <text class="text-desc">类型</text>
            <text class="text-content">{{ detail.typeText }}</text>
          </view>
          <view class="flex-between" v-if="detail.reward_price">
            <text class="text-desc">酬金</text>
            <text class="text-main">¥{{ detail.reward_price }}</text>
          </view>
        </view>
      </view>

      <!-- 物品描述 -->
      <view class="card mt-20">
        <text class="text-title">物品描述</text>
        <view class="divider mt-20"></view>
        <text class="text-content mt-20" style="line-height: 1.8">{{
          detail.desc_content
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
            :src="detail.User?.avatar || '/static/icons/avatar.png'"
            class="user-avatar"
          ></image>
          <view class="ml-20 flex-1">
            <text class="text-content">{{
              detail.User?.nickname || "匿名用户"
            }}</text>
            <view class="text-desc mt-10">{{
              detail.contact
                ? "联系方式：" + detail.contact
                : "联系方式：请通过平台联系"
            }}</view>
            <view class="text-desc mt-10" v-if="detail.contact_type">
              联系类型：{{
                detail.contact_type === "phone"
                  ? "电话"
                  : detail.contact_type === "wechat"
                    ? "微信"
                    : "QQ"
              }}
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
      desc_content: "",
      status: 0,
      statusText: "",
      images: [],
      User: {},
      contact: "",
      contact_type: "",
      reward_price: 0,
    };
  }
  return {
    id: data.id || "",
    title: data.title || "加载中...",
    time: data.time || data.create_time || "",
    place: data.place || "",
    type: data.type || 0,
    typeText: data.type === 0 ? "捡到" : "丢失",
    desc_content: data.desc_content || data.desc || "",
    status: data.status || 0,
    statusText: data.status === 0 ? "待认领" : "已认领",
    images: data.images || [],
    User: data.User || data.user_info || {},
    contact: data.contact || "",
    contact_type: data.contact_type || "",
    reward_price: data.reward_price || 0,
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
    content: `联系人：${detail.value.User?.nickname || "匿名用户"}\n联系方式：${detail.value.contact || "请通过平台联系"}`,
    showCancel: false,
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
  display: flex;
  align-items: center;
  font-size: 24rpx;
  color: #999;
}

.like-icon {
  width: 24rpx;
  height: 24rpx;
  margin-right: 8rpx;
}

.like-text {
  font-size: 24rpx;
  color: #999;
}

.comment-reply {
  font-size: 24rpx;
  color: #999;
}

.reply-text {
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

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20rpx 0;
}

.stat-icon {
  width: 40rpx;
  height: 40rpx;
  margin-bottom: 10rpx;
}

.stat-text {
  font-size: 24rpx;
  color: #666;
}

.stat-icon.liked {
  filter: invert(50%) sepia(100%) saturate(500%) hue-rotate(180deg)
    brightness(90%) contrast(100%);
}

.stat-icon.collected {
  filter: invert(50%) sepia(100%) saturate(500%) hue-rotate(180deg)
    brightness(90%) contrast(100%);
}

.comment-input-container {
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 20rpx;
  padding: 10rpx 20rpx;
  margin: 20rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.comment-input {
  flex: 1;
  padding: 15rpx;
  font-size: 26rpx;
  border: none;
  outline: none;
}

.comment-btn {
  padding: 15rpx 30rpx;
  background: #1296db;
  color: #fff;
  border: none;
  border-radius: 20rpx;
  font-size: 26rpx;
  margin-left: 10rpx;
}

.btn {
  background: #1296db;
  color: #fff;
  text-align: center;
  padding: 24rpx;
  border-radius: 50rpx;
  font-size: 32rpx;
  font-weight: bold;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 88rpx;
}

.flex {
  display: flex;
}

.flex-1 {
  flex: 1;
}

.flex-between {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.justify-around {
  justify-content: space-around;
}

.align-center {
  align-items: center;
}

.mt-10 {
  margin-top: 10rpx;
}

.mt-20 {
  margin-top: 20rpx;
}

.mb-20 {
  margin-bottom: 20rpx;
}

.ml-20 {
  margin-left: 20rpx;
}

.ml-30 {
  margin-left: 30rpx;
}

.p-30 {
  padding: 30rpx;
}

.divider {
  height: 1rpx;
  background: #f0f0f0;
}

.text-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
}

.text-content {
  font-size: 28rpx;
  color: #666;
}

.text-desc {
  font-size: 26rpx;
  color: #999;
}

.text-main {
  font-size: 28rpx;
  color: #1296db;
}
</style>
