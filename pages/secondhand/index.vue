<template>
  <view class="min-h-screen bg-page">
    <!-- 顶部标签栏 -->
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
      v-if="secondhandStore.isLoading"
      class="flex-center h-200 text-secondary pulse"
    >
      <text>加载中...</text>
    </view>

    <!-- 全部商品 -->
    <view v-else-if="activeTab === 0" class="py-16">
      <card
        v-for="item in secondhandStore.secondhandList"
        :key="item.id"
        :item="{ data: item, source_type: 'secondhand' }"
        @click="goDetail(item.id)"
      />

      <empty
        v-if="secondhandStore.secondhandList.length === 0"
        content="暂无二手商品"
      />
    </view>

    <!-- 我的发布 -->
    <view v-else-if="activeTab === 1" class="py-16">
      <card
        v-for="item in secondhandStore.secondhandList"
        :key="item.id"
        :item="{ data: item, source_type: 'secondhand', isMine: true }"
        @click="goDetail(item.id)"
        @edit="handleEdit"
        @offShelf="handleOffShelf"
      />

      <empty
        v-if="secondhandStore.secondhandList.length === 0"
        content="暂无发布商品"
      />
    </view>

    <!-- 发布按钮 -->
    <view class="p-30">
      <view
        class="bg-primary rounded-xl flex-center py-24 text-white font-medium"
        @click="goPublish"
      >
        <image src="/static/icons/add.png" class="icon-size mr-20"></image>
        发布二手商品
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import empty from "@/components/empty.vue";
import card from "@/components/card.vue";
import { useSecondhandStore } from "@/store/secondhand";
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

// 计算是否为0数据
const isZeroData = (value) => {
  return !value || value === 0;
};

const secondhandStore = useSecondhandStore();
const tabs = ref(["全部商品", "我的发布"]);
const activeTab = ref(0);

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
      await secondhandStore.fetchSecondhandList({ page: 1, size: 10 });
    } else {
      await secondhandStore.getMyPublish({ page: 1, size: 10 });
    }
  } catch (error) {
    console.error("获取二手交易数据失败:", error);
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

// 跳转详情
const goDetail = (id) => {
  if (!requireLogin()) return;
  uni.navigateTo({
    url: `/pages/secondhand/detail?id=${id}`,
  });
};

// 跳转发布
const goPublish = () => {
  if (!requireLogin()) return;
  uni.navigateTo({
    url: "/pages/secondhand/publish",
  });
};

// 处理编辑
const handleEdit = ({ id }) => {
  if (!requireLogin()) return;
  uni.navigateTo({
    url: `/pages/secondhand/publish?id=${id}&mode=edit`,
  });
};

// 处理下架
const handleOffShelf = async ({ id }) => {
  if (!requireLogin()) return;

  uni.showModal({
    title: "提示",
    content: "确定要下架该商品吗？",
    success: async (res) => {
      if (res.confirm) {
        try {
          await secondhandStore.offShelf(id);
          uni.showToast({ title: "下架成功", icon: "success" });
          await fetchData();
        } catch (error) {
          console.error("下架失败:", error);
          uni.showToast({ title: "下架失败", icon: "none" });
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

.w-40 {
  width: 40rpx;
}

.h-4 {
  height: 4rpx;
}

.h-200 {
  height: $spacing-160;
}

.w-120 {
  width: 120rpx;
}

.h-120 {
  height: 120rpx;
}

.w-20 {
  width: 20rpx;
}

.h-20 {
  height: 20rpx;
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
