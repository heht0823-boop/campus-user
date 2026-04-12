<template>
  <view class="page-container">
    <!-- 加载状态 -->
    <view v-if="secondhandStore.isLoading" class="loading-container">
      <text>加载中...</text>
    </view>

    <view v-else>
      <!-- 商品图片 -->
      <view class="card p-0">
        <image
          class="detail-banner"
          :src="info.cover"
          mode="aspectFill"
        ></image>
      </view>

      <!-- 商品信息 -->
      <view class="card">
        <text class="text-main" style="font-size: 44rpx; font-weight: bold"
          >¥{{ info.price }}</text
        >
        <text class="text-title mt-20">{{ info.name }}</text>
        <view class="text-desc mt-20"
          >{{ info.time }} · {{ info.statusText }}</view
        >
      </view>

      <!-- 商品描述 -->
      <view class="card">
        <text class="text-title">商品描述</text>
        <view class="divider mt-20"></view>
        <text class="text-content mt-20">{{ info.desc_content }}</text>
      </view>

      <!-- 卖家信息 -->
      <view class="card">
        <text class="text-title">卖家信息</text>
        <view class="divider mt-20"></view>
        <view class="flex mt-20">
          <image
            :src="info.User?.avatar || '/static/avatar/default.png'"
            class="user-avatar"
          ></image>
          <view class="ml-30 flex-1">
            <text class="text-content">{{
              info.User?.nickname || "匿名用户"
            }}</text>
            <view class="text-desc mt-10">实名认证用户</view>
          </view>
        </view>
      </view>

      <!-- 统计信息 -->
      <view class="card mt-20">
        <view class="flex justify-around">
          <view class="stat-item">
            <image src="/static/icons/eye.png" class="stat-icon"></image>
            <text class="stat-text">{{ info.view_count || 0 }}</text>
          </view>
          <view class="stat-item" @click="handleLike">
            <image
              :src="
                info.isLiked
                  ? '/static/icons/like.png'
                  : '/static/icons/like.png'
              "
              :class="{ liked: info.isLiked }"
              class="stat-icon"
            ></image>
            <text class="stat-text">{{ info.like_count || 0 }}</text>
          </view>
          <view class="stat-item" @click="handleCollect">
            <image
              :src="
                info.isCollected
                  ? '/static/icons/collect.png'
                  : '/static/icons/collect.png'
              "
              :class="{ collected: info.isCollected }"
              class="stat-icon"
            ></image>
            <text class="stat-text">{{ info.collect_count || 0 }}</text>
          </view>
          <view class="stat-item">
            <image src="/static/icons/comment.png" class="stat-icon"></image>
            <text class="stat-text">{{ info.comment_count || 0 }}</text>
          </view>
        </view>
      </view>

      <!-- 底部按钮 -->
      <view class="p-30">
        <view class="btn" v-if="info.status === 'on_sale'" @click="contact">
          立即联系
        </view>
        <view class="btn" v-else style="background: #999"> 已售出 </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import { useSecondhandStore } from "@/store/secondhand";

const secondhandStore = useSecondhandStore();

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

// 计算属性获取商品详情数据
const info = computed(() => {
  // 从 secondhand store 中获取数据
  const data = secondhandStore.secondhandDetail;
  if (!data) {
    return {
      id: "",
      name: "加载中...",
      cover: "/static/goods/default.png",
      price: 0,
      status: "on_sale",
      statusText: "可出售",
      time: "",
      desc_content: "加载中...",
      User: {},
      contact_info: "",
      images: [],
      view_count: 0,
      like_count: 0,
      collect_count: 0,
      comment_count: 0,
      isLiked: false,
      isCollected: false,
    };
  }
  return {
    id: data.id || "",
    name: data.name || "加载中...",
    cover: data.cover || "/static/goods/default.png",
    price: data.price || 0,
    status: data.status || "on_sale",
    statusText: data.status === "on_sale" ? "可出售" : "已售出",
    time: data.time || data.create_time || "",
    desc_content: data.desc_content || data.desc || "",
    User: data.User || data.user_info || {},
    contact_info: data.contact_info || "",
    images: data.images || [],
    view_count: data.view_count || 0,
    like_count: data.like_count || 0,
    collect_count: data.collect_count || 0,
    comment_count: data.comment_count || 0,
    isLiked: data.isLiked || false,
    isCollected: data.isCollected || false,
  };
});

// 获取二手商品详情
const fetchDetail = async (id) => {
  try {
    await secondhandStore.fetchSecondhandDetail(id);
  } catch (error) {
    console.error("获取二手商品详情失败:", error);
    uni.showToast({
      title: "获取商品详情失败",
      icon: "none",
    });
  }
};

// 点赞/取消点赞
const handleLike = async () => {
  try {
    await secondhandStore.toggleLike(info.value.id);
    // 刷新详情
    await fetchDetail(info.value.id);
  } catch (error) {
    console.error("点赞操作失败:", error);
    uni.showToast({
      title: "点赞操作失败",
      icon: "none",
    });
  }
};

// 收藏/取消收藏
const handleCollect = async () => {
  try {
    await secondhandStore.collect(info.value.id);
    // 刷新详情
    await fetchDetail(info.value.id);
  } catch (error) {
    console.error("收藏操作失败:", error);
    uni.showToast({
      title: "收藏操作失败",
      icon: "none",
    });
  }
};

const contact = () => {
  uni.showModal({
    title: "联系卖家",
    content: info.value.contact_info || "卖家联系方式：请通过平台联系",
    showCancel: false,
  });
};
</script>

<style lang="scss" scoped>
@import "@/styles/common.scss";
@import "@/styles/variables.scss";

.detail-banner {
  width: 100%;
  height: 400rpx;
}

.ml-30 {
  margin-left: $spacing-30;
}
.mt-10 {
  margin-top: 10rpx;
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
</style>
