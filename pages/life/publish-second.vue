<template>
  <view class="page-container publish-second">
    <view class="page-header">
      <AppHeader title="发布二手" show-back>
        <template #right>
          <image class="publish-second__search" src="/static/icons/search.png" mode="aspectFit" />
        </template>
      </AppHeader>
    </view>
    <view class="page-body publish-second__body">
      <text class="publish-second__title">闲置转让</text>
      <text class="publish-second__desc">让每一件物品在校园内开启新旅程</text>
      <PhotoSlots />
      <view class="publish-second__field">
        <text>商品名称*</text>
        <input v-model="form.name" placeholder="例如：九成新 iPad Pro 11寸" />
      </view>
      <view class="publish-second__row flex-between">
        <view class="publish-second__field publish-second__half">
          <text>期望价格 (¥)*</text>
          <input v-model="form.price" type="digit" placeholder="0.00" />
        </view>
        <view class="publish-second__field publish-second__half">
          <text>交易地点*</text>
          <input v-model="form.location" placeholder="如：西区食堂" />
        </view>
      </view>
      <view class="publish-second__field">
        <text>商品分类*</text>
        <input v-model="form.secondCategory" placeholder="如：数码、教材、生活用品" />
      </view>
      <view class="publish-second__field">
        <text>详细描述*</text>
        <textarea v-model="form.description" placeholder="描述一下宝贝的购入时间、成色、规格等..." />
      </view>
      <button class="publish-second__button" @tap="submit">立即发布</button>
    </view>
  </view>
</template>

<script setup>
import { reactive } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import PhotoSlots from "@/components/PhotoSlots.vue";
import { useBusinessStore } from "@/store/business";

const businessStore = useBusinessStore();
const form = reactive({ name: "", price: "", location: "", description: "", secondCategory: "" });

async function submit() {
  if (!form.name || !form.price || !form.location || !form.description || !form.secondCategory) {
    uni.showToast({ title: "请完整填写商品信息", icon: "none" });
    return;
  }
  try {
    await businessStore.createSecondHand({ ...form, price: Number(form.price), imageList: [] });
    uni.showToast({ title: "发布成功", icon: "none" });
    uni.navigateBack({ delta: 1 });
  } catch (error) {}
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.publish-second {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-56;
  }

  &__search {
    width: 40rpx;
    height: 40rpx;
  }

  &__title {
    display: block;
    color: $text-primary;
    font-size: $font-size-4xl-rpx;
  }

  &__desc {
    display: block;
    margin: $spacing-16 0 $spacing-48;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__field {
    margin-bottom: $spacing-32;
  }

  &__field text {
    display: block;
    margin-bottom: $spacing-12;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__field input,
  &__field textarea {
    width: 100%;
    padding: 0 $spacing-28;
    border-radius: $radius-lg;
    background: $surface_container_high;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__field input {
    height: 88rpx;
  }

  &__field textarea {
    height: 220rpx;
    padding-top: $spacing-24;
  }

  &__half {
    width: 48%;
  }

  &__button {
    height: 104rpx;
    margin-top: $spacing-48;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-base-rpx;
  }
}
</style>
