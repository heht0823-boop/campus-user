<template>
  <view class="min-h-screen bg-page">
    <!-- 顶部导航栏 -->
    <view class="navbar">
      <view class="back-btn" @click="goBack">
        <image src="/static/icons/arrow-left.png" class="icon-size"></image>
      </view>
      <text class="navbar-title">我的订单</text>
      <view class="placeholder"></view>
    </view>

    <!-- 分类标签 -->
    <view class="category-tabs">
      <view
        v-for="(category, index) in categories"
        :key="index"
        class="category-tab"
        :class="{ 'category-tab--active': activeCategory === index }"
        @click="switchCategory(index)"
      >
        <text class="category-tab__text">{{ category.name }}</text>
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="isLoading" class="loading-wrap">
      <text class="loading-text">加载中...</text>
    </view>

    <!-- 订单列表 -->
    <view v-else class="content">
      <view v-if="filteredOrders.length === 0" class="empty-wrap">
        <text class="empty-text">暂无订单</text>
      </view>

      <view v-else>
        <order-card
          v-for="item in filteredOrders"
          :key="item.id"
          :order="item"
          @click="goToDetail(item.id)"
        />
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useUserStore } from "@/store/user";
import orderCard from "@/components/orderCard.vue";

const userStore = useUserStore();
const isLoading = ref(false);
const activeCategory = ref(0);

const categories = ref([
  { name: "全部", type: "all" },
  { name: "校园跑腿", type: "errands" },
  { name: "二手交易", type: "secondhand" }
]);

const orderList = computed(() => {
  return userStore.orders || [];
});

const filteredOrders = computed(() => {
  if (activeCategory.value === 0) {
    return orderList.value;
  }
  const categoryType = categories.value[activeCategory.value].type;
  return orderList.value.filter(item => item.orderType === categoryType);
});

const switchCategory = (index) => {
  activeCategory.value = index;
};

const goBack = () => {
  uni.navigateBack();
};

const goToDetail = (id) => {
  uni.navigateTo({
    url: `/pages/mine/orderDetail?id=${id}`,
  });
};

onMounted(async () => {
  isLoading.value = true;
  try {
    await userStore.fetchOrders();
  } catch (error) {
    console.error("获取订单列表失败:", error);
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped lang="scss">
@import "@/styles/variables.scss";

.min-h-screen {
  min-height: 100vh;
}

.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $spacing-24;
  border-bottom: $border-width solid $border-light;
  background-color: $bg-white;
  position: sticky;
  top: 0;
  z-index: 10;
}

.back-btn {
  width: 60rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.back-btn:active {
  opacity: 0.7;
}

.navbar-title {
  font-size: $font-size-lg;
  font-weight: $font-weight-bold;
  color: $text-primary;
}

.placeholder {
  width: 60rpx;
}

.category-tabs {
  display: flex;
  background-color: $bg-white;
  border-bottom: $border-width solid $border-light;
  position: sticky;
  top: 148rpx;
  z-index: 9;
}

.category-tab {
  flex: 1;
  padding: $spacing-20 0;
  text-align: center;
  position: relative;
  transition: $transition-base;

  &--active {
    .category-tab__text {
      color: $primary;
      font-weight: $font-weight-medium;
    }
    &::after {
      content: "";
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 40rpx;
      height: 4rpx;
      background-color: $primary;
      border-radius: $border-radius-full;
    }
  }
}

.category-tab__text {
  font-size: $font-size-base;
  color: $text-secondary;
  transition: $transition-base;
}

.loading-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 400rpx;
  color: $text-secondary;
  opacity: 0.8;
}

.loading-text {
  font-size: $font-size-base;
}

.content {
  padding: $spacing-24;
}

.empty-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 400rpx;
}

.empty-text {
  font-size: $font-size-base;
  color: $text-secondary;
}
</style>
