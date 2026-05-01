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
        v-if="
          businessStore.isLoading ||
          businessStore.error ||
          !businessStore.list.length
        "
        :loading="businessStore.isLoading"
        :error="businessStore.error"
        :empty="!businessStore.isLoading && !businessStore.list.length"
        empty-text="暂无生活服务数据"
        @retry="loadList"
      />

      <template v-else>
        <view v-if="hero" class="life-page__hero">
          <image
            v-if="hero.image"
            class="life-page__hero-image"
            :src="hero.image"
            mode="aspectFill"
          />
          <view
            v-else
            class="life-page__hero-image life-page__hero-image--empty flex-center"
          >
            <text>{{ typeText(hero.moduleType) }}</text>
          </view>
          <view class="life-page__hero-content">
            <text class="life-page__tag">{{ typeText(hero.moduleType) }}</text>
            <text class="life-page__hero-title ellipsis">{{ hero.title }}</text>
            <text class="life-page__hero-meta">{{ hero.location }}</text>
          </view>
        </view>

        <view
          v-for="item in tailList"
          :key="`${item.moduleType}-${item.id}`"
          class="life-page__card"
          :class="{ 'life-page__card--run': item.moduleType === 'run' }"
        >
          <image
            v-if="item.image"
            class="life-page__card-image"
            :src="item.image"
            mode="aspectFill"
          />
          <view v-else class="life-page__card-image flex-center">
            <text>{{ typeText(item.moduleType).slice(0, 2) }}</text>
          </view>
          <view class="life-page__card-content">
            <text class="life-page__tag">{{ typeText(item.moduleType) }}</text>
            <text class="life-page__card-title ellipsis-2">{{
              item.title
            }}</text>
            <text class="life-page__card-desc ellipsis">{{
              item.description || item.location
            }}</text>
            <text v-if="item.price != null" class="life-page__price"
              >¥{{ item.price }}</text
            >
          </view>
        </view>
      </template>

      <button class="life-page__fab" @tap="go('/pages/life/publish')">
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
const hero = computed(() => businessStore.list[0]);
const tailList = computed(() => businessStore.list.slice(1));

async function loadList() {
  try {
    await businessStore.fetchList({
      moduleType: moduleType.value,
      page: 1,
      pageSize: 20,
    });
  } catch (error) {}
}

function switchTab(value) {
  if (value === "lost") {
    go("/pages/life/lost");
    return;
  }
  if (value === "run") {
    go("/pages/life/errand");
    return;
  }
  if (value === "second") {
    go("/pages/life/secondhand");
    return;
  }
  moduleType.value = value;
  loadList();
}

function go(path) {
  uni.navigateTo({ url: path });
}

function typeText(type) {
  if (type === "lost") return "失物招领";
  if (type === "run") return "校园跑腿";
  if (type === "second") return "二手闲置";
  return "生活服务";
}

onMounted(loadList);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.life-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    position: relative;
    padding: $spacing-16 $spacing-32 $spacing-48;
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
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__tab--active {
    color: $tertiary;
    font-weight: $font-weight-bold;
  }

  &__hero {
    margin-top: $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
    overflow: hidden;
  }

  &__hero-image {
    width: 100%;
    height: 360rpx;
    background: $surface_container;
  }

  &__hero-image--empty,
  &__card-image {
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__hero-content {
    padding: $spacing-32;
  }

  &__tag {
    display: inline-block;
    padding: $spacing-6 $spacing-18;
    border-radius: $radius-xl;
    background: $bg-success;
    color: $tertiary;
    font-size: $font-size-xs-rpx;
  }

  &__hero-title,
  &__card-title {
    display: block;
    margin-top: $spacing-16;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__hero-meta,
  &__card-desc {
    display: block;
    margin-top: $spacing-12;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__card {
    display: flex;
    align-items: center;
    margin-top: $spacing-32;
    padding: $spacing-28;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__card--run {
    background: $surface_container_low;
  }

  &__card-image {
    width: 160rpx;
    height: 160rpx;
    margin-right: $spacing-28;
    border-radius: $radius-lg;
    background: $surface_container;
  }

  &__card-content {
    flex: 1;
    min-width: 0;
  }

  &__price {
    display: block;
    margin-top: $spacing-12;
    color: $primary;
    font-size: $font-size-xl-rpx;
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
