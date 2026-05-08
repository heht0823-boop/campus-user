<template>
  <view class="skeleton">
    <template v-if="type === 'list'">
      <view v-for="i in count" :key="i" class="skeleton__list-item">
        <view class="skeleton__avatar"></view>
        <view class="skeleton__content">
          <view class="skeleton__title"></view>
          <view class="skeleton__desc"></view>
          <view class="skeleton__extra">
            <view class="skeleton__extra-item"></view>
            <view class="skeleton__extra-item"></view>
          </view>
        </view>
      </view>
    </template>

    <template v-else-if="type === 'card'">
      <view v-for="i in count" :key="i" class="skeleton__card">
        <view class="skeleton__card-image"></view>
        <view class="skeleton__card-body">
          <view class="skeleton__card-title"></view>
          <view class="skeleton__card-desc"></view>
          <view class="skeleton__card-footer">
            <view class="skeleton__card-price"></view>
            <view class="skeleton__card-tag"></view>
          </view>
        </view>
      </view>
    </template>

    <template v-else-if="type === 'grid'">
      <view class="skeleton__grid">
        <view v-for="i in count" :key="i" class="skeleton__grid-item">
          <view class="skeleton__grid-image"></view>
          <view class="skeleton__grid-title"></view>
          <view class="skeleton__grid-price"></view>
        </view>
      </view>
    </template>

    <template v-else-if="type === 'banner'">
      <view class="skeleton__banner">
        <view class="skeleton__banner-image"></view>
        <view class="skeleton__banner-content">
          <view class="skeleton__banner-kicker"></view>
          <view class="skeleton__banner-title"></view>
        </view>
      </view>
    </template>

    <template v-else-if="type === 'menu'">
      <view class="skeleton__menu">
        <view v-for="i in count" :key="i" class="skeleton__menu-item">
          <view class="skeleton__menu-icon"></view>
          <view class="skeleton__menu-text"></view>
        </view>
      </view>
    </template>

    <template v-else>
      <view
        class="skeleton__rect"
        :style="{ width: width, height: height }"
      ></view>
    </template>
  </view>
</template>

