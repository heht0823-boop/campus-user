<template>
  <view v-if="visible" class="load-more">
    <view v-if="loading" class="load-more__loading flex-center">
      <view class="load-more__spinner"></view>
      <text class="load-more__text">正在加载...</text>
    </view>
    <view v-else-if="noMore" class="load-more__nomore flex-center">
      <view class="load-more__line"></view>
      <text class="load-more__text">暂时没有更多了</text>
      <view class="load-more__line"></view>
    </view>
    <view v-else class="load-more__tip flex-center" @tap="$emit('loadmore')">
      <text class="load-more__text">上拉加载更多</text>
    </view>
  </view>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  loading: { type: Boolean, default: false },
  hasMore: { type: Boolean, default: true },
  finished: { type: Boolean, default: false },
  total: { type: Number, default: 0 },
  pageSize: { type: Number, default: 20 },
  currentLength: { type: Number, default: 0 },
  alwaysShow: { type: Boolean, default: false },
});

defineEmits(["loadmore"]);

const noMore = computed(() => {
  if (props.finished) return true;
  if (props.total > 0) {
    return props.currentLength >= props.total;
  }
  return !props.hasMore;
});

const visible = computed(() => {
  return props.alwaysShow || props.currentLength > 0 || props.loading;
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.load-more {
  padding: $spacing-32 $spacing-24;
  margin-top: $spacing-20;

  &__loading,
  &__nomore,
  &__tip {
    width: 100%;
  }

  &__spinner {
    width: 36rpx;
    height: 36rpx;
    margin-right: $spacing-16;
    border: 4rpx solid $surface_container_high;
    border-top-color: $primary;
    border-radius: 50%;
    animation: load-more-spin 0.8s linear infinite;
  }

  &__text {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__nomore {
    gap: $spacing-20;
  }

  &__line {
    width: 48rpx;
    height: 2rpx;
    background: $surface_container_high;
  }
}

@keyframes load-more-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}
@media (prefers-reduced-motion: reduce) {
  .load-more__spinner { animation: none; }
}
</style>
