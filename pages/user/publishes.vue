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

      <VirtualList
        v-else
        :list="displayPublishes"
        :item-h="110"
        :height="'calc(100vh - 340rpx)'"
        :loading="businessStore.isLoading"
        :total="businessStore.total"
        :page-size="businessStore.size || 20"
        @loadmore="loadMorePublishes"
      >
        <template #default="{ item }">
          <view class="publishes-page__card">
            <PublishManageCard
              :item="item"
              @detail="openPublish"
              @edit="editPublish"
              @remove="removePublish"
              @republish="republishItem"
            />
          </view>
        </template>
      </VirtualList>
    </view>
    <TabShell active="/pages/mine/index" />
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import PublishManageCard from "@/components/life/PublishManageCard.vue";
import VirtualList from "@/components/VirtualList.vue";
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
  uni.navigateTo({ url: target });
}

function removePublish(item) {
  uni.showModal({
    title: "删除确认",
    content: "确定要删除该发布吗？",
    success: async (res) => {
      if (res.confirm) {
        try {
          await businessStore.removePublish(item.id);
          uni.showToast({ title: "删除成功", icon: "none" });
          loadPublishes();
        } catch (error) {
          uni.showToast({ title: "删除失败", icon: "none" });
        }
      }
    },
  });
}

function republishItem(item) {
  businessStore.detail = item;
  const map = {
    lost: "/pages/life/publish-lost",
    run: "/pages/life/publish-errand",
    second: "/pages/life/publish-second",
  };
  const target = map[moduleType(item)];
  if (target) uni.navigateTo({ url: target });
}

onMounted(loadPublishes);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.publishes-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: #f5f6ff;

  &__body {
    padding: 24rpx 52rpx 54rpx;
  }

  &__publish {
    width: 50rpx;
    height: 50rpx;
  }

  &__publish-icon {
    width: 100%;
    height: 100%;
  }

  &__seg {
    display: flex;
    height: 96rpx;
    margin-bottom: 36rpx;
    padding: 10rpx;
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
    background: #fff;
    color: #0069b7;
  }

  &__card {
    margin-bottom: 24rpx;
  }
}
</style>
