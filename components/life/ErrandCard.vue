<template>
  <view class="errand-card" @tap="$emit('select', item)">
    <view class="errand-card__head flex-between">
      <view class="errand-card__main flex-start">
        <view class="errand-card__icon flex-center">
          <image class="icon-card errand-card__icon-img" src="/static/icons/errand.png" mode="aspectFit" />
        </view>
        <view class="errand-card__copy">
          <text class="errand-card__type">校园跑腿</text>
          <text class="errand-card__title ellipsis-2">{{ titleText }}</text>
        </view>
      </view>
      <view class="errand-card__money">
        <text class="errand-card__money-label">预计报酬</text>
        <text class="errand-card__money-value">¥{{ money(item.price || item.reward) }}</text>
      </view>
    </view>

    <view class="errand-card__meta flex-start">
      <image class="icon-card errand-card__meta-icon" src="/static/icons/errand-time.png" mode="aspectFit" />
      <text>{{ metaText }}</text>
    </view>

    <view class="errand-card__foot flex-between">
      <view class="errand-card__publisher flex-start">
        <image v-if="item.publisherAvatar" class="errand-card__publisher-avatar" :src="item.publisherAvatar" mode="aspectFill" />
        <view v-else class="errand-card__avatar flex-center">
          <text>{{ publisherInitial }}</text>
        </view>
        <text class="errand-card__publisher-name ellipsis">{{ item.publisherName || "发布者" }}</text>
      </view>
      <button class="errand-card__action" @tap.stop="$emit('action', item)">立即接单</button>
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
});

defineEmits(["select", "action"]);

const titleText = computed(() => props.item.title || props.item.description || "跑腿任务");
const metaText = computed(() => {
  if (props.item.deadline) return `${String(props.item.deadline).slice(5, 16).replace("-", "/")} 前送达`;
  return props.item.location || props.item.endLocation || "送达时间待定";
});
const publisherInitial = computed(() => String(props.item.publisherName || "发").slice(0, 1));

function money(value) {
  return Number(value || 0).toFixed(2);
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.errand-card {
  padding: 44rpx 48rpx 46rpx;
  border-radius: 30rpx;
  background: #ffffff;
  box-shadow: 0 16rpx 44rpx rgba(52, 76, 136, 0.06);

  &__head {
    align-items: flex-start;
  }

  &__main {
    flex: 1;
    min-width: 0;
    margin-right: 24rpx;
  }

  &__icon {
    flex-shrink: 0;
    width: 76rpx;
    height: 76rpx;
    margin-right: 24rpx;
    border-radius: $radius-full;
    background: #dcecff;
  }

  &__icon-img,
  &__meta-icon {
    display: block;
    flex-shrink: 0;
  }

  &__copy {
    flex: 1;
    min-width: 0;
  }

  &__type {
    display: block;
    color: #0069b7;
    font-size: 22rpx;
  }

  &__title {
    display: block;
    margin-top: 8rpx;
    color: #172852;
    font-size: 30rpx;
    line-height: 1.35;
  }

  &__money {
    flex-shrink: 0;
    text-align: right;
  }

  &__money-label {
    display: block;
    color: #667597;
    font-size: 22rpx;
  }

  &__money-value {
    display: block;
    margin-top: 4rpx;
    color: #0069b7;
    font-size: 38rpx;
    line-height: 1.1;
  }

  &__meta {
    margin-top: 34rpx;
    color: #53658f;
    font-size: 24rpx;
  }

  &__meta-icon {
    margin-right: 12rpx;
  }

  &__foot {
    margin-top: 34rpx;
    padding-top: 34rpx;
    border-top: 1rpx solid #e8edf7;
  }

  &__publisher {
    min-width: 0;
    color: #172852;
    font-size: 24rpx;
  }

  &__publisher-avatar,
  &__avatar {
    flex-shrink: 0;
    width: 42rpx;
    height: 42rpx;
    margin-right: 12rpx;
    border-radius: $radius-full;
    background: #dce7ff;
    color: #0069b7;
    font-size: 22rpx;
  }

  &__publisher-name {
    max-width: 220rpx;
  }

  &__action {
    flex-shrink: 0;
    width: 176rpx;
    height: 64rpx;
    margin: 0;
    padding: 0;
    border-radius: 32rpx;
    background: #0069b7;
    color: #ffffff;
    font-size: 24rpx;
    line-height: 64rpx;
  }
}
</style>
