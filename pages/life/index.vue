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
      <view class="loading-container">
        <text class="loading-text">加载中...</text>
      </view>
    </view>

    <view class="mt-20" v-else>
      <view v-if="lifeList.length === 0">
        <empty content="暂未更多内容推荐" />
      </view>

      <view v-else>
        <view
          class="card"
          v-for="item in lifeList"
          :key="item.id"
          @click="goDetail"
          :data-id="item.id"
        >
          <view class="flex justify-between align-center">
            <view class="flex align-center">
              <text class="text-main text-desc">{{ getItemType(item) }}</text>
              <text class="text-title ml-20">{{
                item.title || item.name
              }}</text>
            </view>
            <text v-if="item.price" class="text-main">¥{{ item.price }}</text>
          </view>

          <text class="text-content mt-20">{{
            item.desc_content || item.content
          }}</text>

          <view class="flex align-center mt-30">
            <image
              class="user-avatar"
              :src="
                item.User?.avatar ||
                item.user_info?.avatar ||
                '/static/icons/avatar.png'
              "
            ></image>
            <view class="ml-20">
              <text class="text-desc">{{
                item.User?.nickname || item.user_info?.nickname || "未知用户"
              }}</text>
              <text class="text-tip ml-20">{{ item.time || "刚刚" }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>

    <view class="publish-btn" @click="goPublish">
      <image src="/static/icons/add.png" class="icon-add"></image>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";
import empty from "@/components/empty.vue";
import { useHomeStore } from "@/store/home";

const homeStore = useHomeStore();
const activeTab = ref(0);
const isLoading = ref(false);

// 计算属性获取综合流数据
const combineList = computed(() => {
  return homeStore.combineList;
});

// 根据当前选中的标签过滤数据
const lifeList = computed(() => {
  const tab = activeTab.value;
  if (tab === 0) return combineList.value.map((item) => item.data);
  if (tab === 1)
    return combineList.value
      .filter((item) => item.source_type === "lost_found")
      .map((item) => item.data);
  if (tab === 2)
    return combineList.value
      .filter((item) => item.source_type === "errand")
      .map((item) => item.data);
  if (tab === 3)
    return combineList.value
      .filter((item) => item.source_type === "secondhand")
      .map((item) => item.data);
  return [];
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
      const item = lifeList.value.find((item) => item.id === id);
      if (item) {
        if (item.type !== undefined) {
          uni.navigateTo({ url: `/pages/lost/detail?id=${id}` });
        } else if (item.errand_type) {
          uni.navigateTo({ url: `/pages/errand/detail?id=${id}` });
        } else if (item.category) {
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

// 监听标签变化，重新获取数据
watch(activeTab, async (newTab) => {
  let type = "all";
  switch (newTab) {
    case 1:
      type = "lostfound";
      break;
    case 2:
      type = "errands";
      break;
    case 3:
      type = "secondhand";
      break;
  }
  await fetchData(type);
});

// 获取数据
const fetchData = async (type = "all") => {
  isLoading.value = true;
  try {
    await homeStore.fetchCombineList({ page: 1, size: 20, type });
  } catch (error) {
    console.error("获取综合流数据失败:", error);
  } finally {
    isLoading.value = false;
  }
};

// 页面加载时获取数据
onMounted(async () => {
  await fetchData();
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
  display: flex;
  align-items: center;
  justify-content: center;
}

.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 100rpx 0;
}

.loading-text {
  font-size: 32rpx;
  color: #999;
}

.user-avatar {
  width: 60rpx;
  height: 60rpx;
  border-radius: 50%;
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
  margin: 20rpx;
  padding: 30rpx;
  border-radius: 12rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.flex {
  display: flex;
}
.justify-between {
  justify-content: space-between;
}
.align-center {
  align-items: center;
}
.ml-20 {
  margin-left: 20rpx;
}
.mt-20 {
  margin-top: 20rpx;
}
.mt-30 {
  margin-top: 30rpx;
}
.text-main {
  color: #1296db;
}
.text-title {
  font-size: 34rpx;
  font-weight: bold;
  color: #333;
}
.text-content {
  font-size: 28rpx;
  color: #666;
  line-height: 1.5;
}
.text-desc {
  font-size: 26rpx;
  color: #999;
}
.text-tip {
  font-size: 24rpx;
  color: #ccc;
}
</style>
