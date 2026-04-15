<template>
  <view class="secondhand-page">
    <!-- 顶部标签栏 -->
    <view class="secondhand-page__tab-header">
      <view
        v-for="(item, index) in tabs"
        :key="index"
        class="secondhand-page__tab-item"
        :class="activeTab === index ? 'secondhand-page__tab-item--active' : ''"
        @click="switchTab(index)"
      >
        <text class="secondhand-page__tab-text">{{ item }}</text>
        <view v-if="activeTab === index" class="secondhand-page__tab-indicator"></view>
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="secondhandStore.isLoading" class="secondhand-page__loading-wrap">
      <text class="secondhand-page__loading-text">加载中...</text>
    </view>

    <!-- 全部商品 -->
    <view v-else-if="activeTab === 0" class="secondhand-page__content-wrap">
      <view
        class="secondhand-page__list-card"
        v-for="item in secondhandStore.secondhandList"
        :key="item.id"
        @click="goDetail(item.id)"
      >
        <view class="secondhand-page__card-row">
          <!-- 图片预览 -->
          <view class="secondhand-page__card-image">
            <image :src="item.cover" mode="aspectFill"></image>
          </view>

          <!-- 内容区域 -->
          <view class="secondhand-page__card-content">
            <!-- 顶栏 -->
            <view class="secondhand-page__card-header">
              <view class="secondhand-page__card-tags">
                <text class="secondhand-page__tag secondhand-page__tag--primary">二手交易</text>
                <text class="secondhand-page__time-text">{{ formatTime(item.time || item.create_time) }}</text>
              </view>
              <view class="secondhand-page__card-stats">
                <view class="secondhand-page__stat-item">
                  <image class="secondhand-page__stat-icon" :src="'/static/icons/eye.png'" mode="aspectFit" />
                  <text class="secondhand-page__stat-text">{{ item.view_count || 0 }}</text>
                </view>
                <view class="secondhand-page__stat-item">
                  <image class="secondhand-page__stat-icon" :src="'/static/icons/comment.png'" mode="aspectFit" />
                  <text class="secondhand-page__stat-text">{{ item.comment_count || 0 }}</text>
                </view>
                <view class="secondhand-page__stat-item">
                  <image class="secondhand-page__stat-icon" :src="'/static/icons/like.png'" mode="aspectFit" />
                  <text class="secondhand-page__stat-text">{{ item.like_count || 0 }}</text>
                </view>
              </view>
            </view>

            <!-- 标题 -->
            <text class="secondhand-page__card-title">{{ item.name }}</text>

            <!-- 价格和状态 -->
            <view class="secondhand-page__card-footer">
              <text class="secondhand-page__card-price">¥{{ item.price }}</text>
              <text
                class="secondhand-page__status-tag"
                :class="item.status === 'on_sale' ? 'secondhand-page__status-tag--sale' : 'secondhand-page__status-tag--sold'"
              >
                {{ item.status === "on_sale" ? "在售" : "已售出" }}
              </text>
            </view>
          </view>
        </view>
      </view>

      <empty v-if="secondhandStore.secondhandList.length === 0" content="暂无二手商品" />
    </view>

    <!-- 我的发布 -->
    <view v-else-if="activeTab === 1" class="secondhand-page__content-wrap">
      <view
        class="secondhand-page__list-card"
        v-for="item in secondhandStore.secondhandList"
        :key="item.id"
        @click="goDetail(item.id)"
      >
        <view class="secondhand-page__card-row">
          <!-- 图片预览 -->
          <view class="secondhand-page__card-image">
            <image :src="item.cover" mode="aspectFill"></image>
          </view>

          <!-- 内容区域 -->
          <view class="secondhand-page__card-content">
            <!-- 顶栏 -->
            <view class="secondhand-page__card-header">
              <view class="secondhand-page__card-tags">
                <text class="secondhand-page__tag secondhand-page__tag--primary">二手交易</text>
                <text class="secondhand-page__time-text">{{ formatTime(item.time || item.create_time) }}</text>
              </view>
              <view class="secondhand-page__card-stats">
                <view class="secondhand-page__stat-item">
                  <image class="secondhand-page__stat-icon" :src="'/static/icons/eye.png'" mode="aspectFit" />
                  <text class="secondhand-page__stat-text">{{ item.view_count || 0 }}</text>
                </view>
                <view class="secondhand-page__stat-item">
                  <image class="secondhand-page__stat-icon" :src="'/static/icons/comment.png'" mode="aspectFit" />
                  <text class="secondhand-page__stat-text">{{ item.comment_count || 0 }}</text>
                </view>
                <view class="secondhand-page__stat-item">
                  <image class="secondhand-page__stat-icon" :src="'/static/icons/like.png'" mode="aspectFit" />
                  <text class="secondhand-page__stat-text">{{ item.like_count || 0 }}</text>
                </view>
              </view>
            </view>

            <!-- 标题 -->
            <text class="secondhand-page__card-title">{{ item.name }}</text>

            <!-- 价格和状态 -->
            <view class="secondhand-page__card-footer">
              <text class="secondhand-page__card-price">¥{{ item.price }}</text>
              <text
                class="secondhand-page__status-tag"
                :class="item.status === 'on_sale' ? 'secondhand-page__status-tag--sale' : 'secondhand-page__status-tag--sold'"
              >
                {{ item.status === "on_sale" ? "在售" : "已售出" }}
              </text>
            </view>
          </view>
        </view>
      </view>

      <empty v-if="secondhandStore.secondhandList.length === 0" content="暂无发布商品" />
    </view>

    <!-- 发布按钮 -->
    <view class="secondhand-page__publish-wrap">
      <view class="secondhand-page__publish-btn" @click="goPublish">
        <image src="/static/icons/add.png" class="secondhand-page__publish-icon"></image>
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

