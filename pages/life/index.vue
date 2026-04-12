<template>
  <view class="page-container">
    <view class="top-tabs">
      <view
        class="top-tab"
        :class="activeTab === 0 ? 'active' : ''"
        @click="switchTab"
        :data-index="0"
        >全部</view
      >
      <view
        class="top-tab"
        :class="activeTab === 1 ? 'active' : ''"
        @click="switchTab"
        :data-index="1"
        >失物招领</view
      >
      <view
        class="top-tab"
        :class="activeTab === 2 ? 'active' : ''"
        @click="switchTab"
        :data-index="2"
        >校园跑腿</view
      >
      <view
        class="top-tab"
        :class="activeTab === 3 ? 'active' : ''"
        @click="switchTab"
        :data-index="3"
        >二手交易</view
      >
    </view>

    <view class="mt-20" v-if="isLoading">
      <view class="loading-container flex-center">
        <text class="loading-text text-tip">加载中...</text>
      </view>
    </view>

    <view class="mt-20" v-else>
      <view v-if="combineList.length === 0">
        <empty content="暂未更多内容推荐" />
      </view>

      <view v-else>
        <!-- 统一渲染所有数据，通过条件判断显示 -->
        <card
          v-for="(item, index) in combineList"
          :key="item.id || index"
          :item="item"
          @click="goDetail"
          v-show="
            activeTab === 0 ||
            (activeTab === 1 && item.source_type === 'lost_found') ||
            (activeTab === 2 && item.source_type === 'errand') ||
            (activeTab === 3 && item.source_type === 'secondhand')
          "
        />
      </view>
    </view>

    <view class="publish-btn flex-center" @click="goPublish">
      <image src="/static/icons/add.png" class="icon-add"></image>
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
// 获取项目类型
const getItemType = (item) => {
  if (item.type !== undefined) return item.type === 0 ? "捡到" : "丢失";
  if (item.errand_type) return item.errand_type;
  if (item.category) return item.category;
  return "其他";
};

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

<style scoped>
.publish-btn {
  position: fixed;
  right: 30rpx;
  bottom: 160rpx;
  width: 100rpx;
  height: 100rpx;
  background-color: #1296db;
  border-radius: 50%;
  z-index: 999;
}

.loading-container {
  padding: 100rpx 0;
}

.top-tabs {
  display: flex;
  background-color: #fff;
  padding: 0 20rpx;
  border-bottom: 1rpx solid #f0f0f0;
}

.top-tab {
  flex: 1;
  text-align: center;
  padding: 30rpx 0;
  font-size: 32rpx;
  color: #666;
  position: relative;
}

.top-tab.active {
  color: #1296db;
  font-weight: bold;
}

.top-tab.active::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 60rpx;
  height: 4rpx;
  background-color: #1296db;
  border-radius: 2rpx;
}

.card {
  background-color: #fff;
}
</style>
