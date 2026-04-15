<template>
  <view class="min-h-screen bg-page">
    <!-- 顶部标签栏（二级切换 规范使用） -->
    <view class="flex border-b border-light bg-white sticky top-0 z-10">
      <view
        v-for="(item, index) in tabs"
        :key="index"
        class="flex-1 flex-center py-20 text-base text-regular relative transition"
        :class="{
          'text-primary font-medium': activeTab === index,
          'found-tab': index === 0,
          'lost-tab': index === 1,
        }"
        @click="switchTab(index)"
      >
        {{ item }}
        <view
          v-if="activeTab === index"
          class="absolute bottom-0 left-half transform translate-x-negative-half w-40 h-4 rounded-full"
          :class="index === 0 ? 'bg-primary' : 'bg-success'"
        ></view>
      </view>
    </view>

    <!-- 我捡到的 -->
    <view v-if="activeTab === 0" class="px-24 py-16">
      <!-- 加载状态 -->
      <view
        v-if="lostFoundStore.isLoading"
        class="flex-center h-200 text-secondary pulse"
      >
        <text>加载中...</text>
      </view>
      <!-- 列表有数据 -->
      <view
        v-for="item in lostFoundStore.lostFoundList"
        :key="item.id"
        class="mb-20"
      >
        <card
          :item="{ data: item, source_type: 'lost_found' }"
          @click="goToDetail(item.id)"
          class="rounded-xl shadow-sm"
        />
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
    <view v-if="activeTab === 1" class="px-24 py-16">
      <!-- 加载状态 -->
      <view
        v-if="lostFoundStore.isLoading"
        class="flex-center h-200 text-secondary pulse"
      >
        <text>加载中...</text>
      </view>
      <view
        v-for="item in lostFoundStore.lostFoundList"
        :key="item.id"
        class="mb-20"
      >
        <card
          :item="{ data: item, source_type: 'lost_found' }"
          @click="goToDetail(item.id)"
          class="rounded-xl shadow-sm"
        />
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
      <view
        class="bg-primary rounded-xl flex-center py-24 text-white font-medium"
      >
        <image src="/static/icons/add.png" class="icon-size mr-20"></image>
        发布失物招领
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import empty from "@/components/empty.vue"; // 你的空组件
import card from "@/components/card.vue";
import { useLostFoundStore } from "@/store/lostFound";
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
const goToDetail = (e) => {
  if (!requireLogin()) return;
  const id = e.currentTarget.dataset.id;
  uni.navigateTo({
    url: `/pages/lost/detail?id=${id}`,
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

.w-120 {
  width: 120rpx;
}

.h-120 {
  height: 120rpx;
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

/* Tab 栏样式区分 */
.found-tab {
  color: $text-primary;

  &.text-primary {
    color: $primary;
  }
}

.lost-tab {
  color: $text-secondary;

  &.text-primary {
    color: $success-color;
  }
}
</style>
