<template>
  <view class="page-container bg-page">
    <!-- 顶部导航栏 -->
    <view class="top-tabs bg-white shadow-sm">
      <view
        class="top-tab flex-center"
        :class="activeTab === 0 ? 'active' : ''"
        @click="switchTab"
        :data-index="0"
      >
        全部
      </view>
      <view
        class="top-tab flex-center"
        :class="activeTab === 1 ? 'active' : ''"
        @click="switchTab"
        :data-index="1"
      >
        失物招领
      </view>
      <view
        class="top-tab flex-center"
        :class="activeTab === 2 ? 'active' : ''"
        @click="switchTab"
        :data-index="2"
      >
        校园跑腿
      </view>
      <view
        class="top-tab flex-center"
        :class="activeTab === 3 ? 'active' : ''"
        @click="switchTab"
        :data-index="3"
      >
        二手交易
      </view>
    </view>

    <!-- 加载状态 -->
    <view class="px-24 py-32" v-if="isLoading">
      <view class="loading-container flex-center">
        <text class="loading-text text-secondary">加载中...</text>
      </view>
    </view>

    <!-- 内容区域 -->
    <view class="px-24 py-16" v-else>
      <view v-if="combineList.length === 0">
        <empty content="暂未更多内容推荐" />
      </view>

      <view v-else>
        <!-- 统一渲染所有数据，通过条件判断显示 -->
        <view
          v-for="(item, index) in combineList"
          :key="item.id || index"
          v-show="
            activeTab === 0 ||
            (activeTab === 1 && item.source_type === 'lost_found') ||
            (activeTab === 2 && item.source_type === 'errand') ||
            (activeTab === 3 && item.source_type === 'secondhand')
          "
          class="mb-20 hover-shadow"
        >
          <card :item="item" @click="goDetail" class="rounded-xl shadow-sm" />
        </view>
      </view>
    </view>

    <!-- 发布按钮 -->
    <view class="publish-btn flex-center hover-scale" @click="goPublish">
      <image
        src="/static/icons/add.png"
        class="icon-add"
        mode="aspectFit"
      ></image>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";
import empty from "@/components/empty.vue";
import card from "@/components/card.vue";
import { useHomeStore } from "@/store/home";

const homeStore = useHomeStore();
const activeTab = ref(0);
const isLoading = ref(false);

// 计算属性获取综合流数据
const combineList = computed(() => {
  return homeStore.combineList;
});

// 切换标签
const switchTab = (e) => {
  const index = parseInt(e.currentTarget.dataset.index);
  activeTab.value = index;
};

// 跳转到详情页
const goDetail = (e) => {
  const id = e.currentTarget.dataset.id;
  switch (activeTab.value) {
    case 1:
      uni.navigateTo({ url: `/pages/lost/detail?id=${id}` });
      break;
    case 2:
      uni.navigateTo({ url: `/pages/errand/detail?id=${id}` });
      break;
    case 3:
      uni.navigateTo({ url: `/pages/secondhand/detail?id=${id}` });
      break;
    default:
      // 尝试判断类型并跳转
      const item = combineList.value.find((item) => item.data.id === id);
      if (item) {
        if (item.source_type === "lost_found") {
          uni.navigateTo({ url: `/pages/lost/detail?id=${id}` });
        } else if (item.source_type === "errand") {
          uni.navigateTo({ url: `/pages/errand/detail?id=${id}` });
        } else if (item.source_type === "secondhand") {
          uni.navigateTo({ url: `/pages/secondhand/detail?id=${id}` });
        }
      }
  }
};

// 跳转到发布页
const goPublish = () => {
  uni.navigateTo({
    url: "/pages/life/publish",
  });
};

// 页面加载时不需要再次获取数据，直接使用首页已经加载的数据
onMounted(() => {
  // 直接使用首页已经加载的数据，无需再次调用接口
});
</script>

/* ================================== 全局样式（不带 scoped，让工具类生效）
================================== */
<style lang="scss">
/* 这里什么都不用写！因为 App.vue 已经引过了 */
</style>

/* ================================== 页面自身样式（带 scoped，自己写）
================================== */
<style scoped lang="scss">
/* 只需要引入变量，不要引入整个 index.scss */
@import "@/styles/variables.scss";

.page-container {
  min-height: 100vh;
}

.top-tabs {
  display: flex;
  border-bottom: $border-width solid $border-light;
  overflow-x: auto;
  white-space: nowrap;
  position: sticky;
  top: 0;
  z-index: 10;
}

.top-tab {
  flex: 1;
  padding: $spacing-20 0;
  font-size: $font-base;
  color: $text-regular;
  position: relative;
  transition: all $transition-base;
  min-width: 25%;
}

.top-tab.active {
  color: $primary;
  font-weight: $font-weight-medium;
}

.top-tab.active::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 40rpx;
  height: 4rpx;
  background-color: $primary;
  border-radius: 2rpx;
}

.publish-btn {
  position: fixed;
  right: $spacing-24;
  bottom: 160rpx;
  width: 100rpx;
  height: 100rpx;
  background-color: $primary;
  border-radius: $border-radius-full;
  z-index: 999;
  box-shadow: $shadow-lg;
  transition: all $transition-base;
}

.publish-btn:active {
  transform: scale(0.95);
  box-shadow: $shadow-md;
}

.icon-add {
  width: 48rpx;
  height: 48rpx;
  filter: brightness(0) invert(1);
}

.loading-container {
  padding: 100rpx 0;
}
</style>
