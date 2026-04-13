<template>
  <view class="page-container">
    <!-- 顶部标签栏（二级切换 强制规范） -->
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

    <!-- 加载状态 -->
    <view v-if="errandStore.isLoading" class="loading-container">
      <text>加载中...</text>
    </view>

    <!-- 全部订单 -->
    <view v-else-if="activeTab === 0">
      <view
        class="card item-card"
        v-for="item in errandStore.errandList"
        :key="item.id"
        @click="goToErrandDetail(item.id)"
      >
        <!-- 顶栏：分类标签 + 时间 -->
        <view class="flex-between items-center mb-16">
          <view class="flex items-center">
            <text class="tag tag-errand mr-16">校园跑腿</text>
            <text class="text-desc">{{
              formatTime(item.time || item.create_time)
            }}</text>
          </view>
          <text
            class="tag"
            :class="{
              'tag-pending': item.status === 'pending',
              'tag-accepted': item.status === 'accepted',
              'tag-completed':
                item.status === 'completed' || item.status === 'cancelled',
            }"
            >{{
              item.status === "pending"
                ? "待接单"
                : item.status === "accepted"
                  ? "进行中"
                  : "已完成"
            }}</text
          >
        </view>

        <!-- 标题和地址 -->
        <text class="text-title mb-16">{{ item.title }}</text>
        <view class="text-desc mb-16">地址：{{ item.address }}</view>

        <!-- 酬金和箭头 -->
        <view class="flex-between items-center mt-8">
          <text class="text-main font-weight-bold"
            >酬金：¥{{ item.price }}</text
          >
          <image
            class="icon-arrow"
            src="/static/icons/arrow-right.png"
            mode="aspectFit"
          ></image>
        </view>
      </view>

      <!-- 空数据组件 -->
      <empty
        v-if="errandStore.errandList.length === 0"
        content="暂无跑腿订单"
      />
    </view>

    <!-- 我的发布 -->
    <view v-else-if="activeTab === 1">
      <view
        class="card item-card"
        v-for="item in errandStore.errandList"
        :key="item.id"
        @click="goToErrandDetail(item.id)"
      >
        <!-- 顶栏：分类标签 + 时间 -->
        <view class="flex-between items-center mb-16">
          <view class="flex items-center">
            <text class="tag tag-errand mr-16">校园跑腿</text>
            <text class="text-desc">{{
              formatTime(item.time || item.create_time)
            }}</text>
          </view>
          <text
            class="tag"
            :class="{
              'tag-pending': item.status === 'pending',
              'tag-accepted': item.status === 'accepted',
              'tag-completed':
                item.status === 'completed' || item.status === 'cancelled',
            }"
            >{{
              item.status === "pending"
                ? "待接单"
                : item.status === "accepted"
                  ? "进行中"
                  : "已完成"
            }}</text
          >
        </view>

        <!-- 标题和地址 -->
        <text class="text-title mb-16">{{ item.title }}</text>
        <view class="text-desc mb-16">地址：{{ item.address }}</view>

        <!-- 酬金和箭头 -->
        <view class="flex-between items-center mt-8">
          <text class="text-main font-weight-bold"
            >酬金：¥{{ item.price }}</text
          >
          <image
            class="icon-arrow"
            src="/static/icons/arrow-right.png"
            mode="aspectFit"
          ></image>
        </view>
      </view>

      <empty
        v-if="errandStore.errandList.length === 0"
        content="暂无发布订单"
      />
    </view>

    <!-- 发布按钮（全局 btn 样式） -->
    <view class="p-30">
      <view class="btn flex-center" @click="goToPublish">
        <image src="/static/icons/add.png" class="icon-add mr-20"></image>
        发布跑腿代办
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import empty from "@/components/empty.vue";
import { useErrandStore } from "@/store/errand";
import { requireLogin } from "@/utils/auth";

// 时间格式化函数
const formatTime = (timeStr) => {
  if (!timeStr) return "";

  const date = new Date(timeStr);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const itemDate = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  );

  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");

  if (itemDate.getTime() === today.getTime()) {
    return `今天 ${hours}:${minutes}`;
  } else if (itemDate.getTime() === yesterday.getTime()) {
    return `昨天 ${hours}:${minutes}`;
  } else {
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const day = date.getDate().toString().padStart(2, "0");
    return `${month}-${day} ${hours}:${minutes}`;
  }
};

const errandStore = useErrandStore();
// 顶部标签
const tabs = ref(["全部订单", "我的发布"]);
const activeTab = ref(0);

// 切换标签
const switchTab = (index) => {
  activeTab.value = index;
};

// 监听标签变化，重新获取数据
watch(activeTab, async (newTab) => {
  await fetchData();
});

// 获取数据
const fetchData = async () => {
  if (!requireLogin()) return;
  try {
    if (activeTab.value === 0) {
      await errandStore.fetchErrandList({ page: 1, size: 10 });
    } else {
      await errandStore.getMyPublish({ page: 1, size: 10 });
    }
  } catch (error) {
    console.error("获取跑腿订单数据失败:", error);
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

// 跳转发布页
const goToPublish = () => {
  if (!requireLogin()) return;
  uni.navigateTo({
    url: "/pages/errand/publish",
  });
};

//跳转到详情页
const goToErrandDetail = (id) => {
  uni.navigateTo({
    url: `/pages/errand/detail?id=${id}`,
  });
};
</script>

<style lang="scss" scoped>
@import "@/styles/common.scss";
@import "@/styles/variables.scss";

.mr-20 {
  margin-right: $spacing-16;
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
  color: white;
  font-weight: $font-weight-medium;
}

.tag-errand {
  background-color: $main-color;
}

.tag-pending {
  background-color: $warning-color;
}

.tag-accepted {
  background-color: $main-color;
}

.tag-completed {
  background-color: $success-color;
}

/* 箭头图标样式 */
.icon-arrow {
  width: 28rpx;
  height: 28rpx;
}
</style>
