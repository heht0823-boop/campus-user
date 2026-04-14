<template>
  <view class="min-h-screen bg-page pb-96">
    <!-- 顶部标签栏 -->
    <view
      class="flex border-b border-light bg-white shadow-sm sticky top-0 z-10"
    >
      <view
        v-for="(item, index) in tabs"
        :key="index"
        class="flex-1 flex-center py-20 text-base text-regular relative transition"
        :class="activeTab === index ? 'text-primary font-medium' : ''"
        @click="switchTab(index)"
      >
        {{ item }}
        <view
          v-if="activeTab === index"
          class="absolute bottom-0 left-half transform translate-x-negative-half w-40 h-4 bg-primary rounded-full"
        ></view>
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="cardStore.isLoading" class="flex-center py-64">
      <text class="text-secondary">加载中...</text>
    </view>

    <!-- 卡片信息 -->
    <view v-else-if="activeTab === 0" class="px-24 py-16">
      <view
        class="rounded-xl shadow-md hover-shadow mb-24 transition"
        style="
          background: linear-gradient(135deg, #64b5f6 0%, #90caf9 100%);
          color: #fff;
        "
      >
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
            class="bg-white text-primary rounded-lg px-24 py-12 font-medium hover-scale transition"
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
      <view class="bg-white rounded-xl shadow-sm hover-shadow transition">
        <text class="text-xl font-bold text-primary px-24 py-20">常用功能</text>
        <view class="h-border bg-border-light mx-24 my-16"></view>
        <view class="flex justify-around px-24 py-24">
          <view
            class="flex-center flex-col items-center hover-scale"
            @click="goRecord"
          >
            <image
              src="/static/icons/functionIcon/交易记录.png"
              class="w-32 h-32 mb-8"
              mode="aspectFit"
            ></image>
            <text class="text-sm text-regular">交易记录</text>
          </view>
          <view class="flex-center flex-col items-center hover-scale">
            <image
              src="/static/icons/functionIcon/付款码.png"
              class="w-32 h-32 mb-8"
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
              class="w-32 h-32 mb-8"
              mode="aspectFit"
            ></image>
            <text class="text-sm text-regular">挂失卡</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 消费统计 -->
    <view v-else-if="activeTab === 1" class="px-24 py-16">
      <view class="bg-white rounded-xl shadow-sm hover-shadow transition">
        <text class="text-xl font-bold text-primary px-24 py-20">本月消费</text>
        <view class="h-border bg-border-light mx-24 my-16"></view>
        <view class="px-24 py-16">
          <view class="flex-between py-16 border-b border-light">
            <text class="text-base text-regular">总支出</text>
            <text class="text-xl font-bold text-primary"
              >¥{{ cardStore.monthStatistics?.total || "0.00" }}</text
            >
          </view>
          <view class="flex-between py-16 border-b border-light">
            <text class="text-base text-regular">食堂消费</text>
            <text class="text-lg text-regular"
              >¥{{ cardStore.monthStatistics?.canteen || "0.00" }}</text
            >
          </view>
          <view class="flex-between py-16">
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

<style lang="scss">
/* 全局样式 */
</style>

<style scoped lang="scss">
@import "@/styles/variables.scss";

/* 页面个性化样式 */
.min-h-screen {
  min-height: 100vh;
}

.pb-96 {
  padding-bottom: $spacing-96;
}

.border-b {
  border-bottom: $border-width solid $border-light;
}

.border-light {
  border-color: $border-light;
}

.sticky {
  position: sticky;
}

.top-0 {
  top: 0;
}

.z-10 {
  z-index: 10;
}

.py-20 {
  padding-top: $spacing-20;
  padding-bottom: $spacing-20;
}

.text-base {
  font-size: $font-size-base;
}

.text-regular {
  color: $text-regular;
}

.text-primary {
  color: $text-primary;
}

.font-medium {
  font-weight: $font-weight-medium;
}

.absolute {
  position: absolute;
}

.bottom-0 {
  bottom: 0;
}

.left-half {
  left: 50%;
}

.transform {
  transform: translateX(-50%);
}

.translate-x-negative-half {
  transform: translateX(-50%);
}

.w-40 {
  width: 40rpx;
}

.h-4 {
  height: 4rpx;
}

.bg-primary {
  background-color: $primary;
}

.rounded-full {
  border-radius: 50%;
}

.py-64 {
  padding-top: $spacing-64;
  padding-bottom: $spacing-64;
}

.text-secondary {
  color: $text-secondary;
}

.px-24 {
  padding-left: $spacing-24;
  padding-right: $spacing-24;
}

.py-16 {
  padding-top: $spacing-16;
  padding-bottom: $spacing-16;
}

.mb-24 {
  margin-bottom: $spacing-24;
}

.text-lg {
  font-size: $font-size-lg;
}

.text-white {
  color: $text-white;
}

.text-3xl {
  font-size: $font-size-2xl;
}

.font-bold {
  font-weight: $font-weight-bold;
}

.pb-24 {
  padding-bottom: $spacing-24;
}

.px-24 {
  padding-left: $spacing-24;
  padding-right: $spacing-24;
}

.py-12 {
  padding-top: $spacing-12;
  padding-bottom: $spacing-12;
}

.rounded-lg {
  border-radius: $border-radius-lg;
}

.text-xl {
  font-size: $font-size-xl;
}

.h-border {
  height: $border-width;
}

.bg-border-light {
  background-color: $border-light;
}

.mx-24 {
  margin-left: $spacing-24;
  margin-right: $spacing-24;
}

.my-16 {
  margin-top: $spacing-16;
  margin-bottom: $spacing-16;
}

.justify-around {
  justify-content: space-around;
}

.py-24 {
  padding-top: $spacing-24;
  padding-bottom: $spacing-24;
}

.w-32 {
  width: 32rpx;
}

.h-32 {
  height: 32rpx;
}

.mb-8 {
  margin-bottom: $spacing-8;
}

.text-sm {
  font-size: $font-size-sm;
}

.border-b {
  border-bottom: $border-width solid $border-light;
}

.py-32 {
  padding-top: $spacing-32;
  padding-bottom: $spacing-32;
}
</style>
