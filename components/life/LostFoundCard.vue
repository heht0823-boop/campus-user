<template>
  <view class="lost-card" @tap="$emit('select', item)">
    <view class="lost-card__media">
      <image v-if="item.image" class="lost-card__image" :src="item.image" mode="aspectFill" />
      <view v-else class="lost-card__image lost-card__image-empty flex-center">
        <text>{{ badgeText }}</text>
      </view>
      <view class="lost-card__badge flex-start">
        <image class="icon-card lost-card__badge-icon" :src="badgeIcon" mode="aspectFit" />
        <text>{{ badgeText }}</text>
      </view>
    </view>

    <view class="lost-card__body">
      <view class="lost-card__main">
        <text class="lost-card__title ellipsis-2">{{ item.title || item.name }}</text>
        <view class="lost-card__meta flex-start">
          <image class="icon-card lost-card__meta-icon" src="/static/icons/lost-found-time.png" mode="aspectFit" />
          <text class="lost-card__time">{{ timeText(item.createTime || item.eventTime) }}</text>
          <text class="lost-card__dot">·</text>
          <text class="lost-card__location ellipsis">{{ item.location || "校园服务中心" }}</text>
        </view>
      </view>
      <button class="lost-card__action" @tap.stop="$emit('select', item)">查看详情</button>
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

defineEmits(["select"]);

const badgeText = computed(() => "失物招领");
const badgeIcon = computed(() => "/static/icons/my-found.png");

function timeText(value) {
  const text = String(value || "");
  if (!text) return "10分钟前";
  if (text.includes("前")) return text;
  return "10分钟前";
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.lost-card {
  overflow: hidden;
  border-radius: 28rpx;
  background: #ffffff;
  box-shadow: 0 16rpx 44rpx rgba(52, 76, 136, 0.06);

  &__media {
    position: relative;
    height: 318rpx;
  }

  &__image {
    width: 100%;
    height: 100%;
    background: #eef3ff;
  }

  &__image-empty {
    color: #0069b7;
    font-size: 24rpx;
  }

  &__badge {
    position: absolute;
    top: 28rpx;
    left: 28rpx;
    height: 42rpx;
    padding: 0 18rpx;
    border-radius: 21rpx;
    background: #ffffff;
    color: #217a0a;
    font-size: 20rpx;
    box-shadow: 0 8rpx 22rpx rgba(52, 76, 136, 0.08);
  }

  &__badge-icon {
    flex-shrink: 0;
    margin-right: 8rpx;
  }

  &__body {
    display: flex;
    align-items: flex-end;
    padding: 34rpx 36rpx 36rpx;
  }

  &__main {
    flex: 1;
    min-width: 0;
    margin-right: 24rpx;
  }

  &__title {
    display: block;
    color: #172852;
    font-size: 30rpx;
    line-height: 1.35;
  }

  &__meta {
    min-width: 0;
    margin-top: 22rpx;
    color: #53658f;
    font-size: 22rpx;
  }

  &__meta-icon {
    flex-shrink: 0;
    margin-right: 10rpx;
  }

  &__time,
  &__dot {
    flex-shrink: 0;
  }

  &__dot {
    margin: 0 10rpx;
  }

  &__location {
    flex: 1;
    min-width: 0;
  }

  &__action {
    flex-shrink: 0;
    height: 64rpx;
    margin: 0;
    padding: 0 30rpx;
    border-radius: 24rpx;
    background: #0069b7;
    color: #ffffff;
    font-size: 24rpx;
    line-height: 64rpx;
  }
}
</style>
