<template>
  <view class="min-h-screen bg-page">
    <!-- 顶部标签栏 -->
    <view class="flex bg-white border-b border-light sticky top-0 z-10">
      <view
        v-for="(item, index) in tabs"
        :key="index"
        class="flex-1 flex flex-col items-center py-24 pb-20 relative"
        :class="activeTab === index ? 'text-primary font-medium' : ''"
        @click="switchTab(index)"
      >
        <text class="text-base text-regular">{{ item }}</text>
        <view
          v-if="activeTab === index"
          class="w-40 h-6 bg-primary rounded-full absolute bottom-0 left-1/2 transform -translate-x-1/2"
        ></view>
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="cardStore.isLoading" class="flex-center py-120">
      <text class="text-secondary text-base">加载中...</text>
    </view>

    <!-- 卡片信息 -->
    <view v-else-if="activeTab === 0" class="p-32 px-24">
      <!-- 校园卡信息卡片 -->
      <view class="bg-white rounded-lg shadow-sm mb-32 overflow-hidden">
        <view
          class="flex justify-between items-center p-24 px-32 bg-gradient-to-r from-primary to-accent-blue"
        >
          <text class="text-lg font-bold text-white">校园卡</text>
          <text class="text-sm text-white bg-white-20 px-16 py-8 rounded-xl">{{
            cardStore.cardInfo?.status_text || "正常"
          }}</text>
        </view>
        <view class="p-32">
          <view class="flex justify-between items-center py-20">
            <text class="text-base text-secondary">卡号</text>
            <text class="text-base text-primary font-medium">{{
              cardStore.cardInfo?.cardNo || "加载中..."
            }}</text>
          </view>
          <view class="h-px bg-light"></view>
          <view class="flex justify-between items-center py-20">
            <text class="text-base text-secondary">余额</text>
            <text class="text-xl font-bold text-primary"
              >¥{{ cardStore.cardInfo?.balance || "0.00" }}</text
            >
          </view>
        </view>
        <view class="p-24 px-32 border-t border-light flex justify-end">
          <view
            class="px-40 py-16 bg-primary text-white rounded-md text-base font-medium"
            @click="goRecharge"
          >
            立即充值
          </view>
        </view>
      </view>

      <!-- 常用功能 -->
      <view class="bg-white rounded-lg shadow-sm p-32 mb-32">
        <text class="text-lg font-bold text-primary mb-32 block">常用功能</text>
        <view class="flex flex-wrap gap-24">
          <view
            class="flex-0 flex-1-third flex flex-col items-center p-24 bg-page rounded-md transition"
            @click="goRecord"
          >
            <view
              class="w-96 h-96 flex items-center justify-center mb-16 bg-light rounded-lg shadow-sm"
            >
              <image
                src="/static/icons/functionIcon/交易记录.png"
                class="w-56 h-56 border border-light rounded-md bg-page"
                mode="aspectFit"
              ></image>
            </view>
            <text class="text-sm text-regular">交易记录</text>
          </view>
          <view
            class="flex-0 flex-1-third flex flex-col items-center p-24 bg-page rounded-md transition"
            @click="goQRCode"
          >
            <view
              class="w-96 h-96 flex items-center justify-center mb-16 bg-light rounded-lg shadow-sm"
            >
              <image
                src="/static/icons/functionIcon/付款码.png"
                class="w-56 h-56 border border-light rounded-md bg-page"
                mode="aspectFit"
              ></image>
            </view>
            <text class="text-sm text-regular">付款码</text>
          </view>
          <view
            class="flex-0 flex-1-third flex flex-col items-center p-24 bg-page rounded-md transition"
            @click="handleReportLoss"
          >
            <view
              class="w-96 h-96 flex items-center justify-center mb-16 bg-light rounded-lg shadow-sm"
            >
              <image
                src="/static/icons/functionIcon/挂失卡.png"
                class="w-56 h-56 border border-light rounded-md bg-page"
                mode="aspectFit"
              ></image>
            </view>
            <text class="text-sm text-regular">挂失卡</text>
          </view>
          <view
            class="flex-0 flex-1-third flex flex-col items-center p-24 bg-page rounded-md transition"
            @click="goUnLoss"
          >
            <view
              class="w-96 h-96 flex items-center justify-center mb-16 bg-light rounded-lg shadow-sm"
            >
              <image
                src="/static/icons/functionIcon/解挂.png"
                class="w-56 h-56 border border-light rounded-md bg-page"
                mode="aspectFit"
              ></image>
            </view>
            <text class="text-sm text-regular">解除挂失</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 消费统计 -->
    <view v-else-if="activeTab === 1" class="p-32 px-24">
      <view class="bg-white rounded-lg shadow-sm p-32 mb-32">
        <text class="text-lg font-bold text-primary mb-32 block"
          >{{ cardStore.monthStatistics?.year || new Date().getFullYear() }}年{{
            cardStore.monthStatistics?.month || new Date().getMonth() + 1
          }}月消费统计</text
        >
        <view class="flex flex-col gap-24">
          <view
            class="flex justify-between items-center p-24 bg-page rounded-md"
          >
            <view class="flex-1 flex flex-col gap-8">
              <text class="text-base text-secondary">总消费</text>
              <text class="text-lg font-bold text-primary">
                ¥{{ cardStore.monthStatistics?.totalCost || "0.00" }}
              </text>
            </view>
            <view
              class="text-48 w-80 h-80 flex items-center justify-center bg-white rounded-full shadow-sm"
              >💰</view
            >
          </view>
          <view
            class="flex justify-between items-center p-24 bg-page rounded-md"
          >
            <view class="flex-1 flex flex-col gap-8">
              <text class="text-base text-secondary">食堂消费</text>
              <text class="text-lg font-bold text-primary">
                ¥{{ cardStore.monthStatistics?.eatCost || "0.00" }}
              </text>
            </view>
            <view
              class="text-48 w-80 h-80 flex items-center justify-center bg-white rounded-full shadow-sm"
              >🍽️</view
            >
          </view>
          <view
            class="flex justify-between items-center p-24 bg-page rounded-md"
          >
            <view class="flex-1 flex flex-col gap-8">
              <text class="text-base text-secondary">超市消费</text>
              <text class="text-lg font-bold text-primary">
                ¥{{ cardStore.monthStatistics?.marketCost || "0.00" }}
              </text>
            </view>
            <view
              class="text-48 w-80 h-80 flex items-center justify-center bg-white rounded-full shadow-sm"
              >🛒</view
            >
          </view>
          <view
            class="flex justify-between items-center p-24 bg-page rounded-md"
          >
            <view class="flex-1 flex flex-col gap-8">
              <text class="text-base text-secondary">其他消费</text>
              <text class="text-lg font-bold text-primary">
                ¥{{ cardStore.monthStatistics?.otherCost || "0.00" }}
              </text>
            </view>
            <view
              class="text-48 w-80 h-80 flex items-center justify-center bg-white rounded-full shadow-sm"
              >�</view
            >
          </view>
        </view>

        <!-- 最近消费记录 -->
        <view class="mt-24">
          <text class="text-lg font-bold text-primary mb-32 block"
            >最近消费记录</text
          >
          <view
            v-if="
              cardStore.monthStatistics?.records &&
              cardStore.monthStatistics.records.length > 0
            "
          >
            <view
              class="bg-white rounded-lg shadow-sm p-24 mb-16 transition"
              v-for="(item, index) in cardStore.monthStatistics.records"
              :key="item.id || index"
            >
              <view class="flex items-center">
                <view
                  class="w-56 h-56 rounded-xl bg-light flex items-center justify-center mr-16"
                  :class="item.amount > 0 ? 'bg-primary-10' : ''"
                >
                  <image
                    :src="
                      item.amount > 0
                        ? '/static/icons/income.png'
                        : '/static/icons/expense.png'
                    "
                    class="w-32 h-32"
                    mode="aspectFit"
                  ></image>
                </view>
                <view class="flex-1">
                  <text class="text-base text-primary font-medium mb-8">{{
                    item.title
                  }}</text>
                  <view class="text-sm text-secondary">{{ item.time }}</view>
                </view>
                <text
                  class="text-lg font-bold text-primary min-w-120 text-right"
                  :class="{
                    'text-primary': item.amount > 0,
                  }"
                >
                  {{ item.amount > 0 ? "+" : "-" }}¥{{ item.amount }}
                </text>
              </view>
            </view>
          </view>
          <empty v-else content="暂无消费记录" class="mt-48" />
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import empty from "@/components/empty.vue";
import { useCardStore } from "@/store/card";

