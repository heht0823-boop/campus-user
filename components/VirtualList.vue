<template>
  <scroll-view
    class="vl"
    scroll-y
    :style="scrollStyle"
    :scroll-into-view="scrollToId"
    :scroll-with-animation="false"
    :lower-threshold="lowerThreshold"
    :refresher-enabled="refresherEnabled"
    :refresher-triggered="refresherTriggered"
    @scroll="onScroll"
    @scrolltolower="onScrollToLower"
    @refresherrefresh="$emit('refresh')"
    @refresherpulling="$emit('refresherpulling', $event)"
    @refresherrestore="$emit('refresherrestore', $event)"
    @refresherabort="$emit('refresherabort', $event)"
  >
    <view class="vl__phantom" :style="{ height: totalH + 'px' }">
      <view class="vl__content" :style="{ paddingTop: padTop + 'px' }">
        <VlItem
          v-for="(item, vi) in visibleList"
          :id="itemKey(item, startIdx + vi)"
          :key="itemKey(item, startIdx + vi)"
          :item="item"
          :index="startIdx + vi"
        >
          <template #default="scope">
            <slot name="item" :item="scope.item" :index="scope.index" />
          </template>
        </VlItem>
      </view>
    </view>

    <view v-if="loading" class="vl__loading flex-center">
      <view class="vl__spinner"></view>
      <text class="vl__text">正在加载...</text>
    </view>

    <view
      v-else-if="noMore && total > 0 && !loading"
      class="vl__nomore flex-center"
    >
      <view class="vl__line"></view>
      <text class="vl__text">暂时没有更多了</text>
      <view class="vl__line"></view>
    </view>
  </scroll-view>
</template>

<script setup>
import { computed, defineComponent, h, ref, watch } from "vue";

const VlItem = defineComponent({
  name: "VlItem",
  props: ["item", "index"],
  setup(props, { slots }) {
    return () => {
      const defaultSlot = slots.default?.();
      return defaultSlot ? h("view", defaultSlot) : null;
    };
  },
});

const props = defineProps({
  list: { type: Array, default: () => [] },
  itemH: { type: Number, required: true },
  height: { type: [String, Number], default: "100%" },
  buffer: { type: Number, default: 4 },
  loading: { type: Boolean, default: false },
  total: { type: Number, default: 0 },
  pageSize: { type: Number, default: 20 },
  refresherEnabled: { type: Boolean, default: false },
  refresherTriggered: { type: Boolean, default: false },
  lowerThreshold: { type: Number, default: 200 },
});

const emit = defineEmits([
  "loadmore",
  "refresh",
  "refresherpulling",
  "refresherrestore",
  "refresherabort",
]);

const scrollY = ref(0);
const scrollToId = ref("");

const scrollStyle = computed(() => {
  if (typeof props.height === "number") return { height: props.height + "px" };
  return { height: props.height };
});

const containerH = computed(() => {
  if (typeof props.height === "number") return props.height;
  const num = parseInt(props.height);
  return isNaN(num) ? 600 : num;
});

const visibleCnt = computed(
  () => Math.ceil(containerH.value / props.itemH) + 1,
);

const startIdx = computed(() => {
  const idx = Math.floor(scrollY.value / props.itemH) - props.buffer;
  return Math.max(0, idx);
});

const endIdx = computed(() => {
  const idx = startIdx.value + visibleCnt.value + props.buffer * 2;
  return Math.min(props.list.length, idx);
});

const visibleList = computed(() =>
  props.list.slice(startIdx.value, endIdx.value),
);

const totalH = computed(() => props.list.length * props.itemH);
const padTop = computed(() => startIdx.value * props.itemH);

const noMore = computed(() => {
  if (props.total > 0) return props.list.length >= props.total;
  return false;
});

function itemKey(item, idx) {
  return `vl-${item?.id || item?.key || idx}`;
}

let scrollTimer = null;
function onScroll(e) {
  const top = e.detail?.scrollTop ?? 0;
  if (scrollTimer) clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => {
    scrollY.value = top;
  }, 50);
}

function onScrollToLower() {
  if (props.loading) return;
  if (props.total > 0 && props.list.length >= props.total) return;
  emit("loadmore");
}

watch(
  () => props.list.length,
  (len, prev) => {
    if (len > prev) {
      scrollToId.value = "";
    }
  },
);

defineExpose({});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.vl {
  width: 100%;
  box-sizing: border-box;

  &__phantom {
    width: 100%;
  }

  &__content {
    width: 100%;
    box-sizing: border-box;
  }

  &__loading,
  &__nomore {
    width: 100%;
    padding: 28rpx 0 32rpx;
  }

  &__spinner {
    width: 32rpx;
    height: 32rpx;
    margin-right: 14rpx;
    border: 4rpx solid #e5e9f2;
    border-top-color: $primary;
    border-radius: 50%;
    animation: vl-spin 0.8s linear infinite;
  }

  &__text {
    color: $text-secondary;
    font-size: 24rpx;
  }

  &__nomore {
    gap: 20rpx;
  }

  &__line {
    flex: 1;
    height: 2rpx;
    background: #e5e9f2;
  }
}

@keyframes vl-spin {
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
</style>
