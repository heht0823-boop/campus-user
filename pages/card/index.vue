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
    <view v-if="cardStore.isLoading" class="loading-container">
      <text>加载中...</text>
    </view>

    <!-- 卡片信息 -->
    <view v-else-if="activeTab === 0">
      <view class="card card-main">
        <view class="flex-between">
          <text class="text-title" style="color: #fff">校园卡余额</text>
          <text class="text-content" style="color: #fff">{{
            cardStore.cardInfo?.card_no || "加载中"
          }}</text>
        </view>
        <view class="mt-30">
          <text style="font-size: 60rpx; font-weight: bold; color: #fff"
            >¥{{ cardStore.cardInfo?.balance || "0.00" }}</text
          >
        </view>
        <view class="flex-between mt-30">
          <view class="btn-small bg-white text-main" @click="goRecharge">
            立即充值
          </view>
          <text class="text-content" style="color: #fff">{{
            cardStore.cardInfo?.status_text || "加载中"
          }}</text>
        </view>
      </view>

      <!-- 常用功能 -->
      <view class="card">
        <text class="text-title">常用功能</text>
        <view class="divider mt-20"></view>
        <view class="flex-between mt-30">
          <view class="flex-center flex-1" @click="goRecord">
            <image
              src="/static/icons/functionIcon/交易记录.png"
              class="icon-add"
            ></image>
            <text class="text-desc ml-10">交易记录</text>
          </view>
          <view class="flex-center flex-1">
            <image
              src="/static/icons/functionIcon/付款码.png"
              class="icon-add"
            ></image>
            <text class="text-desc ml-10">付款码</text>
          </view>
          <view class="flex-center flex-1" @click="handleReportLoss">
            <image
              src="/static/icons/functionIcon/挂失卡.png"
              class="icon-add"
            ></image>
            <text class="text-desc ml-10">挂失卡</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 消费统计 -->
    <view v-else-if="activeTab === 1" class="card stat-card">
      <text class="text-title">本月消费</text>
      <view class="divider mt-20"></view>
      <view class="flex-between stat-item">
        <text class="text-desc">总支出</text>
        <text class="text-main"
          >¥{{ cardStore.monthStatistics?.total || "0.00" }}</text
        >
      </view>
      <view class="flex-between stat-item">
        <text class="text-desc">食堂消费</text>
        <text class="text-content"
          >¥{{ cardStore.monthStatistics?.canteen || "0.00" }}</text
        >
      </view>
      <view class="flex-between stat-item">
        <text class="text-desc">超市消费</text>
        <text class="text-content"
          >¥{{ cardStore.monthStatistics?.supermarket || "0.00" }}</text
        >
      </view>

      <empty
        v-if="
          !cardStore.monthStatistics || cardStore.monthStatistics.total == 0
        "
        content="本月暂无消费"
      />
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import empty from "@/components/empty.vue";
import { useCardStore } from "@/store/card";

// 标签
const tabs = ref(["卡片信息", "消费统计"]);
const activeTab = ref(0);

// 校园卡 store
const cardStore = useCardStore();

// 切换
const switchTab = (index) => {
  activeTab.value = index;
};

// 跳转充值
const goRecharge = () => {
  uni.navigateTo({
    url: "/pages/card/recharge",
  });
};

// 跳转记录
const goRecord = () => {
  uni.navigateTo({
    url: "/pages/card/record",
  });
};

// 挂失卡
const handleReportLoss = async () => {
  try {
    await cardStore.reportLoss();
    uni.showToast({
      title: "挂失成功",
      icon: "success",
    });
  } catch (error) {
    uni.showToast({
      title: "挂失失败",
      icon: "none",
    });
  }
};

// 页面加载时获取数据
onMounted(async () => {
  try {
    await cardStore.fetchCardInfo();
    await cardStore.fetchMonthStatistics();
  } catch (error) {
    console.error("获取校园卡信息失败:", error);
  }
});
</script>

<style lang="scss" scoped>
@import "@/styles/common.scss";
@import "@/styles/variables.scss";
.card-main {
  background-color: #1296db;
  color: #fff;
  margin: 20rpx;
  padding: 30rpx;
  border-radius: 20rpx;
  box-shadow: $shadow-md;
  transition: all 0.3s ease;
}

.card-main:hover {
  transform: translateY(-4rpx);
  box-shadow: $shadow-lg;
}

.top-tabs {
  position: sticky;
  top: 0;
  z-index: 100;
  background: $bg-white;
}

.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 100rpx 0;
  color: $text-tip;
}

// 消费统计卡片样式
.stat-card {
  margin-top: 20rpx;
}

.stat-item {
  padding: 15rpx 0;
  border-bottom: 1rpx solid $border-color;
}

.stat-item:last-child {
  border-bottom: none;
}
</style>
