<template>
  <view v-if="item" class="publish-card">
    <view class="publish-card__head flex-between">
      <view class="publish-card__type flex-start">
        <view class="publish-card__type-icon flex-center" :class="`publish-card__type-icon--${type}`">
          <image class="publish-card__type-img" :src="typeIcon" mode="aspectFit" />
        </view>
        <view class="publish-card__title-wrap">
          <text class="publish-card__type-text">{{ typeText }}</text>
          <text class="publish-card__title ellipsis-2">{{ titleText }}</text>
        </view>
      </view>
      <text class="publish-card__status" :class="`publish-card__status--${statusKind}`">{{ statusText }}</text>
    </view>

    <view v-if="type === 'run'" class="publish-card__run-panel flex-between">
      <view class="publish-card__run-time flex-start">
        <image class="publish-card__small-icon" src="/static/icons/errand-time.png" mode="aspectFit" />
        <text>{{ runTimeText }}</text>
      </view>
      <text class="publish-card__reward">¥{{ rewardText }}</text>
    </view>

    <view v-else class="publish-card__summary flex-start">
      <image v-if="item.image && !imgError" class="publish-card__image" :src="item.image" mode="aspectFill" lazy-load @error="imgError = true" />
      <view v-else class="publish-card__image publish-card__image-empty flex-center">
        <text>{{ typeText.slice(0, 2) }}</text>
      </view>
      <view class="publish-card__copy">
        <text class="publish-card__desc ellipsis-2">{{ descText }}</text>
        <text v-if="type === 'second'" class="publish-card__second-price">¥{{ priceText }}</text>
        <text v-else class="publish-card__lost-state">{{ lostStateText }}</text>
      </view>
    </view>

    <view class="publish-card__actions flex-between">
      <button v-if="isInactive" class="publish-card__action publish-card__action--primary" @tap.stop="$emit('republish', item)">重新发布</button>
      <template v-else-if="canManage">
        <button v-if="type === 'lost'" class="publish-card__action publish-card__action--primary" @tap.stop="$emit('toggle-complete', item)">
          <text>{{ Number(item.status) === 0 ? "标记已找到" : "重新寻找" }}</text>
        </button>
        <button v-if="canEdit" class="publish-card__action publish-card__action--edit" @tap.stop="$emit('edit', item)">
          <image class="publish-card__action-icon" src="/static/icons/active-edit.png" mode="aspectFit" />
          <text>编辑</text>
        </button>
        <button v-if="canRemove" class="publish-card__action publish-card__action--danger" @tap.stop="$emit('remove', item)">
          <image class="publish-card__action-icon" src="/static/icons/active-delete.png" mode="aspectFit" />
          <text>下架</text>
        </button>
      </template>
    </view>

    <button class="publish-card__detail" @tap.stop="$emit('detail', item)">查看详情</button>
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

defineEmits(["detail", "edit", "remove", "republish", "toggle-complete"]);

const imgError = ref(false);

