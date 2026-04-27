<template>
  <view class="page-container publish-lost">
    <view class="page-header">
      <AppHeader title="失物招领" show-back />
    </view>
    <view class="page-body publish-lost__body">
      <view class="publish-lost__seg flex-between">
        <text :class="{ 'publish-lost__active': form.lostType === 2 }" @tap="form.lostType = 2">捡到物品</text>
        <text :class="{ 'publish-lost__active': form.lostType === 1 }" @tap="form.lostType = 1">丢失物品</text>
      </view>
      <view class="publish-lost__field">
        <text>物品名称</text>
        <input v-model="form.name" placeholder="例如：蓝色帆布包" />
      </view>
      <view class="publish-lost__field">
        <text>地点</text>
        <input v-model="form.location" placeholder="例如：图书馆二楼阅览室" />
      </view>
      <view class="publish-lost__field">
        <text>时间</text>
        <input v-model="form.lostTime" placeholder="请选择时间" />
      </view>
      <PhotoSlots />
      <view class="publish-lost__field">
        <text>详细描述</text>
        <textarea v-model="form.content" placeholder="请详细描述物品特征、包含内容等，方便失主确认..." />
      </view>
      <view class="publish-lost__field">
        <text>备注</text>
        <input v-model="form.remark" placeholder="有什么需要注意的" />
      </view>
      <button class="publish-lost__button" @tap="submit">立即发布</button>
    </view>
  </view>
</template>

<script setup>
import { reactive } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import PhotoSlots from "@/components/PhotoSlots.vue";
import { useBusinessStore } from "@/store/business";

const businessStore = useBusinessStore();
const form = reactive({ lostType: 2, name: "", location: "", lostTime: "", content: "", remark: "" });

async function submit() {
  if (!form.name || !form.location || !form.lostTime || !form.content) {
    uni.showToast({ title: "请完整填写失物信息", icon: "none" });
    return;
  }
  try {
    await businessStore.createLostFound({ ...form, imageList: [] });
    uni.showToast({ title: "发布成功", icon: "none" });
    uni.navigateBack({ delta: 1 });
  } catch (error) {}
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.publish-lost {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-56;
  }

  &__seg {
    height: 88rpx;
    margin-bottom: $spacing-32;
    padding: $spacing-8;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__seg text {
    width: 50%;
    height: 72rpx;
    border-radius: $radius-lg;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 72rpx;
    text-align: center;
  }

  &__active {
    background: $primary_container !important;
    color: $on_primary !important;
  }

  &__field {
    margin-bottom: $spacing-28;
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

  &__button {
    height: 104rpx;
    margin-top: $spacing-32;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-base-rpx;
  }
}
</style>
