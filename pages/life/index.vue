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

      <Skeleton v-if="businessStore.isLoading" type="card" :count="4" />

      <StateBlock
        v-else-if="businessStore.error || !displayList.length"
        :error="businessStore.error"
        :empty="!displayList.length"
        :empty-text="emptyText"
        @retry="loadList"
      />

      <view v-else class="life-page__list">
        <template
          v-for="(item, index) in displayList"
          :key="`${item.moduleType}-${item.id}`"
        >
          <view v-if="moduleOf(item) === 'lost'" class="life-page__module-card">
            <LostFoundCard :item="item" @select="openItem" />
          </view>
          <view
            v-else-if="moduleOf(item) === 'run'"
            class="life-page__module-card"
          >
            <ErrandCard :item="item" @select="openItem" @action="openItem" />
          </view>
          <view
            v-else-if="moduleOf(item) === 'second'"
            class="life-page__module-card"
          >
            <SecondHandCard :item="item" :index="index" @select="openItem" />
          </view>
        </template>
        <LoadMore
          :loading="businessStore.isLoading"
          :has-more="displayList.length < businessStore.total"
          :total="businessStore.total"
          :page-size="businessStore.size"
          :current-length="displayList.length"
          @loadmore="loadMore"
        />
      </view>

      <button class="life-page__fab" @tap="go(publishPath)">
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
import { onReachBottom } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import ErrandCard from "@/components/life/ErrandCard.vue";
import LostFoundCard from "@/components/life/LostFoundCard.vue";
import LoadMore from "@/components/LoadMore.vue";
import SecondHandCard from "@/components/life/SecondHandCard.vue";
import Skeleton from "@/components/Skeleton.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useBusinessStore } from "@/store/business";

const businessStore = useBusinessStore();
const moduleType = ref("all");
const tabs = [
  { text: "全部", value: "all" },
  { text: "失物招领", value: "lost" },
  { text: "校园跑腿", value: "run" },
  { text: "二手交易", value: "second" },
];
const displayList = computed(() => {
  if (moduleType.value === "all") return businessStore.list;
  return businessStore.list.filter(
    (item) => moduleOf(item) === moduleType.value,
  );
});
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

async function loadList(page = 1, append = false) {
  try {
    await businessStore.fetchList({
      moduleType: moduleType.value,
      page,
      pageSize: businessStore.size || 20,
      append,
    });
  } catch (error) {}
}

async function loadMore() {
  if (businessStore.isLoading) return;
  const totalPages = Math.ceil(
    businessStore.total / (businessStore.size || 20),
  );
  if (businessStore.page >= totalPages) return;
  await loadList(businessStore.page + 1, true);
}

onReachBottom(() => {
  loadMore();
});

function switchTab(value) {
  if (moduleType.value === value) return;
  moduleType.value = value;
  loadList();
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

function moduleOf(item = {}) {
  return item.moduleType || item.type || item.businessType || "";
}

onMounted(loadList);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.life-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: #f5f6ff;

  &__body {
    position: relative;
    padding: 34rpx 52rpx 56rpx;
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
    height: 72rpx;
    color: #667597;
    font-size: 26rpx;
  }

  &__tab--active {
    position: relative;
    color: #217a0a;
    font-weight: $font-weight-bold;
  }

  &__tab--active::after {
    content: "";
    position: absolute;
    left: 50%;
    bottom: -8rpx;
    width: 8rpx;
    height: 8rpx;
    border-radius: $radius-full;
    background: #217a0a;
    transform: translateX(-50%);
  }

  &__list {
    margin-top: 46rpx;
  }

  &__module-card {
    margin-bottom: 44rpx;
  }

  &__fab {
    position: fixed;
    right: $spacing-40;
    bottom: 190rpx;
    width: 96rpx;
    height: 96rpx;
    border-radius: $radius-full;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-3xl-rpx;
    box-shadow: $shadow-lg;
  }
}
</style>
