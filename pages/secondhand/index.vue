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
          <image class="goods-img" :src="item.cover" mode="aspectFill"></image>
          <view class="flex-1 ml-30">
            <text class="text-title">{{ item.name }}</text>
            <view class="text-desc mt-20">{{
              item.time || item.create_time
            }}</view>
            <view class="flex-between mt-20">
              <text class="text-main">¥{{ item.price }}</text>
              <text
                class="tag"
                :class="{ 'tag-sold': item.status !== 'on_sale' }"
                >{{ item.status === "on_sale" ? "可出售" : "已售出" }}</text
              >
            </view>
          </view>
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
          <image class="goods-img" :src="item.cover" mode="aspectFill"></image>
          <view class="flex-1 ml-30">
            <text class="text-title">{{ item.name }}</text>
            <view class="text-desc mt-20">{{
              item.time || item.create_time
            }}</view>
            <view class="flex-between mt-20">
              <text class="text-main">¥{{ item.price }}</text>
              <text
                class="tag"
                :class="{ 'tag-sold': item.status !== 'on_sale' }"
                >{{ item.status === "on_sale" ? "可出售" : "已售出" }}</text
              >
            </view>
          </view>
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
  border-radius: 16rpx;
  background: $bg-gray;
}

.ml-30 {
  margin-left: $spacing-24;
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
  background-color: #ff9800;
  color: white;
}

.tag-sold {
  background-color: #999;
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
