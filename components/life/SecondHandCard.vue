<template>
  <view v-if="item" class="second-card" @tap="$emit('select', item)">
    <image
      v-if="item.image && !coverError && !isDemoFixture"
      class="second-card__image"
      :src="item.image"
      mode="aspectFill"
      lazy-load
      @error="coverError = true"
    />
    <view
      v-else
      class="second-card__image second-card__image-empty flex-center"
    >
      <image src="/static/icons/feature_secondhand.png" mode="aspectFit" />
      <text>闲置好物</text>
    </view>

    <view class="second-card__body">
      <view class="second-card__head flex-between">
        <text class="second-card__tag">二手闲置</text>
        <text class="second-card__price">¥{{ price }}</text>
      </view>
      <text class="second-card__title ellipsis-2">{{
        item.title || item.name
      }}</text>
      <view class="second-card__publisher flex-start">
        <image
          v-if="item.publisherAvatar && !avatarError"
          class="second-card__avatar"
          :src="item.publisherAvatar"
          mode="aspectFill"
          lazy-load
          @error="avatarError = true"
        />
        <view
          v-else
          class="second-card__avatar second-card__avatar-empty flex-center"
        >
          <text>{{ publisherInitial }}</text>
        </view>
        <text class="second-card__publisher-name ellipsis">{{
          item.publisherName || "发布者"
        }}</text>
        <text class="second-card__dot">·</text>
        <text class="second-card__time">{{ timeText }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed, ref } from "vue";
import { formatRelativeTime } from "@/utils/relativeTime";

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

const coverError = ref(false);
const avatarError = ref(false);
// 后台上传的演示占位图文件名带 DEMO 前缀，界面回退到产品化占位卡片。
const isDemoFixture = computed(() =>
  String(props.item.image || "").includes("DEMO"),
);

const timeText = computed(() => formatRelativeTime(props.item.createTime));
const price = computed(() => Number(props.item.price || 0).toFixed(0));
const publisherInitial = computed(() =>
  String(props.item.publisherName || "?").slice(0, 1),
);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.second-card {
  width: 100%;
  overflow: hidden;
  border-radius: $radius-xl;
  background: $surface_container_lowest;
  box-shadow: $shadow-sm;

  &__image {
    display: block;
    width: 100%;
    height: 220rpx;
    background: $surface_container;
  }

  &__image-empty {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 8rpx;
    background: linear-gradient(135deg, #f2f5fb, #e5ecf6);
    color: $primary_dim;
    font-size: $font-size-xs-rpx;
    font-weight: $font-weight-medium;
  }

  &__image-empty image {
    width: 76rpx;
    height: 76rpx;
    opacity: 0.82;
  }

  &__body {
    padding: 24rpx;
  }

  &__head {
    margin-bottom: 14rpx;
  }

  &__tag {
    flex-shrink: 0;
    padding: 6rpx 14rpx;
    border-radius: 999rpx;
    background: rgba(47, 107, 255, 0.1);
    color: $primary;
    font-size: $font-size-xs-rpx;
    line-height: 1.2;
  }

  &__price {
    flex-shrink: 0;
    margin-left: 16rpx;
    color: $text-error;
    font-size: 36rpx;
    font-weight: $font-weight-bold;
    line-height: 1.2;
  }

  &__title {
    min-height: 76rpx;
    color: $text-primary;
    font-size: $font-size-base-rpx;
    font-weight: $font-weight-bold;
    line-height: 1.25;
  }

  &__publisher {
    min-width: 0;
    margin-top: 18rpx;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__avatar {
    flex-shrink: 0;
    width: 40rpx;
    height: 40rpx;
    border-radius: 50%;
    background: $surface_container;
  }

  &__avatar-empty {
    color: $primary;
    font-size: 22rpx;
    font-weight: $font-weight-bold;
  }

  &__publisher-name {
    min-width: 0;
    max-width: 220rpx;
    margin-left: 12rpx;
  }

  &__dot {
    flex-shrink: 0;
    margin: 0 8rpx;
  }

  &__time {
    flex-shrink: 0;
  }
}
</style>
