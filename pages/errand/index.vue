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
    <view v-else-if="activeTab === 0" class="py-16">
      <card
        v-for="item in errandStore.errandList"
        :key="item.id"
        :item="{ data: item, source_type: 'errand' }"
        @click="goToErrandDetail(item.id)"
      />

      <!-- 空数据组件 -->
      <empty
        v-if="errandStore.errandList.length === 0"
        content="暂无跑腿订单"
      />
    </view>

    <!-- 我的发布 -->
    <view v-else-if="activeTab === 1" class="py-16">
      <card
        v-for="item in errandStore.errandList"
        :key="item.id"
        :item="{ data: item, source_type: 'errand', isMine: true }"
        @click="goToErrandDetail(item.id)"
        @edit="handleEdit"
        @offShelf="handleOffShelf"
      />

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
import card from "@/components/card.vue";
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

// 处理编辑
const handleEdit = (data) => {
  uni.navigateTo({
    url: `/pages/errand/publish?id=${data.id}&mode=edit`,
  });
};

// 处理下架
const handleOffShelf = async (data) => {
  uni.showModal({
    title: "提示",
    content: "确定下架该跑腿订单吗？",
    success: async (res) => {
      if (res.confirm) {
        uni.showLoading({ title: "处理中..." });
        try {
          await errandStore.cancel(data.id, "用户主动下架");
          uni.showToast({ title: "下架成功", icon: "success" });
          // 刷新列表
          await fetchData();
        } catch (error) {
          console.error("下架失败:", error);
          uni.showToast({ title: "下架失败", icon: "none" });
        } finally {
          uni.hideLoading();
        }
      }
    },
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
