<template>
  <view class="page-container bg-page">
    <!-- 顶部标签栏 -->
    <view class="top-tabs bg-white shadow-sm">
      <view
        v-for="(item, index) in tabs"
        :key="index"
        class="top-tab flex-center"
        :class="{ active: activeTab === index }"
        @click="switchTab(index)"
      >
        {{ item }}
      </view>
    </view>

    <!-- 加载状态 -->
    <view
      v-if="cardStore.isLoading"
      class="loading-container flex-center py-64"
    >
      <text class="text-secondary">加载中...</text>
    </view>

    <!-- 卡片信息 -->
    <view v-else-if="activeTab === 0" class="px-24 py-16">
      <view class="card-main rounded-xl shadow-md hover-shadow mb-24">
        <view class="flex-between px-24 py-20">
          <text class="text-lg font-medium text-white">校园卡余额</text>
          <text class="text-base text-white">{{
            cardStore.cardInfo?.card_no || "加载中"
          }}</text>
        </view>
        <view class="px-24 py-16">
          <text class="text-3xl font-bold text-white"
            >¥{{ cardStore.cardInfo?.balance || "0.00" }}</text
          >
        </view>
        <view class="flex-between px-24 pb-24">
          <view
            class="btn-small bg-white text-primary rounded-lg px-24 py-12 font-medium hover-scale"
            @click="goRecharge"
          >
            立即充值
          </view>
          <text class="text-base text-white">{{
            cardStore.cardInfo?.status_text || "加载中"
          }}</text>
        </view>
      </view>

      <!-- 常用功能 -->
      <view class="card rounded-xl shadow-sm hover-shadow">
        <text class="text-xl font-bold text-primary px-24 py-20">常用功能</text>
        <view class="divider mx-24"></view>
        <view class="flex justify-around px-24 py-24">
          <view
            class="flex-center flex-col items-center hover-scale"
            @click="goRecord"
          >
            <image
              src="/static/icons/functionIcon/交易记录.png"
              class="icon-add w-16 h-16 mb-8"
              mode="aspectFit"
            ></image>
            <text class="text-sm text-regular">交易记录</text>
          </view>
          <view class="flex-center flex-col items-center hover-scale">
            <image
              src="/static/icons/functionIcon/付款码.png"
              class="icon-add w-16 h-16 mb-8"
              mode="aspectFit"
            ></image>
            <text class="text-sm text-regular">付款码</text>
          </view>
          <view
            class="flex-center flex-col items-center hover-scale"
            @click="handleReportLoss"
          >
            <image
              src="/static/icons/functionIcon/挂失卡.png"
              class="icon-add w-16 h-16 mb-8"
              mode="aspectFit"
            ></image>
            <text class="text-sm text-regular">挂失卡</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 消费统计 -->
    <view v-else-if="activeTab === 1" class="px-24 py-16">
      <view class="card rounded-xl shadow-sm hover-shadow">
        <text class="text-xl font-bold text-primary px-24 py-20">本月消费</text>
        <view class="divider mx-24"></view>
        <view class="px-24 py-16">
          <view class="flex-between stat-item py-16 border-bottom border-light">
            <text class="text-base text-regular">总支出</text>
            <text class="text-xl font-bold text-primary"
              >¥{{ cardStore.monthStatistics?.total || "0.00" }}</text
            >
          </view>
          <view class="flex-between stat-item py-16 border-bottom border-light">
            <text class="text-base text-regular">食堂消费</text>
            <text class="text-lg text-regular"
              >¥{{ cardStore.monthStatistics?.canteen || "0.00" }}</text
            >
          </view>
          <view class="flex-between stat-item py-16">
            <text class="text-base text-regular">超市消费</text>
            <text class="text-lg text-regular"
              >¥{{ cardStore.monthStatistics?.supermarket || "0.00" }}</text
            >
          </view>
        </view>

        <empty
          v-if="
            !cardStore.monthStatistics || cardStore.monthStatistics.total == 0
          "
          content="本月暂无消费"
          class="py-32"
        />
      </view>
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
  padding-bottom: $spacing-96;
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
  min-width: 50%;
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

.card-main {
  background: linear-gradient(135deg, $primary 0%, $accent-blue 100%);
  color: $text-white;
  transition: all $transition-base;
}

.card {
  background: $bg-white;
  transition: all $transition-base;
}

.divider {
  height: $border-width;
  background-color: $border-light;
  margin: $spacing-16 0;
}

.btn-small {
  transition: all $transition-base;
}

.btn-small:active {
  transform: scale(0.98);
}
</style>
