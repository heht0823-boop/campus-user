<template>
  <view class="photo-slots">
    <view class="photo-slots__head flex-between">
      <text>图片上传</text>
      <text>0 / 3</text>
    </view>
    <view class="photo-slots__list flex-between">
      <view v-for="index in 3" :key="index" class="photo-slots__slot flex-col-center">
        <image src="http://default.png" mode="aspectFit" />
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
    background: #d8e2ff;
    box-shadow: inset 0 0 0 2rpx rgba(0, 93, 167, 0.14);
  }

  &__slot image {
    width: 48rpx;
    height: 48rpx;
    margin-bottom: $spacing-8;
  }

  &__slot text {
    color: $primary;
    font-size: $font-size-xs-rpx;
  }
}
</style>
