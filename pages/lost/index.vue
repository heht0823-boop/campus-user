<template>
  <view class="min-h-screen bg-page">
    <!-- 顶部标签栏（二级切换 规范使用） -->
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
          class="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-40 h-4 bg-primary rounded-full"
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
        class="bg-white rounded-lg shadow-sm p-24 mb-16 hover-shadow border border-light"
        v-for="item in lostFoundStore.lostFoundList"
        :key="item.id"
        @click="goToDetail(item.id)"
      >
        <view class="flex">
          <!-- 图片预览 -->
          <view
            v-if="item.images && item.images.length > 0"
            class="w-120 h-120 rounded-md overflow-hidden shadow-sm mr-24"
          >
            <image
              :src="item.images[0]"
              class="w-full h-full"
              mode="aspectFill"
            ></image>
          </view>

          <!-- 内容区域 -->
          <view class="flex-1">
            <!-- 顶栏：分类标签 + 时间 + 互动数据 -->
            <view class="flex-between items-center mb-16">
              <view class="flex items-center">
                <text
                  class="px-16 py-8 bg-primary/10 text-primary text-sm rounded-full mr-16"
                  >失物招领</text
                >
                <text class="text-sm text-secondary">{{
                  formatTime(item.time || item.create_time)
                }}</text>
              </view>
              <view class="flex items-center">
                <view class="flex items-center mr-16">
                  <image
                    class="w-28 h-28 mr-8"
                    :src="'/static/icons/eye.png'"
                    mode="aspectFit"
                  />
                  <text
                    :class="[
                      isZeroData(item.view_count)
                        ? 'text-xs text-secondary'
                        : 'text-sm text-secondary',
                    ]"
                    >{{ item.view_count || 0 }}</text
                  >
                </view>
                <view class="flex items-center mr-16">
                  <image
                    class="w-28 h-28 mr-8"
                    :src="'/static/icons/comment.png'"
                    mode="aspectFit"
                  />
                  <text
                    :class="[
                      isZeroData(item.comment_count)
                        ? 'text-xs text-secondary'
                        : 'text-sm text-secondary',
                    ]"
                    >{{ item.comment_count || 0 }}</text
                  >
                </view>
                <view class="flex items-center">
                  <image
                    class="w-28 h-28 mr-8"
                    :src="'/static/icons/like.png'"
                    mode="aspectFit"
                  />
                  <text
                    :class="[
                      isZeroData(item.like_count)
                        ? 'text-xs text-secondary'
                        : 'text-sm text-secondary',
                    ]"
                    >{{ item.like_count || 0 }}</text
                  >
                </view>
              </view>
            </view>

            <!-- 标题和状态 -->
            <view class="flex-between items-start mb-16">
              <text class="text-base font-medium text-main">{{
                item.title
              }}</text>
              <text
                class="px-16 py-8 rounded-full text-sm font-medium text-white"
                :class="item.status === 1 ? 'bg-success' : 'bg-primary'"
                >{{ item.status === 0 ? "待认领" : "已认领" }}</text
              >
            </view>

            <!-- 地点和描述 -->
            <view class="text-sm text-secondary mb-16"
              >地点：{{ item.place }}</view
            >
            <view class="text-sm text-regular mb-16">
              {{ item.desc_content || item.desc }}
            </view>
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
    <view v-if="activeTab === 1" class="px-24 py-16">
      <!-- 加载状态 -->
      <view
        v-if="lostFoundStore.isLoading"
        class="flex-center h-200 text-secondary pulse"
      >
        <text>加载中...</text>
      </view>
      <view
        class="bg-white rounded-lg shadow-sm p-24 mb-16 hover-shadow border border-light"
        v-for="item in lostFoundStore.lostFoundList"
        :key="item.id"
        @click="goToDetail(item.id)"
      >
        <view class="flex">
          <!-- 图片预览 -->
          <view
            v-if="item.images && item.images.length > 0"
            class="w-120 h-120 rounded-md overflow-hidden shadow-sm mr-24"
          >
            <image
              :src="item.images[0]"
              class="w-full h-full"
              mode="aspectFill"
            ></image>
          </view>

          <!-- 内容区域 -->
          <view class="flex-1">
            <!-- 顶栏：分类标签 + 时间 + 互动数据 -->
            <view class="flex-between items-center mb-16">
              <view class="flex items-center">
                <text
                  class="px-16 py-8 bg-primary/10 text-primary text-sm rounded-full mr-16"
                  >失物招领</text
                >
                <text class="text-sm text-secondary">{{
                  formatTime(item.time || item.create_time)
                }}</text>
              </view>
              <view class="flex items-center">
                <view class="flex items-center mr-16">
                  <image
                    class="w-28 h-28 mr-8"
                    :src="'/static/icons/eye.png'"
                    mode="aspectFit"
                  />
                  <text
                    :class="[
                      isZeroData(item.view_count)
                        ? 'text-xs text-secondary'
                        : 'text-sm text-secondary',
                    ]"
                    >{{ item.view_count || 0 }}</text
                  >
                </view>
                <view class="flex items-center mr-16">
                  <image
                    class="w-28 h-28 mr-8"
                    :src="'/static/icons/comment.png'"
                    mode="aspectFit"
                  />
                  <text
                    :class="[
                      isZeroData(item.comment_count)
                        ? 'text-xs text-secondary'
                        : 'text-sm text-secondary',
                    ]"
                    >{{ item.comment_count || 0 }}</text
                  >
                </view>
                <view class="flex items-center">
                  <image
                    class="w-28 h-28 mr-8"
                    :src="'/static/icons/like.png'"
                    mode="aspectFit"
                  />
                  <text
                    :class="[
                      isZeroData(item.like_count)
                        ? 'text-xs text-secondary'
                        : 'text-sm text-secondary',
                    ]"
                    >{{ item.like_count || 0 }}</text
                  >
                </view>
              </view>
            </view>

            <!-- 标题和状态 -->
            <view class="flex-between items-start mb-16">
              <text class="text-base font-medium text-main">{{
                item.title
              }}</text>
              <text
                class="px-16 py-8 rounded-full text-sm font-medium text-white"
                :class="item.status === 1 ? 'bg-success' : 'bg-primary'"
                >{{ item.status === 0 ? "待认领" : "已认领" }}</text
              >
            </view>

            <!-- 地点和描述 -->
            <view class="text-sm text-secondary mb-16"
              >地点：{{ item.place }}</view
            >
            <view class="text-sm text-regular mb-16">
              {{ item.desc_content || item.desc }}
            </view>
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
      <view
        class="bg-primary rounded-xl flex-center py-24 text-white font-medium hover-scale"
      >
        <image src="/static/icons/add.png" class="w-32 h-32 mr-20"></image>
        发布失物招领
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import empty from "@/components/empty.vue"; // 你的空组件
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
const goToDetail = (id) => {
  if (!requireLogin()) return;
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

.border-b {
  border-bottom: $border-width solid $border-light;
}

.border-light {
  border-color: $border-light;
}

.bg-white {
  background-color: $bg-white;
}

.sticky {
  position: sticky;
}

.top-0 {
  top: 0;
}

.z-10 {
  z-index: 10;
}

.flex {
  display: flex;
}

.flex-1 {
  flex: 1;
}

.flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

.py-20 {
  padding-top: $spacing-20;
  padding-bottom: $spacing-20;
}

.text-base {
  font-size: $font-size-base;
}

.text-regular {
  color: $text-regular;
}

.relative {
  position: relative;
}

.text-primary {
  color: $text-primary;
}

.font-medium {
  font-weight: $font-weight-medium;
}

.absolute {
  position: absolute;
}

.bottom-0 {
  bottom: 0;
}

.left-1\/2 {
  left: 50%;
}

.transform {
  transform: translateX(-50%);
}

.-translate-x-1\/2 {
  transform: translateX(-50%);
}

.w-40 {
  width: 40rpx;
}

.h-4 {
  height: 4rpx;
}

.bg-primary {
  background-color: $primary;
}

.rounded-full {
  border-radius: 50%;
}

.px-24 {
  padding-left: $spacing-24;
  padding-right: $spacing-24;
}

.py-16 {
  padding-top: $spacing-16;
  padding-bottom: $spacing-16;
}

.h-200 {
  height: $spacing-200;
}

.text-secondary {
  color: $text-secondary;
}

.rounded-lg {
  border-radius: $border-radius-lg;
}

.shadow-sm {
  box-shadow: $shadow-sm;
}

.p-24 {
  padding: $spacing-24;
}

.mb-16 {
  margin-bottom: $spacing-16;
}

.w-120 {
  width: 120rpx;
}

.h-120 {
  height: 120rpx;
}

.rounded-md {
  border-radius: $border-radius-md;
}

.overflow-hidden {
  overflow: hidden;
}

.mr-24 {
  margin-right: $spacing-24;
}

.w-full {
  width: 100%;
}

.h-full {
  height: 100%;
}

.flex-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.px-16 {
  padding-left: $spacing-16;
  padding-right: $spacing-16;
}

.py-8 {
  padding-top: $spacing-8;
  padding-bottom: $spacing-8;
}

.text-sm {
  font-size: $font-size-sm;
}

.mr-16 {
  margin-right: $spacing-16;
}

.w-28 {
  width: 28rpx;
}

.h-28 {
  height: 28rpx;
}

.mr-8 {
  margin-right: $spacing-8;
}

.text-xs {
  font-size: $font-size-xs;
}

.text-main {
  color: $primary;
}

.font-bold {
  font-weight: $font-weight-bold;
}

.rounded-xl {
  border-radius: $border-radius-xl;
}

.py-24 {
  padding-top: $spacing-24;
  padding-bottom: $spacing-24;
}

.text-white {
  color: $text-white;
}

.p-30 {
  padding: $spacing-30;
}

.w-32 {
  width: 32rpx;
}

.h-32 {
  height: 32rpx;
}

.border {
  border: $border-width solid $border-light;
}

.bg-success {
  background-color: $success-color;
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
</style>
