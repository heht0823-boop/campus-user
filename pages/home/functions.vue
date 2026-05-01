<template>
  <view class="page-container functions-page">
    <view class="page-header">
      <AppHeader title="全部功能" show-back />
    </view>

    <view class="page-body functions-page__body">
      <view
        v-for="group in featureGroups"
        :key="group.title"
        class="functions-page__group"
      >
        <view class="functions-page__group-head flex-between">
          <text>{{ group.title }}</text>
          <text>{{ group.items.length }} 项</text>
        </view>
        <view class="functions-page__grid">
          <view
            v-for="item in group.items"
            :key="item.path"
            class="functions-page__item flex-col-center"
            @tap="go(item.path)"
          >
            <IconBox class="functions-page__icon" :src="item.icon" />
            <text>{{ item.text }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import AppHeader from "@/components/AppHeader.vue";
import IconBox from "@/components/IconBox.vue";
import { featureGroups } from "@/utils/featureRegistry";

function go(path) {
  const tabPages = ["/pages/home/index", "/pages/education/index", "/pages/life/index", "/pages/mine/index"];
  if (tabPages.includes(path)) {
    uni.switchTab({ url: path });
    return;
  }
  uni.navigateTo({ url: path });
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.functions-page {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-64;
  }

  &__group {
    margin-bottom: $spacing-40;
  }

  &__group-head {
    margin-bottom: $spacing-24;
  }

  &__group-head text:first-child {
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    font-weight: $font-weight-medium;
  }

  &__group-head text:last-child {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: $spacing-28 $spacing-16;
    padding: $spacing-32 $spacing-16;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 14rpx 40rpx rgba(42, 78, 148, 0.08);
  }

  &__item {
    min-width: 0;
    height: 152rpx;
    color: $text-primary;
    font-size: $font-size-xs-rpx;
  }

  &__icon {
    width: 88rpx;
    height: 88rpx;
    margin-bottom: $spacing-12;
    background: transparent;
  }

  &__icon :deep(.icon-box__image) {
    width: 48rpx;
    height: 48rpx;
  }
}
</style>
