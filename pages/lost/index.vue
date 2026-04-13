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
        <view class="flex">
          <!-- 图片预览 -->
          <view
            v-if="item.images && item.images.length > 0"
            class="item-image-container mr-24"
          >
            <image
              :src="item.images[0]"
              class="item-image"
              mode="aspectFill"
            ></image>
          </view>

          <!-- 内容区域 -->
          <view class="flex-1">
            <!-- 顶栏：分类标签 + 时间 + 互动数据 -->
            <view class="flex-between items-center mb-16">
              <view class="flex items-center">
                <text class="tag tag-lost mr-16">失物招领</text>
                <text class="text-desc">{{
                  formatTime(item.time || item.create_time)
                }}</text>
              </view>
              <view class="flex items-center">
                <view class="view-comment-box mr-16">
                  <image
                    class="icon-stat"
                    :class="{ 'icon-stat-zero': isZeroData(item.view_count) }"
                    src="/static/icons/eye.png"
                    mode="aspectFit"
                  />
                  <text
                    :class="[
                      isZeroData(item.view_count) ? 'text-tip' : 'text-desc',
                    ]"
                    >{{ item.view_count || 0 }}</text
                  >
                </view>
                <view class="view-comment-box mr-16">
                  <image
                    class="icon-stat"
                    :class="{
                      'icon-stat-zero': isZeroData(item.comment_count),
                    }"
                    src="/static/icons/comment.png"
                    mode="aspectFit"
                  />
                  <text
                    :class="[
                      isZeroData(item.comment_count) ? 'text-tip' : 'text-desc',
                    ]"
                    >{{ item.comment_count || 0 }}</text
                  >
                </view>
                <view class="view-comment-box">
                  <image
                    class="icon-stat"
                    :class="{ 'icon-stat-zero': isZeroData(item.like_count) }"
                    src="/static/icons/like.png"
                    mode="aspectFit"
                  />
                  <text
                    :class="[
                      isZeroData(item.like_count) ? 'text-tip' : 'text-desc',
                    ]"
                    >{{ item.like_count || 0 }}</text
                  >
                </view>
              </view>
            </view>

            <!-- 标题和状态 -->
            <view class="flex-between items-start mb-16">
              <text class="text-title">{{ item.title }}</text>
              <text
                class="tag"
                :class="{ 'tag-completed': item.status === 1 }"
                >{{ item.status === 0 ? "待认领" : "已认领" }}</text
              >
            </view>

            <!-- 地点和描述 -->
            <view class="text-desc mb-16">地点：{{ item.place }}</view>
            <view class="text-content mb-16">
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
        <view class="flex">
          <!-- 图片预览 -->
          <view
            v-if="item.images && item.images.length > 0"
            class="item-image-container mr-24"
          >
            <image
              :src="item.images[0]"
              class="item-image"
              mode="aspectFill"
            ></image>
          </view>

          <!-- 内容区域 -->
          <view class="flex-1">
            <!-- 顶栏：分类标签 + 时间 + 互动数据 -->
            <view class="flex-between items-center mb-16">
              <view class="flex items-center">
                <text class="tag tag-lost mr-16">失物招领</text>
                <text class="text-desc">{{
                  formatTime(item.time || item.create_time)
                }}</text>
              </view>
              <view class="flex items-center">
                <view class="view-comment-box mr-16">
                  <image
                    class="icon-stat"
                    :class="{ 'icon-stat-zero': isZeroData(item.view_count) }"
                    src="/static/icons/eye.png"
                    mode="aspectFit"
                  />
                  <text
                    :class="[
                      isZeroData(item.view_count) ? 'text-tip' : 'text-desc',
                    ]"
                    >{{ item.view_count || 0 }}</text
                  >
                </view>
                <view class="view-comment-box mr-16">
                  <image
                    class="icon-stat"
                    :class="{
                      'icon-stat-zero': isZeroData(item.comment_count),
                    }"
                    src="/static/icons/comment.png"
                    mode="aspectFit"
                  />
                  <text
                    :class="[
                      isZeroData(item.comment_count) ? 'text-tip' : 'text-desc',
                    ]"
                    >{{ item.comment_count || 0 }}</text
                  >
                </view>
                <view class="view-comment-box">
                  <image
                    class="icon-stat"
                    :class="{ 'icon-stat-zero': isZeroData(item.like_count) }"
                    src="/static/icons/like.png"
                    mode="aspectFit"
                  />
                  <text
                    :class="[
                      isZeroData(item.like_count) ? 'text-tip' : 'text-desc',
                    ]"
                    >{{ item.like_count || 0 }}</text
                  >
                </view>
              </view>
            </view>

            <!-- 标题和状态 -->
            <view class="flex-between items-start mb-16">
              <text class="text-title">{{ item.title }}</text>
              <text class="tag" :class="{ 'tag-completed': item.status === 1 }">
                {{ item.status === 0 ? "待认领" : "已认领" }}
              </text>
            </view>

            <!-- 地点和描述 -->
            <view class="text-desc mb-16">地点：{{ item.place }}</view>
            <view class="text-content mb-16">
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
      <view class="btn flex-center">
        <image src="/static/icons/add.png" class="icon-add mr-20"></image>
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

.item-image-container {
  width: 120rpx;
  height: 120rpx;
  border-radius: $border-radius-md;
  overflow: hidden;
  box-shadow: $shadow-sm;
}

.item-image {
  width: 100%;
  height: 100%;
  border-radius: $border-radius-md;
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

.tag-lost {
  background-color: $main-color;
}

.tag-completed {
  background-color: $success-color;
}

/* 统计信息样式 */
.view-comment-box {
  display: flex;
  align-items: center;
  margin-right: $spacing-16;
}

.icon-stat {
  width: 28rpx;
  height: 28rpx;
  margin-right: 8rpx;
  transition: opacity 0.3s ease;
}

.icon-stat-zero {
  opacity: 0.5;
}

.view-comment-box text {
  font-size: 24rpx;
  transition: color 0.3s ease;
}
</style>
