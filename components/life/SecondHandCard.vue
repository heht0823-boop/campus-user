<template>
  <view class="second-card" @tap="$emit('select', item)">
    <image v-if="item.image" class="second-card__image" :src="item.image" mode="aspectFill" />
    <view v-else class="second-card__image second-card__image-empty flex-center">
      <text>二手</text>
    </view>

    <view class="second-card__body">
      <view class="second-card__head flex-between">
        <text class="second-card__tag">二手闲置</text>
        <text class="second-card__price">¥{{ price }}</text>
      </view>
      <text class="second-card__title ellipsis-2">{{ item.title || item.name }}</text>
      <view class="second-card__publisher flex-start">
        <image v-if="item.publisherAvatar" class="second-card__avatar" :src="item.publisherAvatar" mode="aspectFill" />
        <view v-else class="second-card__avatar second-card__avatar-empty flex-center">
          <text>{{ publisherInitial }}</text>
        </view>
        <text class="second-card__publisher-name ellipsis">{{ item.publisherName || "Alex" }}</text>
        <text class="second-card__dot">·</text>
        <text class="second-card__time">{{ timeText }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
  index: {
    type: Number,
    default: 0,
  },
});

defineEmits(["select"]);

const timeText = computed(() => ["1小时前发布", "2小时前发布", "昨天发布", "3天前发布"][props.index % 4]);
const price = computed(() => Number(props.item.price || 0).toFixed(0));
const publisherInitial = computed(() => String(props.item.publisherName || "A").slice(0, 1));
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.second-card {
  display: flex;
  align-items: center;
  min-height: 190rpx;
  padding: 24rpx;
  border-radius: 28rpx;
  background: #ffffff;
  box-shadow: 0 16rpx 44rpx rgba(52, 76, 136, 0.06);

  &__image {
    flex-shrink: 0;
    width: 184rpx;
    height: 184rpx;
    margin-right: 24rpx;
    border-radius: 22rpx;
    background: #eef3ff;
  }

  &__image-empty {
    color: #0069b7;
    font-size: 24rpx;
  }

  &__body {
    flex: 1;
    min-width: 0;
  }

  &__head {
    min-width: 0;
  }

  &__tag {
    height: 40rpx;
    padding: 0 18rpx;
    border-radius: 20rpx;
    background: #e5ffd7;
    color: #2e8d12;
    font-size: 20rpx;
    line-height: 40rpx;
  }

  &__price {
    flex-shrink: 0;
    margin-left: 16rpx;
    color: #172852;
    font-size: 30rpx;
    line-height: 1;
  }

  &__title {
    display: block;
    margin-top: 18rpx;
    color: #172852;
    font-size: 28rpx;
    line-height: 1.35;
  }

  &__publisher {
    min-width: 0;
    margin-top: 20rpx;
    color: #667597;
    font-size: 22rpx;
  }

  &__avatar {
    flex-shrink: 0;
    width: 30rpx;
    height: 30rpx;
    margin-right: 10rpx;
    border-radius: $radius-full;
    background: #dce7ff;
    color: #0069b7;
    font-size: 18rpx;
  }

  &__publisher-name {
    max-width: 130rpx;
  }

  &__dot {
    flex-shrink: 0;
    margin: 0 10rpx;
  }

  &__time {
    flex-shrink: 0;
  }
}
</style>
