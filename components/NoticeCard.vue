<template>
  <view class="notice-card" @tap="$emit('select', notice)">
    <image v-if="coverImage" class="notice-card__image" :src="coverImage" mode="aspectFill" />
    <view v-else class="notice-card__image notice-card__image--empty flex-center">
      <text>公告</text>
    </view>
    <view class="notice-card__content flex-col">
      <view class="notice-card__meta flex-start">
        <text class="notice-card__tag">{{ notice.type || "公告" }}</text>
        <text class="notice-card__time">{{ timeText }}</text>
      </view>
      <text class="notice-card__title">{{ displayTitle }}</text>
      <text class="notice-card__desc">{{ displayContent }}</text>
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

const coverImage = computed(() => {
  return props.image || props.notice.image || props.notice.cover || props.notice.imageList?.[0] || "";
});

const displayTitle = computed(() => truncate(props.notice.title, 20));
const displayContent = computed(() => truncate(props.notice.content, 30));

const timeText = computed(() => {
  if (!props.notice.createTime) return "";
  return String(props.notice.createTime).slice(0, 16).replace("T", " ");
});

function truncate(value, maxLength) {
  const text = String(value || "").trim();
  return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.notice-card {
  display: flex;
  align-items: center;
  width: 100%;
  height: 228rpx;
  padding: $spacing-24 $spacing-28;
  box-sizing: border-box;
  border-radius: $radius-2xl;
  background: $surface_container_lowest;
  box-shadow: 0 10rpx 32rpx rgba(42, 78, 148, 0.08);
  overflow: hidden;

  &__image {
    flex-shrink: 0;
    width: 152rpx;
    height: 152rpx;
    margin-right: $spacing-36;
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
    justify-content: center;
    height: 160rpx;
    overflow: hidden;
  }

  &__meta {
    height: 32rpx;
    margin-bottom: $spacing-10;
    overflow: hidden;
  }

  &__tag {
    max-width: 160rpx;
    padding: $spacing-4 $spacing-12;
    margin-right: $spacing-12;
    border-radius: $radius-md;
    background: $bg-info;
    color: $primary;
    font-size: $font-size-xs-rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__time {
    flex-shrink: 0;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__title {
    display: block;
    height: 44rpx;
    color: $text-primary;
    font-size: $font-size-base-rpx;
    font-weight: $font-weight-medium;
    line-height: 44rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__desc {
    display: block;
    height: 64rpx;
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 32rpx;
    overflow: hidden;
  }
}
</style>
