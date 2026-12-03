<template>
  <view v-if="item" class="errand-card" @tap="$emit('select', item)">
    <view class="errand-card__head flex-between">
      <view class="errand-card__main flex-start">
        <view class="errand-card__icon flex-center">
          <image
            class="icon-card errand-card__icon-img"
            src="/static/icons/errand.png"
            mode="aspectFit"
          />
        </view>
        <view class="errand-card__copy">
          <text class="errand-card__type">校园跑腿</text>
          <text class="errand-card__title ellipsis-2">{{ titleText }}</text>
        </view>
      </view>
      <view class="errand-card__money">
        <text class="errand-card__money-label">预计报酬</text>
        <text class="errand-card__money-value"
          >¥{{ money(item.price || item.reward) }}</text
        >
      </view>
    </view>

    <view class="errand-card__meta flex-start">
      <image
        class="icon-card errand-card__meta-icon"
        src="/static/icons/errand-time.png"
        mode="aspectFit"
      />
      <text>{{ metaText }}</text>
    </view>

    <view class="errand-card__foot flex-between">
      <view class="errand-card__publisher flex-start">
        <image
          v-if="item.publisherAvatar && !avatarError"
          class="errand-card__publisher-avatar"
          :src="item.publisherAvatar"
          mode="aspectFill"
          lazy-load
          @error="avatarError = true"
        />
        <view v-else class="errand-card__avatar flex-center">
          <text>{{ publisherInitial }}</text>
        </view>
        <text class="errand-card__publisher-name ellipsis">{{
          item.publisherName || "发布者"
        }}</text>
      </view>
      <button class="errand-card__action" @tap.stop="$emit('action', item)">
        {{ actionText }}
      </button>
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
});

defineEmits(["select", "action"]);

const avatarError = ref(false);

const titleText = computed(
  () => props.item.title || props.item.description || "跑腿任务",
);
const actionText = computed(() => {
  if (props.item.isMine) return "查看任务";
  if (Number(props.item.status) === 0 && props.item.deadline && new Date(props.item.deadline).getTime() <= Date.now()) return "已过期";
  return Number(props.item.status) === 0 ? "立即接单" : "查看进度";
});
const metaText = computed(() => {
  if (props.item.deadline) return `${formatDeadline(props.item.deadline)} 前送达`;
  return props.item.location || props.item.endLocation || "送达时间待定";
});
const publisherInitial = computed(() =>
  String(props.item.publisherName || "发").slice(0, 1),
);

function money(value) {
  return Number(value || 0).toFixed(2);
}

function formatDeadline(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return formatRelativeTime(value);
  const pad = (part) => String(part).padStart(2, "0");
  return `${date.getMonth() + 1}月${date.getDate()}日 ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.errand-card {
  width: 100%;
  overflow: hidden;
  border-radius: $radius-xl;
  background: $surface_container_lowest;
  box-shadow: $shadow-sm;

  &__head {
    padding: 24rpx 24rpx 18rpx;
  }

  &__main {
    min-width: 0;
    flex: 1;
    margin-right: 18rpx;
  }

  &__icon {
    flex-shrink: 0;
    width: 72rpx;
    height: 72rpx;
    margin-right: 18rpx;
    border-radius: 20rpx;
    background: rgba(47, 107, 255, 0.1);
  }

  &__copy {
    min-width: 0;
    flex: 1;
  }

  &__type {
    color: $primary;
    font-size: $font-size-xs-rpx;
    font-weight: $font-weight-bold;
  }

  &__title {
    margin-top: 8rpx;
    color: $text-primary;
    font-size: $font-size-base-rpx;
    font-weight: $font-weight-bold;
    line-height: 1.3;
  }

  &__money {
    flex-shrink: 0;
    text-align: right;
  }

  &__money-label {
    color: $text-secondary;
    font-size: 22rpx;
  }

  &__money-value {
    margin-top: 8rpx;
    color: $text-error;
    font-size: 34rpx;
    font-weight: $font-weight-bold;
    line-height: 1.2;
  }

  &__meta {
    margin: 0 24rpx;
    padding: 18rpx 20rpx;
    border-radius: $radius-lg;
    background: $surface_container_low;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__meta-icon {
    flex-shrink: 0;
    margin-right: 10rpx;
  }

  &__foot {
    padding: 22rpx 24rpx 24rpx;
  }

  &__publisher {
    min-width: 0;
    flex: 1;
    margin-right: 20rpx;
  }

  &__publisher-avatar,
  &__avatar {
    flex-shrink: 0;
    width: 40rpx;
    height: 40rpx;
    border-radius: 50%;
    background: $surface_container;
  }

  &__avatar {
    color: $primary;
    font-size: 22rpx;
    font-weight: $font-weight-bold;
  }

  &__publisher-name {
    min-width: 0;
    margin-left: 12rpx;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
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
