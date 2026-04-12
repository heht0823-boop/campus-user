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
        class="card"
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
              <text class="text-tip">{{
                item.status === "on_sale" ? "可出售" : "已售出"
              }}</text>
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
        class="card"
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
              <text class="text-tip">{{
                item.status === "on_sale" ? "可出售" : "已售出"
              }}</text>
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
  uni.navigateTo({
    url: `/pages/secondhand/detail?id=${id}`,
  });
};

// 跳转发布
const goPublish = () => {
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
  margin-left: $spacing-30;
}
.mr-20 {
  margin-right: $spacing-20;
}
</style>