<script setup>
defineProps({
  type: {
    type: String,
    default: "rect",
    validator: (val) =>
      ["list", "card", "grid", "rect", "banner", "menu"].includes(val),
  },
  count: {
    type: Number,
    default: 5,
  },
  width: {
    type: String,
    default: "100%",
  },
  height: {
    type: String,
    default: "40rpx",
  },
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.skeleton {
  &__rect {
    border-radius: $radius-lg;
    background: linear-gradient(
      90deg,
      $surface_container_high 25%,
      rgba(200, 200, 210, 0.6) 50%,
      $surface_container_high 75%
    );
    background-size: 200% 100%;
    animation: skeleton-loading 1.5s ease-in-out infinite;
  }

  &__list-item {
    display: flex;
    align-items: center;
    padding: $spacing-24;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
    margin-bottom: $spacing-16;

    &:last-child {
      margin-bottom: 0;
    }
  }

  &__avatar {
    width: 96rpx;
    height: 96rpx;
    border-radius: $radius-full;
    background: linear-gradient(
      90deg,
      $surface_container_high 25%,
      rgba(200, 200, 210, 0.6) 50%,
      $surface_container_high 75%
    );
    background-size: 200% 100%;
    animation: skeleton-loading 1.5s ease-in-out infinite;
    flex-shrink: 0;
  }

  &__content {
    flex: 1;
    margin-left: $spacing-20;
    min-width: 0;
  }

  &__title {
    height: 36rpx;
    width: 60%;
    border-radius: $radius-md;
    background: linear-gradient(
      90deg,
      $surface_container_high 25%,
      rgba(200, 200, 210, 0.6) 50%,
      $surface_container_high 75%
    );
    background-size: 200% 100%;
    animation: skeleton-loading 1.5s ease-in-out infinite;
  }

  &__desc {
    height: 28rpx;
    width: 80%;
    margin-top: $spacing-12;
    border-radius: $radius-md;
    background: linear-gradient(
      90deg,
      $surface_container_high 25%,
      rgba(200, 200, 210, 0.6) 50%,
      $surface_container_high 75%
    );
    background-size: 200% 100%;
    animation: skeleton-loading 1.5s ease-in-out infinite;
  }

  &__extra {
    display: flex;
    gap: $spacing-16;
    margin-top: $spacing-16;
  }

  &__extra-item {
    height: 24rpx;
    width: 80rpx;
    border-radius: $radius-sm;
    background: linear-gradient(
      90deg,
      $surface_container_high 25%,
      rgba(200, 200, 210, 0.6) 50%,
      $surface_container_high 75%
    );
    background-size: 200% 100%;
    animation: skeleton-loading 1.5s ease-in-out infinite;
  }

  &__card {
    border-radius: $radius-xl;
    background: $surface_container_lowest;
    overflow: hidden;
    margin-bottom: $spacing-24;

    &:last-child {
      margin-bottom: 0;
    }
  }

  &__card-image {
    height: 320rpx;
    background: linear-gradient(
      90deg,
      $surface_container_high 25%,
      rgba(200, 200, 210, 0.6) 50%,
      $surface_container_high 75%
    );
    background-size: 200% 100%;
    animation: skeleton-loading 1.5s ease-in-out infinite;
  }

  &__card-body {
    padding: $spacing-24;
  }

  &__card-title {
    height: 40rpx;
    width: 70%;
    border-radius: $radius-md;
    background: linear-gradient(
      90deg,
      $surface_container_high 25%,
      rgba(200, 200, 210, 0.6) 50%,
      $surface_container_high 75%
    );
    background-size: 200% 100%;
    animation: skeleton-loading 1.5s ease-in-out infinite;
  }

  &__card-desc {
    height: 28rpx;
    width: 90%;
    margin-top: $spacing-16;
    border-radius: $radius-md;
    background: linear-gradient(
      90deg,
      $surface_container_high 25%,
      rgba(200, 200, 210, 0.6) 50%,
      $surface_container_high 75%
    );
    background-size: 200% 100%;
    animation: skeleton-loading 1.5s ease-in-out infinite;
  }

  &__card-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: $spacing-20;
  }

  &__card-price {
    height: 36rpx;
    width: 120rpx;
    border-radius: $radius-md;
    background: linear-gradient(
      90deg,
      $surface_container_high 25%,
      rgba(200, 200, 210, 0.6) 50%,
      $surface_container_high 75%
    );
    background-size: 200% 100%;
    animation: skeleton-loading 1.5s ease-in-out infinite;
  }

  &__card-tag {
    height: 40rpx;
    width: 100rpx;
    border-radius: $radius-xl;
    background: linear-gradient(
      90deg,
      $surface_container_high 25%,
      rgba(200, 200, 210, 0.6) 50%,
      $surface_container_high 75%
    );
    background-size: 200% 100%;
    animation: skeleton-loading 1.5s ease-in-out infinite;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: $spacing-20;
  }

  &__grid-item {
    border-radius: $radius-xl;
    background: $surface_container_lowest;
    overflow: hidden;
  }

  &__grid-image {
    height: 280rpx;
    background: linear-gradient(
      90deg,
      $surface_container_high 25%,
      rgba(200, 200, 210, 0.6) 50%,
      $surface_container_high 75%
    );
    background-size: 200% 100%;
    animation: skeleton-loading 1.5s ease-in-out infinite;
  }

  &__grid-title {
    height: 32rpx;
    width: 70%;
    margin: $spacing-16;
    border-radius: $radius-md;
    background: linear-gradient(
      90deg,
      $surface_container_high 25%,
      rgba(200, 200, 210, 0.6) 50%,
      $surface_container_high 75%
    );
    background-size: 200% 100%;
    animation: skeleton-loading 1.5s ease-in-out infinite;
  }

  &__grid-price {
    height: 32rpx;
    width: 40%;
    margin: 0 $spacing-16 $spacing-16;
    border-radius: $radius-md;
    background: linear-gradient(
      90deg,
      $surface_container_high 25%,
      rgba(200, 200, 210, 0.6) 50%,
      $surface_container_high 75%
    );
    background-size: 200% 100%;
    animation: skeleton-loading 1.5s ease-in-out infinite;
  }

  &__banner {
    position: relative;
    height: 384rpx;
    border-radius: $radius-2xl;
    overflow: hidden;
    background: $surface_container;
  }

  &__banner-image {
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      $surface_container_high 25%,
      rgba(200, 200, 210, 0.6) 50%,
      $surface_container_high 75%
    );
    background-size: 200% 100%;
    animation: skeleton-loading 1.5s ease-in-out infinite;
  }

  &__banner-content {
    position: absolute;
    left: $spacing-40;
    right: $spacing-40;
    bottom: $spacing-40;
  }

  &__banner-kicker {
    height: 24rpx;
    width: 120rpx;
    border-radius: $radius-sm;
    background: linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.6) 25%,
      rgba(255, 255, 255, 0.3) 50%,
      rgba(255, 255, 255, 0.6) 75%
    );
    background-size: 200% 100%;
    animation: skeleton-loading 1.5s ease-in-out infinite;
  }

  &__banner-title {
    height: 48rpx;
    width: 80%;
    margin-top: $spacing-12;
    border-radius: $radius-md;
    background: linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.8) 25%,
      rgba(255, 255, 255, 0.5) 50%,
      rgba(255, 255, 255, 0.8) 75%
    );
    background-size: 200% 100%;
    animation: skeleton-loading 1.5s ease-in-out infinite;
  }

  &__menu {
    display: flex;
    flex-wrap: wrap;
    padding: 0 $spacing-4;
  }

  &__menu-item {
    width: 25%;
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 168rpx;
    justify-content: center;
  }

  &__menu-icon {
    width: 88rpx;
    height: 88rpx;
    border-radius: $radius-xl;
    background: linear-gradient(
      90deg,
      $surface_container_high 25%,
      rgba(200, 200, 210, 0.6) 50%,
      $surface_container_high 75%
    );
    background-size: 200% 100%;
    animation: skeleton-loading 1.5s ease-in-out infinite;
    margin-bottom: $spacing-12;
  }

  &__menu-text {
    height: 28rpx;
    width: 80rpx;
    border-radius: $radius-sm;
    background: linear-gradient(
      90deg,
      $surface_container_high 25%,
      rgba(200, 200, 210, 0.6) 50%,
      $surface_container_high 75%
    );
    background-size: 200% 100%;
    animation: skeleton-loading 1.5s ease-in-out infinite;
  }
}

@keyframes skeleton-loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>
