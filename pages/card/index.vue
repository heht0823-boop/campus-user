<template>
  <view class="bg-page">
    <!-- 页面头部 -->
    <view class="flex-between px-24 py-16 bg-white">
      <view class="text-2xl text-primary font-medium">Academic Atelier</view>
      <image
        src="/static/icons/avatar.png"
        mode="aspectFit"
        class="rounded-full"
      />
    </view>

    <!-- 顶部标签栏 -->
    <view class="flex bg-white">
      <view
        v-for="(item, index) in tabs"
        :key="index"
        class="flex-1 flex-center py-24"
        :class=""
        @click="switchTab(index)"
      >
        <text class="text-base">{{ item }}</text>
        <view
          v-if="activeTab === index"
          class="bg-primary rounded-full"
        ></view>
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="cardStore.isLoading" class="flex-center">
      <text class="text-secondary text-base">加载中...</text>
    </view>

    <!-- 卡片信息 -->
    <view v-else-if="activeTab === 0" class="p-32 px-24">
      <!-- 校园卡信息卡片 -->
      <view
        class="bg-primary rounded-xl shadow-sm mb-32 overflow-hidden"
      >
        <view class="p-32">
          <view class="flex-between mb-32">
            <text class="text-xl font-medium text-white">Campus Pass</text>
            <text
              class="text-sm text-white px-16 py-8 rounded-xl"
              >{{ cardStore.cardInfo?.status_text || "正常" }}</text
            >
          </view>
          <view class="mb-24">
            <text class="text-3xl font-medium text-white mb-8"
              >¥{{ cardStore.cardInfo?.balance || "0.00" }}</text
            >
            <text class="text-sm text-white"
              >卡号: {{ cardStore.cardInfo?.cardNo || "加载中..." }}</text
            >
          </view>
          <view class="flex-between text-sm text-white">
            <text>Academic Atelier</text>
            <text>CHEN XIAO</text>
          </view>
        </view>
      </view>

      <!-- 常用功能 -->
      <view
        class="bg-white rounded-xl shadow-sm p-32 mb-32"
      >
        <text class="text-lg font-medium text-primary mb-32">常用功能</text>
        <view class="flex flex-wrap">
          <view
            class="flex-1 flex-center flex-col p-24 rounded-lg shadow-sm"
            @click="goRecord"
          >
            <view
              class="w-96 h-96 flex-center mb-16 bg-white rounded-xl"
            >
              <image
                src="/static/icons/functionIcon/交易记录.png"
                class="w-56 h-56"
                mode="aspectFit"
              ></image>
            </view>
            <text class="text-sm">交易记录</text>
          </view>
          <view
            class="flex-1 flex-center flex-col p-24 rounded-lg shadow-sm"
            @click="goQRCode"
          >
            <view
              class="w-96 h-96 flex-center mb-16 bg-white rounded-xl"
            >
              <image
                src="/static/icons/functionIcon/付款码.png"
                class="w-56 h-56"
                mode="aspectFit"
              ></image>
            </view>
            <text class="text-sm">付款码</text>
          </view>
          <view
            class="flex-1 flex-center flex-col p-24 rounded-lg shadow-sm"
            @click="handleReportLoss"
          >
            <view
              class="w-96 h-96 flex-center mb-16 bg-white rounded-xl"
            >
              <image
                src="/static/icons/functionIcon/挂失卡.png"
                class="w-56 h-56"
                mode="aspectFit"
              ></image>
            </view>
            <text class="text-sm">挂失卡</text>
          </view>
          <view
            class="flex-1 flex-center flex-col p-24 rounded-lg shadow-sm"
            @click="goUnLoss"
          >
            <view
              class="w-96 h-96 flex-center mb-16 bg-white rounded-xl"
            >
              <image
                src="/static/icons/functionIcon/解挂.png"
                class="w-56 h-56"
                mode="aspectFit"
              ></image>
            </view>
            <text class="text-sm">解除挂失</text>
          </view>
        </view>
        <view class="mt-32 flex-end">
          <view
            class="py-16 bg-primary text-white rounded-lg text-base font-medium shadow-sm"
            @click="goRecharge"
          >
            立即充值
          </view>
        </view>
      </view>
    </view>

    <!-- 消费统计 -->
    <view v-else-if="activeTab === 1" class="p-32 px-24">
      <view
        class="bg-white rounded-xl shadow-sm p-32 mb-32"
      >
        <text class="text-lg font-medium text-primary mb-32">
          {{ cardStore.monthStatistics?.year || new Date().getFullYear() }}年{{
            cardStore.monthStatistics?.month || new Date().getMonth() + 1
          }}月消费统计
        </text>

        <!-- 月度总支出 -->
        <view class="p-32 rounded-xl mb-32">
          <text class="text-sm text-secondary mb-8">本月支出</text>
          <text class="text-3xl font-medium text-primary">
            ¥{{ cardStore.monthStatistics?.totalCost || "0.00" }}
          </text>
        </view>

        <!-- 消费分类 -->
        <view class="flex flex-wrap mb-32">
          <view class="flex-1 p-24 rounded-xl">
            <text class="text-sm text-secondary mb-8">食堂消费</text>
            <text class="text-xl font-medium text-primary">
              ¥{{ cardStore.monthStatistics?.eatCost || "0.00" }}
            </text>
          </view>
          <view class="flex-1 p-24 rounded-xl">
            <text class="text-sm text-secondary mb-8">超市消费</text>
            <text class="text-xl font-medium text-primary">
              ¥{{ cardStore.monthStatistics?.marketCost || "0.00" }}
            </text>
          </view>
        </view>

        <!-- 最近消费记录 -->
        <view class="mt-24">
          <text class="text-lg font-medium text-primary mb-32">最近交易</text>
          <view
            v-if="
              cardStore.monthStatistics?.records &&
              cardStore.monthStatistics.records.length > 0
            "
          >
            <view
              class="rounded-xl p-24 mb-16"
              v-for="(item, index) in cardStore.monthStatistics.records"
              :key="item.id || index"
            >
              <view class="flex">
                <view
                  class="w-56 h-56 rounded-xl flex-center mr-16"
                  :class=""
                >
                  <image
                    :src="
                      item.amount > 0
                        ? '/static/icons/income.png'
                        : '/static/icons/expense.png'
                    "
                    class=""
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
                  class="text-lg font-medium text-right"
                  :class=""
                >
                  {{ item.amount > 0 ? "+" : "-" }}¥{{ Math.abs(item.amount) }}
                </text>
              </view>
            </view>
          </view>
          <empty v-else content="暂无消费记录" class="" />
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

<style scoped>

@import "@/styles/variables.scss";

/* 页面个性化样式 */
  min-height: 100vh;
}

.w-96 {
  width: 96rpx;
}

.h-96 {
  height: 96rpx;
}

.w-56 {
  width: 56rpx;
}

.h-56 {
  height: 56rpx;
}

  width: 32rpx;
}

  height: 32rpx;
}

  min-width: 120rpx;
}

  margin-top: $spacing-48;
}

.text-3xl {
}

/* 交互样式 */
  transition: $transition-base;
}

  transform: scale(0.98);
}

</style>
