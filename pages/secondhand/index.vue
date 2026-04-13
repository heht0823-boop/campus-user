<template>
  <view class="page-container">
    <!-- 顶部标签栏 -->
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
    <view v-if="secondhandStore.isLoading" class="loading-container">
      <text>加载中...</text>
    </view>

    <!-- 全部商品 -->
    <view v-else-if="activeTab === 0">
      <view
        class="card item-card"
        v-for="item in secondhandStore.secondhandList"
        :key="item.id"
        @click="goDetail(item.id)"
      >
        <view class="flex">
          <!-- 图片预览 -->
          <view class="item-image-container mr-24">
            <image
              class="goods-img"
              :src="item.cover"
              mode="aspectFill"
            ></image>
          </view>

          <!-- 内容区域 -->
          <view class="flex-1">
            <!-- 顶栏：分类标签 + 时间 + 互动数据 -->
            <view class="flex-between items-center mb-16">
              <view class="flex items-center">
                <text class="tag tag-secondhand mr-16">二手交易</text>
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

            <!-- 标题和价格 -->
            <text class="text-title mb-16">{{ item.name }}</text>

            <!-- 价格和状态 -->
            <view class="flex-between items-center">
              <text class="text-main font-weight-bold">¥{{ item.price }}</text>
              <text
                class="tag"
                :class="{ 'tag-sold': item.status !== 'on_sale' }"
                >{{ item.status === "on_sale" ? "在售" : "已售出" }}</text
              >
            </view>
          </view>
        </view>
      </view>

      <empty
        v-if="secondhandStore.secondhandList.length === 0"
        content="暂无二手商品"
      />
    </view>

    <!-- 我的发布 -->
    <view v-else-if="activeTab === 1">
      <view
        class="card item-card"
        v-for="item in secondhandStore.secondhandList"
        :key="item.id"
        @click="goDetail(item.id)"
      >
        <view class="flex">
          <!-- 图片预览 -->
          <view class="item-image-container mr-24">
            <image
              class="goods-img"
              :src="item.cover"
              mode="aspectFill"
            ></image>
          </view>

          <!-- 内容区域 -->
          <view class="flex-1">
            <!-- 顶栏：分类标签 + 时间 + 互动数据 -->
            <view class="flex-between items-center mb-16">
              <view class="flex items-center">
                <text class="tag tag-secondhand mr-16">二手交易</text>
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

            <!-- 标题和价格 -->
            <text class="text-title mb-16">{{ item.name }}</text>

            <!-- 价格和状态 -->
            <view class="flex-between items-center">
              <text class="text-main font-weight-bold">¥{{ item.price }}</text>
              <text
                class="tag"
                :class="{ 'tag-sold': item.status !== 'on_sale' }"
                >{{ item.status === "on_sale" ? "在售" : "已售出" }}</text
              >
            </view>
          </view>
        </view>
      </view>

      <empty
        v-if="secondhandStore.secondhandList.length === 0"
        content="暂无发布商品"
      />
    </view>

    <!-- 发布按钮 -->
    <view class="p-30">
      <view class="btn flex-center" @click="goPublish">
        <image src="/static/icons/add.png" class="icon-add mr-20"></image>
        发布二手商品
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import empty from "@/components/empty.vue";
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
</script>

<style lang="scss" scoped>
@import "@/styles/common.scss";
@import "@/styles/variables.scss";

.goods-img {
  width: 120rpx;
  height: 120rpx;
  border-radius: $border-radius-md;
  background: $bg-gray;
}

.item-image-container {
  width: 120rpx;
  height: 120rpx;
  border-radius: $border-radius-md;
  overflow: hidden;
  box-shadow: $shadow-sm;
}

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

.tag-secondhand {
  background-color: $warning-color;
}

.tag-sold {
  background-color: #999;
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
