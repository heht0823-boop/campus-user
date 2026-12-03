<template>
  <view v-if="notice" class="notice-card" @tap="$emit('select', notice)">
    <view class="notice-card__symbol">
      <image class="notice-card__icon" src="/static/icons/announcement.png" mode="aspectFit" />
    </view>
    <view class="notice-card__content">
      <view class="notice-card__meta">
        <text class="notice-card__tag">{{ notice.type || "公告" }}</text>
        <text v-if="timeText" class="notice-card__time">{{ timeText }}</text>
      </view>
      <text class="notice-card__title">{{ notice.title }}</text>
      <text v-if="notice.content" class="notice-card__desc">{{ notice.content }}</text>
    </view>
  </view>
</template>

<script setup>
import { computed } from "vue";
const props = defineProps({ notice: { type: Object, required: true } });
defineEmits(["select"]);
const timeText = computed(() => String(props.notice?.createTime || "").slice(0, 16).replace("T", " "));
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.notice-card {
  display: flex;
  align-items: flex-start;
  gap: $spacing-24;
  width: 100%;
  box-sizing: border-box;
  padding: $spacing-28;
  border: 1rpx solid $border-light;
  border-radius: 32rpx;
  background: $bg-card;
  box-shadow: $shadow-sm;
  transition: transform $duration-fast $ease-out, box-shadow $duration-fast $ease-out;

  &:active {
    transform: scale(0.985);
    box-shadow: none;
  }

  &__symbol {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 80rpx;
    height: 80rpx;
    border-radius: 24rpx;
    background: $primary-tint;
  }

  &__icon { width: 40rpx; height: 40rpx; }
  &__content { min-width: 0; flex: 1; }

  &__meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: $spacing-8 $spacing-16;
    margin-bottom: $spacing-8;
    font-size: 22rpx;
  }

  &__tag {
    padding: 4rpx 12rpx;
    border-radius: $radius-pill;
    background: $primary-tint;
    color: $primary;
    font-weight: 600;
    line-height: 1.2;
  }

  &__time { color: $text-placeholder; font-variant-numeric: tabular-nums; }

  &__title, &__desc {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    overflow-wrap: break-word;
  }

  &__title { color: $text-title; font-weight: 600; font-size: $font-size-base-rpx; line-height: 1.45; }
  &__desc { margin-top: $spacing-8; color: $text-secondary; font-size: $font-size-sm-rpx; line-height: 1.55; }
}
</style>
