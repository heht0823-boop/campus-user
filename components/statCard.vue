<template>
  <view class="stat-card">
    <view class="stat-card__content">
      <view
        class="stat-card__item"
        v-for="(value, key, index) in stats"
        :key="key"
        :class="{
          'stat-card__item--last': index === Object.keys(stats).length - 1,
        }"
      >
        <text class="stat-card__item-num">{{ value }}</text>
        <text class="stat-card__item-name">{{ getStatName(key) }}</text>
        <view
          v-if="index < Object.keys(stats).length - 1"
          class="stat-card__divider"
        ></view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  stats: {
    type: Object,
    default: () => {},
  },
});

const getStatName = (key) => {
  const nameMap = {
    publishCount: "发布",
    collectCount: "收藏",
    browseCount: "浏览",
    publish_count: "发布",
    collect_count: "收藏",
    view_count: "浏览",
  };
  return nameMap[key] || key;
};
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.stat-card {
  background: $bg-white;
  border-radius: $border-radius-xl;
  padding: $spacing-32;
  box-shadow: $shadow-sm;
  transition: $transition-base;

  &__content {
    display: flex;
  }

  &__item {
    flex: 1;
    padding: $spacing-20 0;
    text-align: center;
    position: relative;

    &--last {
      border-right: none;
    }

    &:active {
      transform: scale(0.98);
    }
  }

  &__item-num {
    font-size: $font-size-2xl;
    font-weight: $font-weight-bold;
    color: $text-main;
    margin-bottom: $spacing-12;
  }

  &__item-name {
    font-size: $font-size-sm;
    color: $text-regular;
  }

  &__divider {
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    width: $border-width;
    height: 32rpx;
    background: $border-light;
  }
}
</style>
