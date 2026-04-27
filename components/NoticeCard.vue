<template>
  <view class="notice-card" @tap="$emit('select', notice)">
    <image v-if="image" class="notice-card__image" :src="image" mode="aspectFill" />
    <view v-else class="notice-card__image notice-card__image--empty flex-center">
      <text>公告</text>
    </view>
    <view class="notice-card__content flex-col">
      <view class="notice-card__meta flex-start">
        <text class="notice-card__tag">{{ notice.type || "公告" }}</text>
        <text class="notice-card__time">{{ timeText }}</text>
      </view>
      <text class="notice-card__title ellipsis-2">{{ notice.title }}</text>
      <text class="notice-card__desc ellipsis-2">{{ notice.content }}</text>
    </view>
  </view>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  notice: {
    type: Object,
    required: true,
  },
  image: {
    type: String,
    default: "",
  },
});

defineEmits(["select"]);

const timeText = computed(() => {
  if (!props.notice.createTime) return "";
  return String(props.notice.createTime).slice(0, 16).replace("T", " ");
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.notice-card {
  display: flex;
  min-height: 176rpx;
  padding: $spacing-24;
  border-radius: $radius-2xl;
  background: $surface_container_lowest;
  box-shadow: $shadow-ambient;

  &__image {
    flex-shrink: 0;
    width: 144rpx;
    height: 144rpx;
    margin-right: $spacing-24;
    border-radius: $radius-lg;
    background: $surface_container;
  }

  &__image--empty {
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__content {
    flex: 1;
    min-width: 0;
  }

  &__meta {
    margin-bottom: $spacing-8;
  }

  &__tag {
    padding: $spacing-4 $spacing-12;
    margin-right: $spacing-12;
    border-radius: $radius-md;
    background: $bg-info;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__time {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__title {
    color: $text-primary;
    font-size: $font-size-base-rpx;
    font-weight: $font-weight-medium;
    line-height: 1.45;
  }

  &__desc {
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.4;
  }
}
</style>
