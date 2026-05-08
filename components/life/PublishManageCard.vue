<template>
  <view class="publish-card">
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
      <image v-if="item.image" class="publish-card__image" :src="item.image" mode="aspectFill" />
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
      <template v-else>
        <button class="publish-card__action publish-card__action--edit" @tap.stop="$emit('edit', item)">
          <image class="publish-card__action-icon" src="/static/icons/active-edit.png" mode="aspectFit" />
          <text>编辑</text>
        </button>
        <button class="publish-card__action publish-card__action--danger" @tap.stop="$emit('remove', item)">
          <image class="publish-card__action-icon" src="/static/icons/active-delete.png" mode="aspectFit" />
          <text>下架</text>
        </button>
      </template>
    </view>

    <button class="publish-card__detail" @tap.stop="$emit('detail', item)">查看详情</button>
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

defineEmits(["detail", "edit", "remove", "republish"]);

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
  const status = String(props.item.status ?? props.item.publishStatus ?? "");
  if (status === "0" || status === "inactive" || status === "off") return "inactive";
  if (type.value === "run") return "active";
  return "pending";
});
const statusText = computed(() => {
  if (statusKind.value === "inactive") return "已下架";
  if (type.value === "run") return "进行中";
  return type.value === "lost" ? "展示" : "已发布";
});
const isInactive = computed(() => statusKind.value === "inactive");
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.publish-card {
  position: relative;
  padding: 34rpx;
  border-radius: 30rpx;
  background: #ffffff;
  box-shadow: 0 16rpx 44rpx rgba(52, 76, 136, 0.06);

  &__head {
    align-items: flex-start;
  }

  &__type {
    flex: 1;
    min-width: 0;
    margin-right: 20rpx;
  }

  &__type-icon {
    flex-shrink: 0;
    width: 76rpx;
    height: 76rpx;
    margin-right: 22rpx;
    border-radius: $radius-full;
  }

  &__type-icon--lost {
    background: #ffe8ec;
  }

  &__type-icon--run {
    background: #e8fbdf;
  }

  &__type-icon--second {
    background: #e5f3ff;
  }

  &__type-img {
    width: 36rpx;
    height: 36rpx;
  }

  &__title-wrap {
    flex: 1;
    min-width: 0;
  }

  &__type-text {
    display: block;
    color: #0069b7;
    font-size: 22rpx;
  }

  &__title {
    display: block;
    margin-top: 6rpx;
    color: #172852;
    font-size: 32rpx;
    line-height: 1.35;
  }

  &__status {
    flex-shrink: 0;
    min-width: 104rpx;
    height: 56rpx;
    padding: 0 18rpx;
    border-radius: 28rpx;
    font-size: 22rpx;
    line-height: 56rpx;
    text-align: center;
  }

  &__status--pending {
    background: #e8edff;
    color: #667597;
  }

  &__status--active {
    background: #e8f6dc;
    color: #217a0a;
  }

  &__status--inactive {
    background: #e9eefc;
    color: #667597;
  }

  &__summary,
  &__run-panel {
    margin-top: 30rpx;
  }

  &__image {
    flex-shrink: 0;
    width: 184rpx;
    height: 184rpx;
    margin-right: 26rpx;
    border-radius: 16rpx;
    background: #eef3ff;
  }

  &__image-empty {
    color: #0069b7;
    font-size: 24rpx;
  }

  &__copy {
    flex: 1;
    min-width: 0;
  }

  &__desc {
    display: block;
    color: #40527d;
    font-size: 26rpx;
    line-height: 1.55;
  }

  &__second-price {
    display: block;
    margin-top: 18rpx;
    color: #667597;
    font-size: 28rpx;
    text-decoration: line-through;
  }

  &__lost-state {
    display: block;
    margin-top: 18rpx;
    color: #0069b7;
    font-size: 30rpx;
    font-weight: $font-weight-bold;
  }

  &__run-panel {
    height: 96rpx;
    padding: 0 26rpx;
    border-radius: 14rpx;
    background: #f0f3ff;
  }

  &__run-time {
    color: #53658f;
    font-size: 24rpx;
  }

  &__small-icon {
    width: 30rpx;
    height: 30rpx;
    margin-right: 12rpx;
  }

  &__reward {
    color: #0069b7;
    font-size: 34rpx;
  }

  &__actions {
    margin-top: 30rpx;
  }

  &__action,
  &__detail {
    height: 72rpx;
    margin: 0;
    padding: 0;
    border-radius: 12rpx;
    font-size: 26rpx;
    line-height: 72rpx;
  }

  &__action {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 48%;
  }

  &__action--edit {
    background: #dce7ff;
    color: #172852;
  }

  &__action--danger {
    background: #fff1f3;
    color: #c0182f;
  }

  &__action--primary {
    width: 100%;
    background: #ffffff;
    color: #0069b7;
    box-shadow: inset 0 0 0 2rpx rgba(0, 105, 183, 0.24);
  }

  &__action-icon {
    width: 28rpx;
    height: 28rpx;
    margin-right: 10rpx;
  }

  &__detail {
    width: 100%;
    margin-top: 18rpx;
    background: #e9eefc;
    color: #172852;
  }
}
</style>
