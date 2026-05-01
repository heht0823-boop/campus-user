<template>
  <view class="page-container publishes-page">
    <view class="page-header">
      <AppHeader title="我的发布" show-back>
        <template #right>
          <view class="publishes-page__publish" @tap="go('/pages/life/publish')">
            <image src="/static/icons/publish.png" mode="aspectFit" />
          </view>
        </template>
      </AppHeader>
    </view>

    <view class="page-body publishes-page__body">
      <view class="publishes-page__seg">
        <text
          v-for="item in tabs"
          :key="item.value"
          :class="{ 'publishes-page__seg-active': tabType === item.value }"
          @tap="switchType(item.value)"
        >
          {{ item.text }}
        </text>
      </view>

      <StateBlock
        v-if="businessStore.isLoading || businessStore.error || !businessStore.publishes.length"
        :loading="businessStore.isLoading"
        :error="businessStore.error"
        :empty="!businessStore.isLoading && !businessStore.publishes.length"
        empty-text="暂无发布记录"
        @retry="loadPublishes"
      />

      <view v-else class="publishes-page__list">
        <view
          v-for="item in businessStore.publishes"
          :key="`${item.moduleType || item.type || 'publish'}-${item.id}`"
          class="publishes-page__card"
          @tap="openPublish(item)"
        >
          <IconBox class="publishes-page__icon" :src="iconFor(item)" />
          <view class="publishes-page__content">
            <view class="publishes-page__head">
              <text class="publishes-page__tag">{{ typeText(item) }}</text>
              <text class="publishes-page__time ellipsis">{{ item.createTime || item.deadline || "" }}</text>
            </view>
            <text class="publishes-page__title ellipsis-2">{{ titleText(item) }}</text>
            <text class="publishes-page__desc ellipsis">{{ descText(item) }}</text>
          </view>
          <image class="publishes-page__arrow" src="/static/icons/arrow_right.png" mode="aspectFit" />
        </view>
      </view>
    </view>
    <TabShell active="/pages/mine/index" />
  </view>
</template>

<script setup>
import { onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import IconBox from "@/components/IconBox.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useBusinessStore } from "@/store/business";

const businessStore = useBusinessStore();
const tabType = ref("publish");
const tabs = [
  { text: "我发布的", value: "publish" },
  { text: "我接单的", value: "accept" },
];

async function loadPublishes() {
  try {
    await businessStore.fetchPublishes({
      tabType: tabType.value,
      page: 1,
      pageSize: 20,
    });
  } catch (error) {}
}

function switchType(value) {
  tabType.value = value;
  loadPublishes();
}

function go(path) {
  uni.navigateTo({ url: path });
}

function moduleType(item = {}) {
  return item.moduleType || item.type || item.businessType || "";
}

function typeText(item) {
  const type = moduleType(item);
  if (type === "lost") return "失物招领";
  if (type === "run") return "校园跑腿";
  if (type === "second") return "二手交易";
  return tabType.value === "accept" ? "接单记录" : "发布记录";
}

function iconFor(item) {
  const type = moduleType(item);
  if (type === "run") return "/static/icons/order.png";
  if (type === "second") return "/static/icons/publish.png";
  return "/static/icons/publish.png";
}

function titleText(item = {}) {
  return item.title || item.name || item.businessTitle || item.description || "未命名内容";
}

function descText(item = {}) {
  return item.description || item.content || item.location || item.startLocation || item.endLocation || "暂无描述";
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

onMounted(loadPublishes);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.publishes-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__publish {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44rpx;
    height: 44rpx;
  }

  &__publish image {
    width: 40rpx;
    height: 40rpx;
  }

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-48;
  }

  &__seg {
    display: flex;
    height: 92rpx;
    margin-bottom: $spacing-32;
    padding: $spacing-10;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__seg text {
    flex: 1;
    height: 72rpx;
    border-radius: $radius-lg;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 72rpx;
    text-align: center;
  }

  &__seg-active {
    background: $surface_container_lowest;
    color: $primary !important;
    font-weight: $font-weight-medium;
  }

  &__card {
    display: flex;
    align-items: center;
    min-height: 168rpx;
    margin-bottom: $spacing-24;
    padding: $spacing-28;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-sm;
  }

  &__icon {
    flex-shrink: 0;
    width: 72rpx;
    height: 72rpx;
    margin-right: $spacing-24;
  }

  &__content {
    flex: 1;
    min-width: 0;
  }

  &__head {
    display: flex;
    align-items: center;
    min-width: 0;
  }

  &__tag {
    flex-shrink: 0;
    padding: $spacing-4 $spacing-16;
    border-radius: $radius-xl;
    background: $bg-success;
    color: $tertiary;
    font-size: $font-size-xs-rpx;
  }

  &__time {
    margin-left: $spacing-16;
    color: $text-placeholder;
    font-size: $font-size-xs-rpx;
  }

  &__title {
    display: block;
    margin-top: $spacing-14;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__desc {
    display: block;
    margin-top: $spacing-10;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__arrow {
    flex-shrink: 0;
    width: 28rpx;
    height: 28rpx;
    margin-left: $spacing-16;
  }
}
</style>