const type = computed(() => props.item.moduleType || props.item.type || props.item.businessType || "lost");
const typeText = computed(() => {
  if (type.value === "run") return "校园跑腿";
  if (type.value === "second") return "二手闲置";
  return "失物招领";
});
const typeIcon = computed(() => {
  if (type.value === "run") return "/static/icons/errand.png";
  if (type.value === "second") return "/static/icons/feature_secondhand.png";
  return "/static/icons/lost_found.png";
});
const titleText = computed(() => props.item.title || props.item.name || props.item.description || "未命名发布");
const descText = computed(() => props.item.description || props.item.location || "暂无描述");
const priceText = computed(() => Number(props.item.price || 0).toFixed(2));
const rewardText = computed(() => Number(props.item.reward || props.item.price || 0).toFixed(2));
const runTimeText = computed(() => {
  if (props.item.deadline) return `${String(props.item.deadline).slice(5, 16).replace("-", "/")} 前`;
  return props.item.location || props.item.endLocation || "今日 18:00 前";
});
const lostStateText = computed(() => props.item.statusText || "展示中");
const statusKind = computed(() => {
  const status = Number(props.item.status ?? props.item.publishStatus);
  if ((type.value === "lost" && status === 2) || (type.value === "run" && status === 3) || (type.value === "second" && status === 2)) return "inactive";
  if (type.value === "run") return "active";
  return "pending";
});
const statusText = computed(() => {
  const status = Number(props.item.status ?? props.item.publishStatus);
  const map = {
    lost: { 0: "寻找中", 1: "已找到", 2: "已下架" },
    run: { 0: "待接单", 1: "进行中", 2: "已完成", 3: "已取消" },
    second: { 0: "在售", 1: "已售", 2: "已下架" },
  };
  return map[type.value]?.[status] || props.item.statusText || "未知状态";
});
const isInactive = computed(() => statusKind.value === "inactive");
const canEdit = computed(() => {
  const status = Number(props.item.status);
  return type.value === "lost" ? [0, 1].includes(status) : status === 0;
});
const canRemove = computed(() => {
  const status = Number(props.item.status);
  return type.value === "lost" ? [0, 1].includes(status) : status === 0;
});
const canManage = computed(() => canEdit.value || canRemove.value || type.value === "lost");
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.publish-card {
  width: 100%;
  padding: 24rpx;
  border-radius: $radius-xl;
  background: $surface_container_lowest;
  box-shadow: $shadow-sm;

  &__head {
    align-items: flex-start;
  }

  &__type {
    min-width: 0;
    flex: 1;
    margin-right: 18rpx;
  }

  &__type-icon {
    flex-shrink: 0;
    width: 72rpx;
    height: 72rpx;
    margin-right: 18rpx;
    border-radius: 20rpx;
    background: $surface_container_low;
  }

  &__type-img {
    width: 36rpx;
    height: 36rpx;
  }

  &__title-wrap {
    min-width: 0;
    flex: 1;
  }

  &__type-text {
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

  &__status {
    flex-shrink: 0;
    padding: 8rpx 14rpx;
    border-radius: 999rpx;
    background: rgba(47, 107, 255, 0.1);
    color: $primary;
    font-size: 22rpx;
  }

  &__status--inactive {
    background: $surface_container;
    color: $text-secondary;
  }

  &__run-panel,
  &__summary {
    margin-top: 22rpx;
    padding: 18rpx;
    border-radius: $radius-lg;
    background: $surface_container_low;
  }

  &__run-time {
    min-width: 0;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__small-icon {
    flex-shrink: 0;
    width: 32rpx;
    height: 32rpx;
    margin-right: 10rpx;
  }

  &__reward,
  &__second-price {
    flex-shrink: 0;
    color: $text-error;
    font-weight: $font-weight-bold;
  }

  &__image {
    flex-shrink: 0;
    display: block;
    width: 150rpx;
    height: 112rpx;
    margin-right: 18rpx;
    border-radius: $radius-md;
    background: $surface_container;
  }

  &__image-empty {
    color: $primary;
    font-size: $font-size-xs-rpx;
    font-weight: $font-weight-bold;
  }

  &__copy {
    min-width: 0;
    flex: 1;
  }

  &__desc {
    color: $text-primary;
    font-size: $font-size-sm-rpx;
    line-height: 1.35;
  }

  &__second-price,
  &__lost-state {
    margin-top: 12rpx;
    font-size: $font-size-sm-rpx;
  }

  &__lost-state {
    color: $text-secondary;
  }

  &__actions {
    gap: 16rpx;
    margin-top: 22rpx;
  }

  &__action,
  &__detail {
    height: 64rpx;
    border-radius: 999rpx;
    font-size: $font-size-xs-rpx;
  }

  &__action {
    flex: 1;
    background: $surface_container_low;
    color: $text-primary;
  }

  &__action--primary,
  &__detail {
    background: $primary;
    color: $on_primary;
  }

  &__action--danger {
    color: $text-error;
  }

  &__action-icon {
    width: 30rpx;
    height: 30rpx;
    margin-right: 8rpx;
  }

  &__detail {
    width: 100%;
    margin-top: 16rpx;
  }
}
</style>
