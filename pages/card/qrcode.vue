<template>
  <view class="bg-page">
    <!-- 加载状态 -->
    <view v-if="isLoading" class="flex-center text-secondary">
      <text class="text-base">加载中...</text>
    </view>

    <!-- 付款码内容 -->
    <view v-else class="p-32">
      <!-- 二维码区域 -->
      <view class="flex flex-col mb-32">
        <view
          class="rounded-lg bg-primary flex-center shadow-sm mb-24"
        >
          <image
            v-if="qrCodeSrc"
            :src="qrCodeSrc"
            class="bg-white p-20 rounded-md"
            mode="aspectFill"
          ></image>
          <text v-else class="text-xl font-bold text-white">付款码</text>
        </view>
        <text class="text-base text-secondary">向商家出示此二维码完成支付</text>
      </view>

      <!-- 卡片信息 -->
      <view class="bg-white rounded-lg shadow-sm p-24 mb-32">
        <view
          class="flex-between py-16"
        >
          <text class="text-base text-secondary">校园卡号</text>
          <text class="text-base text-primary font-medium">{{
            cardNumber
          }}</text>
        </view>
        <view class="flex-between py-16">
          <text class="text-base text-secondary">当前余额</text>
          <text class="text-xl font-bold text-primary">¥{{ balance }}</text>
        </view>
      </view>

      <!-- 操作按钮 -->
      <view class="flex flex-col mb-32">
        <view
          class="bg-primary text-white rounded-lg p-24 text-center text-base font-medium mb-16"
          @click="refreshQRCode"
        >
          刷新二维码
        </view>
        <view
          class="bg-white text-primary border rounded-lg p-24 text-center text-base font-medium"
          @click="goToRecharge"
        >
          立即充值
        </view>
      </view>

      <!-- 温馨提示 -->
      <view class="bg-white rounded-lg shadow-sm p-24">
        <text class="text-base font-bold text-primary mb-16">温馨提示</text>
        <text class="text-sm text-regular mb-12">1. 二维码每 60 秒自动刷新一次</text>
        <text class="text-sm text-regular mb-12">2. 请在光线充足的环境下出示二维码</text>
        <text class="text-sm text-regular">3. 二维码仅限本人使用，请妥善保管</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useCardStore } from "@/store/card";

const cardStore = useCardStore();
const isLoading = ref(true);
const qrCodeSrc = ref("");

const cardInfo = computed(() => {
  return cardStore.cardInfo || {};
});

const cardNumber = computed(() => {
  return cardInfo.value.cardNo || "加载中...";
});

const balance = computed(() => {
  return cardInfo.value.balance || "0.00";
});

const generateQRCode = () => {
  // 使用Uniapp内置的二维码生成API
  const qrContent = cardNumber.value;
  uni.makeQRCode({
    text: qrContent,
    width: 300,
    height: 300,
    success: (res) => {
      qrCodeSrc.value = res.tempFilePath;
    },
    fail: (err) => {
      console.error("生成二维码失败:", err);
      // 生成失败时使用默认图片或文本
      qrCodeSrc.value = "";
    },
  });
};

const refreshQRCode = async () => {
  isLoading.value = true;
  try {
    await cardStore.refreshQRCode();
    generateQRCode();
    uni.showToast({
      title: "二维码已刷新",
      icon: "success",
    });
  } catch (error) {
    console.error("刷新二维码失败:", error);
    uni.showToast({
      title: "刷新失败",
      icon: "none",
    });
  } finally {
    isLoading.value = false;
  }
};

const goToRecharge = () => {
  uni.navigateTo({ url: "/pages/card/recharge" });
};

onMounted(async () => {
  try {
    await cardStore.fetchCardInfo();
    generateQRCode();
  } catch (error) {
    console.error("获取卡片信息失败:", error);
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped>

@import "@/styles/variables.scss";

/* 页面个性化样式 */
  min-height: 100vh;
}

  height: 400rpx;
}

  width: 400rpx;
}

  height: 400rpx;
}

  width: 300rpx;
}

  height: 300rpx;
}

.mb-24 {
  margin-bottom: $spacing-24;
}

.mb-32 {
  margin-bottom: $spacing-32;
}

.mb-16 {
  margin-bottom: $spacing-16;
}

.mb-12 {
  margin-bottom: $spacing-12;
}

  padding: $spacing-48 0;
}

.py-16 {
  padding: $spacing-16 0;
}

.p-20 {
  padding: 20rpx;
}

  opacity: 0.8;
}

/* 交互样式 */
  transition: $transition-base;
}

  opacity: 0.9;
}

  background-color: $bg-gray;
}

</style>
