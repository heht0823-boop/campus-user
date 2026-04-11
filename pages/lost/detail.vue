<template>
  <view class="page-container">
    <!-- 物品信息 -->
    <view class="card">
      <view class="flex-between">
        <text class="text-title" style="font-size: 36rpx; font-weight: bold">{{
          detail.title
        }}</text>
        <text class="tag">{{ detail.status }}</text>
      </view>
      <view class="divider mt-20"></view>
      <view class="mt-20">
        <view class="flex-between mb-20">
          <text class="text-desc">丢失时间</text>
          <text class="text-content">{{ detail.time }}</text>
        </view>
        <view class="flex-between mb-20">
          <text class="text-desc">丢失地点</text>
          <text class="text-content">{{ detail.place }}</text>
        </view>
        <view class="flex-between">
          <text class="text-desc">物品类型</text>
          <text class="text-content">{{ detail.type || "其他" }}</text>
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
        <image src="/static/avatar/default.png" class="user-avatar"></image>
        <view class="ml-30 flex-1">
          <text class="text-content">{{
            detail.contactName || "匿名用户"
          }}</text>
          <view class="text-desc mt-10">{{
            detail.contactPhone
              ? "电话：" + detail.contactPhone
              : "联系方式：请通过平台联系"
          }}</view>
        </view>
      </view>
    </view>

    <!-- 底部操作按钮 -->
    <view class="p-30">
      <view class="btn" @click="contactOwner">联系发布者</view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import { useLostFoundStore } from "@/store/lostFound";
import { useHomeStore } from "@/store/home";

const lostFoundStore = useLostFoundStore();
const homeStore = useHomeStore();

// 页面加载时获取参数
onLoad((options) => {
  const { id } = options;
  if (id) {
    fetchDetail(id);
  }
});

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
      type: "",
      desc: "",
      status: "",
      images: [],
      contactName: "",
      contactPhone: "",
      comments: [],
    };
  }
  return {
    id: data.id || "",
    title: data.title || "加载中...",
    time: data.time || "",
    place: data.location || "",
    type: data.type || "",
    desc: data.desc || "",
    status: data.status || "",
    images: data.images || [],
    contactName: data.nickname || "",
    contactPhone: data.contact || "",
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
    content: `联系人：${detail.value.contactName || "匿名用户"}\n联系方式：${detail.value.contactPhone || "请通过平台联系"}`,
    showCancel: false,
  });
};
</script>

<style scoped>
.page-container {
  padding: 20rpx;
  padding-bottom: 120rpx;
}

.card {
  background: #fff;
  border-radius: 12rpx;
  padding: 30rpx;
}

.mt-20 {
  margin-top: 20rpx;
}

.mt-10 {
  margin-top: 10rpx;
}

.mb-20 {
  margin-bottom: 20rpx;
}

.ml-30 {
  margin-left: 30rpx;
}

.p-30 {
  padding: 30rpx;
}

.flex {
  display: flex;
}

.flex-between {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.flex-1 {
  flex: 1;
}

.text-title {
  font-size: 32rpx;
  color: #333;
  font-weight: bold;
}

.text-content {
  font-size: 28rpx;
  color: #333;
}

.text-desc {
  font-size: 28rpx;
  color: #666;
}

.text-tip {
  font-size: 24rpx;
  color: #999;
}

.divider {
  height: 1rpx;
  background: #f0f0f0;
  margin: 20rpx 0;
}

.tag {
  padding: 8rpx 20rpx;
  background: #e8f4f8;
  color: #2a9d8f;
  border-radius: 8rpx;
  font-size: 24rpx;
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

.btn {
  background: #2a9d8f;
  color: #fff;
  text-align: center;
  padding: 24rpx 0;
  border-radius: 12rpx;
  font-size: 32rpx;
}
</style>
