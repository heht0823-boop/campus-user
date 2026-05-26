<template>
  <view v-if="item" class="lost-card" @tap="$emit('select', item)">
    <view class="lost-card__media">
      <image
        v-if="item.image && !imgError"
        class="lost-card__image"
        :src="item.image"
        mode="aspectFill"
        lazy-load
        @error="imgError = true"
      />
      <view v-else class="lost-card__image lost-card__image-empty flex-center">
        <text>{{ badgeText }}</text>
      </view>
      <view class="lost-card__badge flex-start">
        <image
          class="icon-card lost-card__badge-icon"
          :src="badgeIcon"
          mode="aspectFit"
        />
        <text>{{ badgeText }}</text>
      </view>
    </view>

    <view class="lost-card__body">
      <view class="lost-card__main">
        <text class="lost-card__title ellipsis-2">{{
          item.title || item.name
        }}</text>
        <view class="lost-card__meta flex-start">
          <image
            class="icon-card lost-card__meta-icon"
            src="/static/icons/lost-found-time.png"
            mode="aspectFit"
          />
          <text class="lost-card__time">{{
            timeText(item.createTime || item.eventTime)
          }}</text>
          <text class="lost-card__dot">·</text>
          <text class="lost-card__location ellipsis">{{
            item.location || "校园服务中心"
          }}</text>
        </view>
      </view>
      <button class="lost-card__action" @tap.stop="$emit('select', item)">
        查看详情
      </button>
    </view>
  </view>
</template>

<script setup>
import { computed, ref } from "vue";

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
});

defineEmits(["select"]);

const imgError = ref(false);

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
  width: 100%;
  overflow: hidden;
  border-radius: $radius-xl;
  background: $surface_container_lowest;
  box-shadow: $shadow-sm;

  &__media {
    position: relative;
    width: 100%;
    height: 220rpx;
    overflow: hidden;
    background: $surface_container;
  }

  &__image {
    display: block;
    width: 100%;
    height: 220rpx;
  }

  &__image-empty {
    color: $primary;
    font-size: $font-size-sm-rpx;
    font-weight: $font-weight-bold;
  }

  &__badge {
    position: absolute;
    left: 18rpx;
    bottom: 18rpx;
    height: 48rpx;
    padding: 0 18rpx;
    border-radius: 999rpx;
    background: rgba(255, 255, 255, 0.92);
    color: $text-primary;
    font-size: $font-size-xs-rpx;
    box-shadow: $shadow-sm;
  }

  &__badge-icon {
    margin-right: 8rpx;
  }

  &__body {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 24rpx;
  }

  &__main {
    min-width: 0;
    flex: 1;
    margin-right: 20rpx;
  }

  &__title {
    color: $text-primary;
    font-size: $font-size-base-rpx;
    font-weight: $font-weight-bold;
    line-height: 1.3;
  }

  &__meta {
    min-width: 0;
    margin-top: 16rpx;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__meta-icon {
    flex-shrink: 0;
    margin-right: 8rpx;
  }

  &__time,
  &__dot {
    flex-shrink: 0;
  }

  &__dot {
    margin: 0 8rpx;
  }

  &__location {
    min-width: 0;
  }

  &__action {
    flex-shrink: 0;
    height: 60rpx;
    padding: 0 22rpx;
    border-radius: 999rpx;
    background: $primary;
    color: $on_primary;
    font-size: $font-size-xs-rpx;
  }
}
</style>
