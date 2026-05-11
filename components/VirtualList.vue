<script>
import { computed, defineComponent, h, ref } from "vue";

export default defineComponent({
  name: "VirtualList",
  props: {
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
  },
  emits: [
    "loadmore",
    "refresh",
    "refresherpulling",
    "refresherrestore",
    "refresherabort",
  ],
  setup(props, { slots, emit }) {
    const scrollY = ref(0);
    let scrollTimer = null;

    const scrollStyle = computed(() => {
      const hVal =
        typeof props.height === "number" ? props.height + "px" : props.height;
      return { height: hVal };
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
      return Math.max(
        0,
        Math.floor(scrollY.value / props.itemH) - props.buffer,
      );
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
      }, 50);
    }

    function onScrollToLower() {
      if (props.loading) return;
      if (props.total > 0 && props.list.length >= props.total) return;
      emit("loadmore");
    }

    return () => {
      const items = visibleList.value.map((item, vi) => {
        const idx = startIdx.value + vi;
        const key = itemKey(item, idx);
        const slotContent = slots.item ? slots.item({ item, index: idx }) : [];
        return h("view", { id: key, key }, slotContent);
      });

      const content = h(
        "view",
        {
          class: "vl__content",
          style: { paddingTop: padTop.value + "px" },
        },
        items,
      );

      const phantom = h(
        "view",
        {
          class: "vl__phantom",
          style: { height: totalH.value + "px" },
        },
        [content],
      );

      const children = [phantom];

      if (props.loading) {
        children.push(
          h("view", { class: "vl__loading flex-center" }, [
            h("view", { class: "vl__spinner" }),
            h("text", { class: "vl__text" }, "正在加载..."),
          ]),
        );
      } else if (noMore.value && props.total > 0 && !props.loading) {
        children.push(
          h("view", { class: "vl__nomore flex-center" }, [
            h("view", { class: "vl__line" }),
            h("text", { class: "vl__text" }, "暂时没有更多了"),
            h("view", { class: "vl__line" }),
          ]),
        );
      }

      return h(
        "scroll-view",
        {
          class: "vl",
          style: scrollStyle.value,
          scrollY: true,
          lowerThreshold: props.lowerThreshold,
          refresherEnabled: props.refresherEnabled,
          refresherTriggered: props.refresherTriggered,
          onScroll: onScroll,
          onScrolltolower: onScrollToLower,
          onRefresherrefresh: () => emit("refresh"),
        },
        children,
      );
    };
  },
});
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
