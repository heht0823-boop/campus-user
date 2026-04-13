<template>
  <view class="page-container">
    <!-- 顶部标签栏（二级切换 规范使用） -->
    <view class="top-tabs">
      <view
        v-for="(item, index) in tabs"
        :key="index"
        class="top-tab"
        :class="{ active: activeTab === index }"
        @click="switchTab(index)"
      >
        {{ item }}
      </view>
    </view>

    <!-- 我捡到的 -->
    <view v-if="activeTab === 0">
      <!-- 加载状态 -->
      <view v-if="lostFoundStore.isLoading" class="loading-container">
        <text>加载中...</text>
      </view>
      <!-- 列表有数据 -->
      <view
        class="card item-card"
        v-for="item in lostFoundStore.lostFoundList"
        :key="item.id"
        @click="goToDetail(item.id)"
      >
        <view class="flex-between">
          <view class="flex-1">
            <text class="text-title">{{ item.title }}</text>
            <view class="text-desc mt-20">{{
              item.time || item.create_time
            }}</view>
            <view class="text-desc mt-20">地点：{{ item.place }}</view>
          </view>
          <view>
            <text class="tag" :class="{ 'tag-completed': item.status === 1 }">{{
              item.status === 0 ? "待认领" : "已认领"
            }}</text>
          </view>
        </view>
        <view class="divider"></view>
        <view class="text-content mt-20">
          描述：{{ item.desc_content || item.desc }}
        </view>
        <!-- 图片展示 -->
        <view
          class="image-list mt-20"
          v-if="item.images && item.images.length > 0"
        >
          <image
            :src="item.images[0]"
            class="item-image"
            mode="aspectFill"
          ></image>
        </view>
        <!-- 统计信息 -->
        <view class="item-stat mt-20">
          <view class="view-comment-box">
            <image
              class="icon-stat"
              src="/static/icons/eye.png"
              mode="aspectFit"
            />
            <text class="text-tip">{{ item.view_count || 0 }}</text>
          </view>
          <view class="view-comment-box">
            <image
              class="icon-stat"
              src="/static/icons/comment.png"
              mode="aspectFit"
            />
            <text class="text-tip">{{ item.comment_count || 0 }}</text>
          </view>
          <view class="view-comment-box">
            <image
              class="icon-stat"
              src="/static/icons/like.png"
              mode="aspectFit"
            />
            <text class="text-tip">{{ item.like_count || 0 }}</text>
          </view>
        </view>
      </view>

      <!-- 空数据组件 -->
      <empty
        v-if="
          !lostFoundStore.isLoading && lostFoundStore.lostFoundList.length === 0
        "
        content="暂无捡到的物品"
      />
    </view>

    <!-- 我丢失的 -->
    <view v-if="activeTab === 1">
      <!-- 加载状态 -->
      <view v-if="lostFoundStore.isLoading" class="loading-container">
        <text>加载中...</text>
      </view>
      <view
        class="card item-card"
        v-for="item in lostFoundStore.lostFoundList"
        :key="item.id"
        @click="goToDetail(item.id)"
      >
        <view class="flex-between">
          <view class="flex-1">
            <text class="text-title">{{ item.title }}</text>
            <view class="text-desc mt-20">{{
              item.time || item.create_time
            }}</view>
            <view class="text-desc mt-20">地点：{{ item.place }}</view>
          </view>
          <view>
            <text class="tag" :class="{ 'tag-completed': item.status === 1 }">{{
              item.status === 0 ? "待认领" : "已认领"
            }}</text>
          </view>
        </view>
        <view class="divider"></view>
        <view class="text-content mt-20">
          描述：{{ item.desc_content || item.desc }}
        </view>
        <!-- 图片展示 -->
        <view
          class="image-list mt-20"
          v-if="item.images && item.images.length > 0"
        >
          <image
            :src="item.images[0]"
            class="item-image"
            mode="aspectFill"
          ></image>
        </view>
        <!-- 统计信息 -->
        <view class="item-stat mt-20">
          <view class="view-comment-box">
            <image
              class="icon-stat"
              src="/static/icons/eye.png"
              mode="aspectFit"
            />
            <text class="text-tip">{{ item.view_count || 0 }}</text>
          </view>
          <view class="view-comment-box">
            <image
              class="icon-stat"
              src="/static/icons/comment.png"
              mode="aspectFit"
            />
            <text class="text-tip">{{ item.comment_count || 0 }}</text>
          </view>
          <view class="view-comment-box">
            <image
              class="icon-stat"
              src="/static/icons/like.png"
              mode="aspectFit"
            />
            <text class="text-tip">{{ item.like_count || 0 }}</text>
          </view>
        </view>
      </view>

      <empty
        v-if="
          !lostFoundStore.isLoading && lostFoundStore.lostFoundList.length === 0
        "
        content="暂无丢失的物品"
      />
    </view>

    <!-- 发布按钮（全局 btn 样式） -->
    <view class="p-30" @click="goToCreateLost">
      <view class="btn flex-center">
        <image src="/static/icons/add.png" class="icon-add mr-20"></image>
        发布失物招领
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import empty from "@/components/empty.vue"; // 你的空组件
import { useLostFoundStore } from "@/store/lostFound";
import { requireLogin } from "@/utils/auth";

