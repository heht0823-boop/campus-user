<template>
  <view class="photo-slots">
    <view class="photo-slots__head flex-between">
      <text>图片上传</text>
      <text>0 / 3</text>
    </view>
    <view class="photo-slots__list flex-between">
      <view v-for="index in 3" :key="index" class="photo-slots__slot flex-col-center">
        <text class="photo-slots__icon">+</text>
        <text v-if="index === 1">添加照片</text>
      </view>
    </view>
  </view>
</template>

<script setup>
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.photo-slots {
  margin-bottom: $spacing-32;

  &__head {
    margin-bottom: $spacing-16;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__head text:last-child {
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__slot {
    width: 31%;
    height: 180rpx;
    border-radius: $radius-lg;
    background: $surface_container_high;
    box-shadow: inset 0 0 0 2rpx $outline_variant;
  }

  &__icon {
    margin-bottom: $spacing-8;
    color: $primary;
    font-size: $font-size-xl-rpx;
  }

  &__slot text {
    color: $primary;
    font-size: $font-size-xs-rpx;
  }
}
</style>