const formatTime = (timeStr) => {
  if (!timeStr) return "";
  const date = new Date(timeStr);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const itemDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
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

const secondhandStore = useSecondhandStore();
const tabs = ref(["全部商品", "我的发布"]);
const activeTab = ref(0);

const switchTab = (index) => {
  activeTab.value = index;
};

watch(activeTab, async () => {
  await fetchData();
});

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
    uni.showToast({ title: "获取数据失败", icon: "none" });
  }
};

onMounted(() => {
  fetchData();
});

const goDetail = (id) => {
  if (!requireLogin()) return;
  uni.navigateTo({ url: `/pages/secondhand/detail?id=${id}` });
};

const goPublish = () => {
  if (!requireLogin()) return;
  uni.navigateTo({ url: "/pages/secondhand/publish" });
};
</script>

<style scoped lang="scss">
@import '@/styles/variables.scss';

.secondhand-page {
  min-height: 100vh;
  background-color: $bg-page;

  &__tab-header {
    display: flex;
    background-color: $bg-white;
    border-bottom: $border-width solid $border-light;
    position: sticky;
    top: 0;
    z-index: 10;
  }

  &__tab-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: $spacing-20 0;
    position: relative;

    &--active {
      .secondhand-page__tab-text {
        color: $primary;
        font-weight: $font-weight-medium;
      }
    }
  }

  &__tab-text {
    font-size: $font-size-sm;
    color: $text-secondary;
  }

  &__tab-indicator {
    width: 40rpx;
    height: 6rpx;
    background-color: $primary;
    border-radius: 3rpx;
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
  }

  &__loading-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 400rpx;
  }

  &__loading-text {
    color: $text-tertiary;
    font-size: $font-size-sm;
  }

  &__content-wrap {
    padding: $spacing-24;
  }

  &__list-card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    padding: $spacing-24;
    margin-bottom: $spacing-16;
    box-shadow: $shadow-sm;
    transition: background-color $transition-base;

    &:active {
      background-color: $bg-light;
    }
  }

  &__card-row {
    display: flex;
  }

  &__card-image {
    width: 120rpx;
    height: 120rpx;
    border-radius: $border-radius-sm;
    overflow: hidden;
    margin-right: $spacing-24;
    flex-shrink: 0;
    box-shadow: $shadow-sm;
    background-color: $bg-light;
  }

  &__card-image image {
    width: 100%;
    height: 100%;
  }

  &__card-content {
    flex: 1;
    overflow: hidden;
  }

  &__card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-16;
  }

  &__card-tags {
    display: flex;
    align-items: center;
  }

  &__tag {
    font-size: $font-size-xs;
    padding: $spacing-8 $spacing-16;
    border-radius: 32rpx;
    margin-right: $spacing-16;

    &--primary {
      background-color: rgba(100, 181, 246, 0.1);
      color: $primary;
    }
  }

  &__time-text {
    font-size: $font-size-xs;
    color: $text-tertiary;
  }

  &__card-stats {
    display: flex;
    align-items: center;
  }

  &__stat-item {
    display: flex;
    align-items: center;
    margin-left: $spacing-16;
  }

  &__stat-icon {
    width: 20rpx;
    height: 20rpx;
    margin-right: $spacing-8;
  }

  &__stat-text {
    font-size: $font-size-xs;
    color: $text-tertiary;
  }

  &__card-title {
    font-size: $font-size-sm;
    font-weight: $font-weight-medium;
    color: $primary;
    display: block;
    margin-bottom: $spacing-16;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__card-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__card-price {
    font-size: $font-size-sm;
    font-weight: $font-weight-bold;
    color: $primary;
  }

  &__status-tag {
    font-size: $font-size-xs;
    padding: $spacing-8 $spacing-16;
    border-radius: 32rpx;

    &--sale {
      background-color: rgba(100, 181, 246, 0.1);
      color: $primary;
    }

    &--sold {
      background-color: $bg-light;
      color: $text-secondary;
    }
  }

  &__publish-wrap {
    padding: $spacing-24;
  }

  &__publish-btn {
    background-color: $primary;
    border-radius: $border-radius-lg;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: $spacing-24;
    color: $text-white;
    font-size: $font-size-lg;
    font-weight: $font-weight-medium;
    transition: opacity $transition-base;

    &:active {
      opacity: 0.9;
    }
  }

  &__publish-icon {
    width: 40rpx;
    height: 40rpx;
    margin-right: $spacing-20;
    filter: brightness(0) invert(1);
  }
}
</style>