const lostFoundStore = useLostFoundStore();

// 顶部标签
const tabs = ref(["我捡到的", "我丢失的"]);
const activeTab = ref(0);

// 切换标签
const switchTab = (index) => {
  activeTab.value = index;
  // 切换标签时获取对应数据
  fetchData();
};

// 获取数据
const fetchData = async () => {
  if (!requireLogin()) return;
  try {
    const type = activeTab.value === 0 ? 0 : 1; // 0: 捡到, 1: 丢失
    await lostFoundStore.fetchLostFoundList({
      type: type,
      page: 1,
      size: 10,
    });
  } catch (error) {
    console.error("获取失物招领列表失败:", error);
    uni.showToast({
      title: "获取数据失败",
      icon: "none",
    });
  }
};

// 页面加载时获取数据
onMounted(() => {
  fetchData();
});

// 跳转到发布页面
const goToCreateLost = () => {
  if (!requireLogin()) return;
  uni.navigateTo({
    url: "/pages/lost/publish",
  });
};

// 跳转到详情页面
const goToDetail = (id) => {
  if (!requireLogin()) return;
  uni.navigateTo({
    url: `/pages/lost/detail?id=${id}`,
  });
};
</script>

<style lang="scss" scoped>
@import "@/styles/common.scss";
@import "@/styles/variables.scss";

.mr-20 {
  margin-right: $spacing-16;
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
  gap: 10rpx;
}

.item-image {
  width: 100rpx;
  height: 100rpx;
  border-radius: 8rpx;
}

/* 卡片样式 */
.item-card {
  margin: $spacing-16 $spacing-16;
  border-radius: $border-radius-lg;
  overflow: hidden;
  box-shadow: $shadow-sm;
  transition: all 0.3s ease;
  padding: $spacing-24;
  background: $bg-white;
  border: $border-width solid $border-color;
  margin-bottom: $spacing-24;
}

.item-card--hover {
  transform: translateY(-4rpx);
  box-shadow: $shadow-md;
  border-color: $main-color;
}

/* 标签样式 */
.tag {
  padding: 4rpx 12rpx;
  border-radius: 8rpx;
  font-size: 24rpx;
  background-color: #1296db;
  color: white;
}

.tag-completed {
  background-color: #4caf50;
}

/* 统计信息样式 */
.item-stat {
  display: flex;
  align-items: center;
  padding-top: 20rpx;
  border-top: 1rpx solid #f0f0f0;
  margin-top: 10rpx;
}

.view-comment-box {
  display: flex;
  align-items: center;
  margin-right: 30rpx;
}

.icon-stat {
  width: 28rpx;
  height: 28rpx;
  margin-right: 8rpx;
}

.view-comment-box text {
  font-size: 24rpx;
  color: #999;
}
</style>
