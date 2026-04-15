<template>
  <view class="min-h-screen bg-page">
    <!-- 顶部标签栏（二级切换 强制规范） -->
    <view class="flex border-b border-light bg-white sticky top-0 z-10">
      <view
        v-for="(item, index) in tabs"
        :key="index"
        class="flex-1 flex-center py-20 text-base text-regular relative transition"
        :class="activeTab === index ? 'text-primary font-medium' : ''"
        @click="switchTab(index)"
      >
        {{ item }}
        <view
          v-if="activeTab === index"
          class="absolute bottom-0 left-half transform translate-x-negative-half w-40 h-4 bg-primary rounded-full"
        ></view>
      </view>
    </view>

    <!-- 加载状态 -->
    <view
      v-if="errandStore.isLoading"
      class="flex-center h-200 text-secondary pulse"
    >
      <text>加载中...</text>
    </view>

    <!-- 全部订单 -->
    <view v-else-if="activeTab === 0" class="px-24 py-16">
      <view
        class="bg-white rounded-lg shadow-sm p-24 mb-16 border border-light"
        v-for="item in errandStore.errandList"
        :key="item.id"
        @click="goToErrandDetail(item.id)"
      >
        <!-- 顶栏：分类标签 + 时间 -->
        <view class="flex-between mb-16">
          <view class="flex">
            <text
              class="px-16 py-8 bg-primary/10 text-primary text-sm rounded-full mr-16"
              >校园跑腿</text
            >
            <text class="text-sm text-secondary">{{
              formatTime(item.time || item.create_time)
            }}</text>
          </view>
          <text
            class="px-16 py-8 rounded-full text-sm font-medium text-white"
            :class="{
              'bg-warning': item.status === 'pending',
              'bg-primary': item.status === 'accepted',
              'bg-success':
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
        <text class="text-base font-medium text-main mb-16">{{
          item.title
        }}</text>
        <view class="text-sm text-secondary mb-16"
          >地址：{{ item.address }}</view
        >

        <!-- 酬金和箭头 -->
        <view class="flex-between mt-8">
          <text class="text-primary font-bold">酬金：¥{{ item.price }}</text>
          <image
            class="w-28 h-28"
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
    <view v-else-if="activeTab === 1" class="px-24 py-16">
      <view
        class="bg-white rounded-lg shadow-sm p-24 mb-16 border border-light"
        v-for="item in errandStore.errandList"
        :key="item.id"
        @click="goToErrandDetail(item.id)"
      >
        <!-- 顶栏：分类标签 + 时间 -->
        <view class="flex-between mb-16">
          <view class="flex">
            <text
              class="px-16 py-8 bg-primary/10 text-primary text-sm rounded-full mr-16"
              >校园跑腿</text
            >
            <text class="text-sm text-secondary">{{
              formatTime(item.time || item.create_time)
            }}</text>
          </view>
          <text
            class="px-16 py-8 rounded-full text-sm font-medium text-white"
            :class="{
              'bg-warning': item.status === 'pending',
              'bg-primary': item.status === 'accepted',
              'bg-success':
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
        <text class="text-base font-medium text-main mb-16">{{
          item.title
        }}</text>
        <view class="text-sm text-secondary mb-16"
          >地址：{{ item.address }}</view
        >

        <!-- 酬金和箭头 -->
        <view class="flex-between mt-8">
          <text class="text-primary font-bold">酬金：¥{{ item.price }}</text>
          <image
            class="w-28 h-28"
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
      <view
        class="bg-primary rounded-xl flex-center py-24 text-white font-medium"
        @click="goToPublish"
      >
        <image src="/static/icons/add.png" class="icon-size mr-20"></image>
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

<style lang="scss">
/* 全局样式 */
</style>

<style scoped lang="scss">
@import "@/styles/variables.scss";

/* 页面个性化样式 */
.min-h-screen {
  min-height: 100vh;
}

.h-200 {
  height: $spacing-160;
}

.w-28 {
  width: 28rpx;
}

.h-28 {
  height: 28rpx;
}

.p-30 {
  padding: $spacing-32;
}

/* 动画 */
.pulse {
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0% {
    opacity: 0.6;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0.6;
  }
}

/* 自定义类 */
.left-half {
  left: 50%;
}

.translate-x-negative-half {
  transform: translateX(-50%);
}
</style>
