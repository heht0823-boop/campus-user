<template>
  <view class="life-goods-confirm-page">
    <view class="life-goods-confirm-page__card">
      <view class="life-goods-confirm-page__title">确认购买</view>
      <view class="life-goods-confirm-page__desc"
        >请确认订单信息，提交后联系卖家交易</view
      >
    </view>

    <view class="life-goods-confirm-page__card">
      <view class="life-goods-confirm-page__content"
        >商品：{{ data.title }}</view
      >
      <view class="life-goods-confirm-page__desc">类型：{{ data.type }}</view>
      <view class="life-goods-confirm-page__desc">价格：¥{{ data.price }}</view>
      <view class="life-goods-confirm-page__desc"
        >地点：{{ data.location }}</view
      >
    </view>

    <view class="life-goods-confirm-page__card">
      <view class="life-goods-confirm-page__title">我的联系方式</view>
      <input
        class="life-goods-confirm-page__input"
        v-model="myContact"
        placeholder="请输入手机号"
      />
    </view>

    <view class="life-goods-confirm-page__fixed-bottom">
      <button class="life-goods-confirm-page__btn" @click="submit">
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

.life-goods-confirm-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding-bottom: 120rpx;

  &__card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    padding: $spacing-24;
    margin: $spacing-16 $spacing-24;
    box-shadow: $shadow-sm;
  }

  &__title {
    font-size: $font-size-lg;
    font-weight: $font-weight-medium;
    color: $text-primary;
    margin-bottom: $spacing-20;
  }

  &__desc {
    font-size: $font-size-sm;
    color: $text-secondary;
    margin-top: $spacing-12;
  }

  &__content {
    font-size: $font-size-base;
    color: $text-primary;
  }

  &__input {
    width: 100%;
    padding: $spacing-16;
    border: $border-width solid $border-light;
    border-radius: $border-radius-md;
    font-size: $font-size-base;
    color: $text-primary;
    background-color: $bg-page;
  }

  &__fixed-bottom {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    padding: $spacing-16;
    background: $bg-white;
    box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);
  }

  &__btn {
    width: 100%;
    background-color: $primary;
    color: $text-white;
    border-radius: $border-radius-lg;
    padding: $spacing-20;
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    border: none;
    transition: $transition-base;

    &:active {
      opacity: 0.9;
    }

    &:disabled {
      opacity: 0.6;
    }
  }
}
</style>
