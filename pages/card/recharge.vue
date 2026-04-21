<template>
  <view class="bg-page">
    <!-- 加载状态 -->
    <view v-if="cardStore.isLoading" class="flex-center">
      <text class="text-secondary text-base">加载中...</text>
    </view>

    <view v-else class="p-24">
      <view class="bg-white rounded-lg shadow-sm p-24 mb-24">
        <text class="text-base font-medium text-primary">当前余额</text>
        <view class="my-20"></view>
        <text class="font-bold text-primary"
          >¥{{ cardStore.cardInfo?.balance || "0.00" }}</text
        >
      </view>

      <view class="bg-white rounded-lg shadow-sm p-24 mb-24">
        <text class="text-base font-medium text-primary">充值金额</text>
        <view class="my-20"></view>
        <view class="flex flex-wrap">
          <view
            class="flex-1 m-8 p-16 rounded-md text-secondary text-center text-base"
            :class=""
            v-for="item in moneyList"
            :key="item"
            @click="selectMoney = item"
          >
            ¥{{ item }}
          </view>
        </view>
      </view>

      <view class="bg-white rounded-lg shadow-sm p-24 mb-24">
        <text class="text-base font-medium text-primary">支付方式</text>
        <view class="my-20"></view>
        <view class="flex py-8">
          <image
            class="mr-16"
            src="/static/icons/wechat.png"
            mode="widthFix"
          ></image>
          <text class="text-base text-primary">微信支付</text>
        </view>
      </view>

      <view class="p-32">
        <view
          class="bg-primary text-white rounded-lg p-20 text-center text-base font-medium"
          @click="toPay"
          :class=""
          :disabled="cardStore.isLoading"
          >确认充值 ¥{{ selectMoney }}</view
        >
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useCardStore } from "@/store/card";

// 校园卡 store
const cardStore = useCardStore();

const moneyList = ref([10, 20, 50, 100, 200, 500]);
const selectMoney = ref(50);

const toPay = async () => {
  try {
    await cardStore.recharge({ amount: selectMoney.value });
    uni.showToast({
      title: "充值成功",
      icon: "success",
    });
    setTimeout(() => {
      uni.navigateBack();
    }, 1500);
  } catch (error) {
    uni.showToast({
      title: "充值失败",
      icon: "none",
    });
  }
};

// 页面加载时获取数据
onMounted(async () => {
  try {
    await cardStore.fetchCardInfo();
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

  flex: 1 1 33.333%;
}

.m-8 {
  margin: $spacing-8;
}

.-mx-8 {
  margin-left: -$spacing-8;
  margin-right: -$spacing-8;
}

  padding: 100rpx 0;
}

.py-8 {
  padding: $spacing-8 0;
}

  height: 1rpx;
}

.my-20 {
  margin-top: $spacing-20;
  margin-bottom: $spacing-20;
}

  width: 40rpx;
}

  height: 40rpx;
}

.mr-16 {
  margin-right: $spacing-16;
}

  font-size: 40rpx;
}

  opacity: 0.6;
}

/* 交互样式 */
  transition: $transition-base;
}

  opacity: 0.8;
}

</style>
