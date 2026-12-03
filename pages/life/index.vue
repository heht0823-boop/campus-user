<template>
  <view class="page-container life-page">
    <view class="page-header">
      <AppHeader title="生活服务">
        <template #right>
          <view class="life-page__search" @tap="go('/pages/search/index')">
            <image
              src="/static/icons/search.png"
              class="life-page__icon"
              mode="aspectFit"
            />
          </view>
        </template>
      </AppHeader>
    </view>

    <view class="page-body life-page__body">
      <view class="life-page__tabs flex-around">
        <text
          v-for="item in tabs"
          :key="item.value"
          :class="{ 'life-page__tab--active': moduleType === item.value }"
          @tap="switchTab(item.value)"
        >
          {{ item.text }}
        </text>
      </view>

      <StateBlock
        v-if="loading && !list.length"
        :loading="true"
      />

      <StateBlock
        v-else-if="error && !list.length"
        :error="error"
        @retry="loadFirstPage"
      />

      <template v-else-if="list.length">
        <view
          v-for="(item, index) in list"
          :key="moduleOf(item) + '-' + item.id"
          class="life-page__module-card"
        >
          <LostFoundCard
            v-if="moduleOf(item) === 'lost'"
            :item="item"
            @select="openItem(item)"
          />
          <ErrandCard
            v-else-if="moduleOf(item) === 'run'"
            :item="item"
            @select="openItem(item)"
            @action="openItem(item)"
          />
          <SecondHandCard
            v-else
            :item="item"
            :index="index"
            @select="openItem(item)"
          />
        </view>

        <LoadMore
          :loading="loading && list.length > 0"
          :finished="finished"
          :current-length="list.length"
          always-show
        />
      </template>

      <StateBlock
        v-else
        :empty="true"
        :empty-text="emptyText"
      />

      <button aria-label="发布信息" class="life-page__fab" @tap="go(publishPath)">
        <image
          src="/static/icons/plus.png"
          class="life-page__icon"
          mode="aspectFit"
        />
      </button>
    </view>
    <TabShell active="/pages/life/index" />
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import ErrandCard from "@/components/life/ErrandCard.vue";
import LostFoundCard from "@/components/life/LostFoundCard.vue";
import SecondHandCard from "@/components/life/SecondHandCard.vue";
import LoadMore from "@/components/LoadMore.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useBusinessStore } from "@/store/business";
import { usePagingList } from "@/composables/usePagingList";

const businessStore = useBusinessStore();
const moduleType = ref("all");
const tabs = [
  { text: "全部", value: "all" },
  { text: "失物招领", value: "lost" },
  { text: "校园跑腿", value: "run" },
  { text: "二手交易", value: "second" },
];

const publishPath = computed(() => {
  const map = {
    lost: "/pages/life/publish-lost",
    run: "/pages/life/publish-errand",
    second: "/pages/life/publish-second",
  };
  return map[moduleType.value] || "/pages/life/publish";
});

const emptyText = computed(() => {
  const map = {
    lost: "暂无失物招领",
    run: "暂无校园跑腿",
    second: "暂无二手交易",
  };
  return map[moduleType.value] || "暂无生活服务数据";
});

function moduleOf(item = {}) {
  return item.moduleType || item.type || item.businessType || "";
}

const {
  list,
  loading,
  finished,
  error,
  loadFirstPage,
} = usePagingList({
  requestFn: (page, pageSize) =>
    businessStore.fetchList({
      moduleType: moduleType.value,
      page,
      pageSize,
      append: page > 1,
    }),
  pageSize: 20,
  getList: (res) => res.list || [],
  getTotal: (res) => res.total || 0,
});

async function switchTab(value) {
  if (moduleType.value === value) return;
  moduleType.value = value;
  await loadFirstPage();
}

function go(path) {
  uni.navigateTo({ url: path });
}

function openItem(item) {
  if (!item) return;
  businessStore.detail = item;
  const type = moduleOf(item);
  if (type === "lost") go(`/pages/life/lost-detail?id=${item.id}`);
  if (type === "run") go(`/pages/life/run-detail?id=${item.id}`);
  if (type === "second") go(`/pages/life/second-detail?id=${item.id}`);
}

onMounted(loadFirstPage);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.life-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    position: relative;
    padding: 20rpx 32rpx 76rpx;
  }

  &__search {
    color: $text-primary;
    font-size: $font-size-2xl-rpx;
  }
  &__icon {
    width: 40rpx;
    height: 40rpx;
  }

  &__tabs {
    padding: 6rpx;
    margin-bottom: $spacing-24;
    border: 1rpx solid $border-light;
    border-radius: $radius-pill;
    background: $bg-card;
    box-shadow: $shadow-sm;
    color: $text-secondary;
  }

  &__tabs text {
    flex: 1;
    padding: 18rpx 0;
    font-size: 24rpx;
    line-height: 1.4;
    text-align: center;
    transition: color $duration-fast $ease-out, background $duration-fast $ease-out;
  }

  &__tab--active {
    border-radius: $radius-pill;
    background: $primary-tint;
    color: $primary;
    font-weight: 600;
  }

  &__module-card {
    margin-bottom: 24rpx;
  }

  &__fab {
    position: fixed;
    right: 32rpx;
    bottom: calc(160rpx + env(safe-area-inset-bottom));
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100rpx;
    height: 100rpx;
    border-radius: 50%;
    background: $gradient-primary;
    box-shadow: $shadow-primary;
  }

  &__fab:active {
    transform: scale(0.94);
  }

  &__fab .life-page__icon {
    width: 40rpx;
    height: 40rpx;
    filter: brightness(0) invert(1);
  }
}
</style>
