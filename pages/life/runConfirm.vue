<template>
  <view class="life-run-confirm-page">
    <view class="life-run-confirm-page__card">
      <view class="life-run-confirm-page__title">确认接单</view>
      <view class="life-run-confirm-page__desc"
        >请确认接单信息，提交后将联系发布人</view
      >
    </view>

    <view class="life-run-confirm-page__card">
      <view class="life-run-confirm-page__content">任务：{{ data.title }}</view>
      <view class="life-run-confirm-page__desc">类型：{{ data.type }}</view>
      <view class="life-run-confirm-page__desc">酬金：¥{{ data.price }}</view>
      <view class="life-run-confirm-page__desc">地点：{{ data.location }}</view>
    </view>

    <view class="life-run-confirm-page__card">
      <view class="life-run-confirm-page__title">我的联系方式</view>
      <input
        class="life-run-confirm-page__input"
        v-model="myContact"
        placeholder="请输入手机号"
      />
    </view>

    <view class="life-run-confirm-page__fixed-bottom">
      <button class="life-run-confirm-page__btn" @click="submit">
        确认提交接单
      </button>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useErrandStore } from "@/store/errand";

const errandStore = useErrandStore();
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
      await errandStore.fetchErrandDetail(id);
      data.value = errandStore.errandDetail || {};
    } catch (error) {
      console.error("获取跑腿订单详情失败:", error);
      uni.showToast({ title: "获取订单详情失败", icon: "none" });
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
    await errandStore.accept({
      id: data.value.id,
      contact: myContact.value
    });
    uni.showToast({ title: "接单成功", icon: "success" });
    setTimeout(() => uni.navigateBack(), 1500);
  } catch (error) {
    console.error("接单失败:", error);
    uni.showToast({ title: "接单失败", icon: "none" });
  } finally {
    isLoading.value = false;
  }
};
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.life-run-confirm-page {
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