const tabs = ref(["卡片信息", "消费统计"]);
const activeTab = ref(0);

const cardStore = useCardStore();

const switchTab = (index) => {
  activeTab.value = index;
};

const goRecharge = () => {
  uni.navigateTo({ url: "/pages/card/recharge" });
};

const goRecord = () => {
  uni.navigateTo({ url: "/pages/card/record" });
};

const goQRCode = () => {
  uni.navigateTo({ url: "/pages/card/qrcode" });
};

const handleReportLoss = () => {
  uni.navigateTo({ url: "/pages/card/loss" });
};

const goUnLoss = () => {
  uni.navigateTo({ url: "/pages/card/unloss" });
};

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
@import "@/styles/variables.scss";

/* 页面个性化样式 */
.min-h-screen {
  min-height: 100vh;
}

.flex-0 {
  flex: 0 0 auto;
}

.flex-1-third {
  flex: 0 0 33.333%;
}

.w-96 {
  width: 96rpx;
}

.h-96 {
  height: 96rpx;
}

.mb-16 {
  margin-bottom: $spacing-16;
}

.w-56 {
  width: 56rpx;
}

.h-56 {
  height: 56rpx;
}

.w-32 {
  width: 32rpx;
}

.h-32 {
  height: 32rpx;
}

.min-w-120 {
  min-width: 120rpx;
}

.mt-48 {
  margin-top: $spacing-48;
}

.text-48 {
  font-size: 48rpx;
}

.w-80 {
  width: 80rpx;
}

.h-80 {
  height: 80rpx;
}

.bg-gradient-to-r {
  background: linear-gradient(135deg, $primary 0%, $accent-blue 100%);
}

.from-primary {
  --tw-gradient-from: #{$primary};
}

.to-accent-blue {
  --tw-gradient-to: #{$accent-blue};
}

.bg-primary-10 {
  background-color: rgba($primary, 0.1);
}

.bg-white-20 {
  background-color: rgba(255, 255, 255, 0.2);
}

.h-px {
  height: 1rpx;
}

/* 交互样式 */
.transition {
  transition: $transition-base;
}

.transition:active {
  transform: scale(0.98);
  background-color: $bg-light;
}
</style>
