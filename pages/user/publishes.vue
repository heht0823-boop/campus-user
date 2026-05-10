<template>
  <view class="page-container publishes-page">
    <view class="page-header">
      <AppHeader title="我的发布" show-back>
        <template #right>
          <view class="publishes-page__publish" @tap="go(publishPath)">
            <image
              class="publishes-page__publish-icon"
              src="/static/icons/publish.png"
              mode="aspectFit"
            />
          </view>
        </template>
      </AppHeader>
    </view>

    <view class="page-body publishes-page__body">
      <view class="publishes-page__seg">
        <text
          v-for="item in tabs"
          :key="item.value"
          class="publishes-page__seg-item"
          :class="{ 'publishes-page__seg-active': tabType === item.value }"
          @tap="switchType(item.value)"
        >
          {{ item.text }}
        </text>
      </view>

      <StateBlock
        v-if="
          businessStore.isLoading ||
          businessStore.error ||
          !displayPublishes.length
        "
        :loading="businessStore.isLoading"
        :error="businessStore.error"
        :empty="!businessStore.isLoading && !displayPublishes.length"
        empty-text="暂无发布记录"
        @retry="loadPublishes"
      />

      <view v-else class="publishes-page__list">
        <view
          v-for="item in displayPublishes"
          :key="`${moduleType(item)}-${item.id}`"
          class="publishes-page__card"
        >
          <PublishManageCard
            :item="item"
            @detail="openPublish"
            @edit="editPublish"
            @remove="removePublish"
            @republish="republishItem"
          />
        </view>
        <LoadMore
          :loading="businessStore.isLoading"
          :has-more="displayPublishes.length < businessStore.total"
          :total="businessStore.total"
          :current-length="displayPublishes.length"
          @loadmore="loadMorePublishes"
        />
      </view>
    </view>
    <TabShell active="/pages/mine/index" />
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import PublishManageCard from "@/components/life/PublishManageCard.vue";
import LoadMore from "@/components/LoadMore.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useBusinessStore } from "@/store/business";

const businessStore = useBusinessStore();
const tabType = ref("lost");
const tabs = [
  { text: "失物招领", value: "lost" },
  { text: "校园跑腿", value: "run" },
  { text: "二手交易", value: "second" },
];
const displayPublishes = computed(() => {
  const list = businessStore.publishes;
  return list.filter((item) => moduleType(item) === tabType.value);
});
const publishPath = computed(() => {
  const map = {
    lost: "/pages/life/publish-lost",
    run: "/pages/life/publish-errand",
    second: "/pages/life/publish-second",
  };
  return map[tabType.value] || "/pages/life/publish";
});

async function loadPublishes(page = 1) {
  try {
    await businessStore.fetchPublishes({
      tabType: "publish",
      page,
      pageSize: businessStore.size || 20,
    });
  } catch (error) {}
}

function loadMorePublishes() {
  const nextPage = businessStore.page + 1;
  businessStore.fetchPublishes({
    tabType: "publish",
    page: nextPage,
    pageSize: businessStore.size || 20,
  });
}

function switchType(value) {
  tabType.value = value;
}

function go(path) {
  uni.navigateTo({ url: path });
}

function moduleType(item = {}) {
  return item.moduleType || item.type || item.businessType || "";
}

function openPublish(item) {
  const routeMap = {
    lost: "/pages/life/lost-detail",
    run: "/pages/life/run-detail",
    second: "/pages/life/second-detail",
  };
  const target = routeMap[moduleType(item)];
  if (!target || !item.id) return;
  businessStore.detail = item;
  uni.navigateTo({ url: `${target}?id=${item.id}` });
}

function editPublish(item) {
  const editMap = {
    lost: "/pages/life/publish-lost",
    run: "/pages/life/publish-errand",
    second: "/pages/life/publish-second",
  };
  const target = editMap[moduleType(item)];
  if (!target) return;
  businessStore.detail = item;
  uni.navigateTo({ url: `${target}?id=${item.id}&mode=edit` });
}

function removePublish() {
  uni.showToast({ title: "已下架", icon: "none" });
}

function republishItem(item) {
  editPublish(item);
}

onMounted(loadPublishes);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.publishes-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: #f5f6ff;

  &__publish {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44rpx;
    height: 44rpx;
  }

  &__publish-icon {
    width: 40rpx;
    height: 40rpx;
  }

  &__body {
    padding: 24rpx 44rpx 54rpx;
  }

  &__seg {
    display: flex;
    height: 92rpx;
    margin-bottom: 36rpx;
    padding: $spacing-10;
    border-radius: 28rpx;
    background: #e9eefc;
  }

  &__seg-item {
    flex: 1;
    height: 72rpx;
    border-radius: 20rpx;
    color: #667597;
    font-size: 26rpx;
    line-height: 72rpx;
    text-align: center;
  }

  &__seg-active {
    background: #ffffff;
    color: #0069b7 !important;
    font-weight: $font-weight-medium;
    box-shadow: 0 10rpx 28rpx rgba(52, 76, 136, 0.06);
  }

  &__card {
    margin-bottom: 46rpx;
  }
}
</style>
