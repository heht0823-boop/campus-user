<template>
  <view class="page-container">
    <!-- 商品图片 -->
    <view class="card p-0">
      <image class="detail-banner" :src="info.cover" mode="aspectFill"></image>
    </view>

    <!-- 商品信息 -->
    <view class="card">
      <text class="text-main" style="font-size: 44rpx; font-weight: bold"
        >¥{{ info.price }}</text
      >
      <text class="text-title mt-20">{{ info.name }}</text>
      <view class="text-desc mt-20">{{ info.time }} · {{ info.status }}</view>
    </view>

    <!-- 商品描述 -->
    <view class="card">
      <text class="text-title">商品描述</text>
      <view class="divider mt-20"></view>
      <text class="text-content mt-20">{{ info.desc }}</text>
    </view>

    <!-- 卖家信息 -->
    <view class="card">
      <text class="text-title">卖家信息</text>
      <view class="divider mt-20"></view>
      <view class="flex mt-20">
        <image src="/static/avatar/default.png" class="user-avatar"></image>
        <view class="ml-30 flex-1">
          <text class="text-content">{{ info.nickname }}</text>
          <view class="text-desc mt-10">实名认证用户</view>
        </view>
      </view>
    </view>

    <!-- 底部按钮 -->
    <view class="p-30">
      <view class="btn" v-if="info.status === '可出售'" @click="contact">
        立即联系
      </view>
      <view class="btn" v-else style="background: #999"> 已售出 </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import { useSecondhandStore } from "@/store/secondhand";
import { useHomeStore } from "@/store/home";

const secondhandStore = useSecondhandStore();
const homeStore = useHomeStore();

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
      status: "可出售",
      time: "",
      desc: "加载中...",
      nickname: "匿名用户",
      contactInfo: "",
      images: [],
    };
  }
  return {
    id: data.id || "",
    name: data.name || "加载中...",
    cover: data.cover || "/static/goods/default.png",
    price: data.price || 0,
    status: data.status || "可出售",
    time: data.time || "",
    desc: data.desc || "",
    nickname: data.nickname || "匿名用户",
    contactInfo: data.contactInfo || "",
    images: data.images || [],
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

const contact = () => {
  uni.showModal({
    title: "联系卖家",
    content: info.value.contactInfo || "卖家联系方式：请通过平台联系",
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
</style>
