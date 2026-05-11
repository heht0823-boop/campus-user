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

      <VirtualList
        v-else
        :list="displayList"
        :item-h="150"
        :height="'calc(100vh - 340rpx)'"
        :loading="businessStore.isLoading"
        :total="businessStore.total"
        :page-size="businessStore.size || 20"
        @loadmore="loadMore"
      >
        <template #default="{ item, index }">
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
      </VirtualList>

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
import AppHeader from "@/components/AppHeader.vue";
import ErrandCard from "@/components/life/ErrandCard.vue";
import LostFoundCard from "@/components/life/LostFoundCard.vue";
import VirtualList from "@/components/VirtualList.vue";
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
  }

  &__tabs text {
    height: 72rpx;
    padding: 0 20rpx;
    border-bottom: 6rpx solid transparent;
    font-size: 30rpx;
  }

  &__tab--active {
    color: $primary;
    border-bottom-color: $primary !important;
  }

  &__module-card {
    margin-bottom: 24rpx;
  }

  &__fab {
    position: fixed;
    right: 54rpx;
    bottom: 220rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100rpx;
    height: 100rpx;
    border-radius: 50%;
    background: linear-gradient(135deg, #0069b7, #55a9ff);
    box-shadow: 0 12rpx 40rpx rgba(0, 105, 183, 0.32);
  }
}
</style>
