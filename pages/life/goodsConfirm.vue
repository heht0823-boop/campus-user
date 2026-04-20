<template>
  <view class="min-h-screen bg-page pb-120">
    <view class="bg-white rounded-lg p-24 m-16 mx-24 shadow-sm">
      <view class="text-lg font-medium text-primary mb-20">确认购买</view>
      <view class="text-sm text-secondary"
        >请确认订单信息，提交后联系卖家交易</view
      >
    </view>

    <view class="bg-white rounded-lg p-24 m-16 mx-24 shadow-sm">
      <view class="text-base text-primary">商品：{{ data.title }}</view>
      <view class="text-sm text-secondary mt-12">类型：{{ data.type }}</view>
      <view class="text-sm text-secondary mt-12">价格：¥{{ data.price }}</view>
      <view class="text-sm text-secondary mt-12"
        >地点：{{ data.location }}</view
      >
    </view>

    <view class="bg-white rounded-lg p-24 m-16 mx-24 shadow-sm">
      <view class="text-lg font-medium text-primary mb-20">我的联系方式</view>
      <input class="input" v-model="myContact" placeholder="请输入手机号" />
    </view>

    <view
      class="fixed left-0 right-0 bottom-0 p-16 bg-white border-t border-light shadow-sm"
    >
      <button class="btn btn-primary btn-lg w-full" @click="submit">
        确认购买
      </button>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useSecondhandStore } from "@/store/secondhand";

const secondhandStore = useSecondhandStore();
const data = ref({});
const myContact = ref("");
const isLoading = ref(false);

onMounted(async () => {
  const pages = getCurrentPages();
  const currentPage = pages[pages.length - 1];
  const { id } = currentPage.options;
  if (id) {
    isLoading.value = true;
    try {
      await secondhandStore.fetchSecondhandDetail(id);
      data.value = secondhandStore.secondhandDetail || {};
    } catch (error) {
      console.error("获取商品详情失败:", error);
      uni.showToast({ title: "获取商品详情失败", icon: "none" });
    } finally {
      isLoading.value = false;
    }
  }
});

const submit = async () => {
  if (!myContact.value) {
    uni.showToast({ title: "请输入联系方式", icon: "none" });
    return;
  }

  isLoading.value = true;
  try {
    await secondhandStore.buy({
      id: data.value.id,
      contact: myContact.value,
    });
    uni.showToast({ title: "购买成功", icon: "success" });
    setTimeout(() => uni.navigateBack(), 1500);
  } catch (error) {
    console.error("购买失败:", error);
    uni.showToast({ title: "购买失败", icon: "none" });
  } finally {
    isLoading.value = false;
  }
};
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

/* 页面个性化样式 */
.min-h-screen {
  min-height: 100vh;
}

.pb-120 {
  padding-bottom: 120rpx;
}

.border-t {
  border-top: $border-width solid $border-light;
}

.shadow-sm {
  box-shadow: $shadow-sm;
}
</style>
