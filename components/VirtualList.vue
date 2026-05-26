<template>
  <scroll-view
    class="vl"
    scroll-y
    :style="scrollStyle"
    :lower-threshold="lowerThreshold"
    :refresher-enabled="refresherEnabled"
    :refresher-triggered="refresherTriggered"
    @scroll="onScroll"
    @scrolltolower="onScrollToLower"
    @refresherrefresh="$emit('refresh')"
  >
    <view class="vl__phantom" :style="{ height: totalH + 'px' }">
      <view class="vl__content" :style="{ paddingTop: padTop + 'px' }">
        <view
          v-for="(item, vi) in visibleList"
          :key="itemKey(item, startIdx + vi)"
          class="vl__item"
        >
          <VlItem
            :item="item"
            :index="startIdx + vi"
            :render-item="renderItem"
          />
        </view>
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
import { computed, ref, defineComponent, h } from "vue";

const VlItem = defineComponent({
  name: "VlItem",
  props: {
    item: { default: null },
    index: { type: Number, default: 0 },
    renderItem: { type: Function, default: null },
  },
  setup(props) {
    return () => {
      if (typeof props.renderItem !== "function") {
        return h("view");
      }
      try {
        const vn = props.renderItem(props.item, props.index);
        if (Array.isArray(vn)) {
          return h("view", vn);
        }
        return vn || h("view");
      } catch (e) {
        console.error("VirtualList renderCard error:", e);
        return h("view", { class: "vl__error" }, [h("text", "卡片加载错误")]);
      }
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
  renderItem: { type: Function, default: null },
});

const emit = defineEmits(["loadmore", "refresh"]);

const scrollY = ref(0);
let scrollTimer = null;

const scrollStyle = computed(() => {
  const hVal =
    typeof props.height === "number" ? props.height + "px" : props.height;
  return { height: hVal };
});

let winInfo = null;
try {
  winInfo = uni.getWindowInfo();
} catch (e) {}

const containerH = computed(() => {
  if (typeof props.height === "number") return props.height;
  const str = String(props.height);
  try {
    const info = winInfo || uni.getWindowInfo();
    const windowHeight = info.windowHeight || 600;
    const windowWidth = info.windowWidth || 375;
    const calcMatch = str.match(/calc\(\s*100vh\s*-\s*(\d+)rpx\s*\)/);
    if (calcMatch) {
      const pxDeduct = (parseInt(calcMatch[1]) / 750) * windowWidth;
      return Math.max(200, Math.floor(windowHeight - pxDeduct));
    }
    const pctMatch = str.match(/^(\d+(?:\.\d+)?)%$/);
    if (pctMatch) {
      return Math.floor((parseFloat(pctMatch[1]) / 100) * windowHeight);
    }
  } catch (e) {}
  const num = parseInt(str);
  return isNaN(num) ? 600 : num;
});

const visibleCnt = computed(
  () => Math.ceil(containerH.value / props.itemH) + 1,
);

const startIdx = computed(() => {
  return Math.max(0, Math.floor(scrollY.value / props.itemH) - props.buffer);
});

const endIdx = computed(() => {
  return Math.min(
    props.list.length,
    startIdx.value + visibleCnt.value + props.buffer * 2,
  );
});

const visibleList = computed(() =>
  props.list.slice(startIdx.value, endIdx.value),
);

const totalH = computed(() => props.list.length * props.itemH);
const padTop = computed(() => startIdx.value * props.itemH);

const noMore = computed(
  () => props.total > 0 && props.list.length >= props.total,
);

function itemKey(item, idx) {
  return `vl-${item?.id || item?.key || idx}`;
}

function onScroll(e) {
  const top = e.detail?.scrollTop ?? 0;
  if (scrollTimer) clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => {
    scrollY.value = top;
  }, 30);
}

function onScrollToLower() {
  if (props.loading) return;
  if (props.total > 0 && props.list.length >= props.total) return;
  if (!props.list.length) return;
  emit("loadmore");
}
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

  &__item {
    width: 100%;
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

  &__error {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    padding: 32rpx 0;
    color: $text-secondary;
    font-size: 24rpx;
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
