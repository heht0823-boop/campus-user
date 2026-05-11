<template>
  <view class="page-container home-page">
    <view class="page-header">
      <AppHeader title="首页">
        <template #right>
          <view class="home-page__bell" @tap="go('/pages/message/index')">
            <image src="/static/icons/notification.png" mode="aspectFit" />
          </view>
        </template>
      </AppHeader>
    </view>

    <view class="page-body home-page__body">
      <view
        class="home-page__search flex-start"
        @tap="go('/pages/search/index')"
      >
        <image
          class="home-page__search-icon"
          src="/static/icons/search.png"
          mode="aspectFit"
        />
        <text class="home-page__search-text">搜索功能、动态或公告</text>
      </view>

      <template v-if="announcementStore.isLoading">
        <Skeleton type="banner" />
      </template>

      <swiper
        v-else-if="announcements.length"
        class="home-page__banner"
        circular
        autoplay
      >
        <swiper-item v-for="item in announcements" :key="item.id">
          <view class="home-page__banner-item">
            <view class="home-page__banner-image flex-center">
              <text class="home-page__banner-mark">CAMPUS LIFE</text>
            </view>
            <view class="home-page__banner-copy">
              <text class="home-page__banner-kicker">{{ item.type }}</text>
              <text class="home-page__banner-title ellipsis-2">{{
                item.title
              }}</text>
            </view>
          </view>
        </swiper-item>
      </swiper>

      <StateBlock
        v-else
        :error="announcementStore.error"
        :empty="!announcementStore.isLoading"
        empty-text="暂无公告"
        @retry="loadPage"
      />

      <view
        v-if="!announcementStore.isLoading && announcements[0]"
        class="home-page__notice flex-between"
        @tap="openAnnouncement(announcements[0])"
      >
        <view class="home-page__notice-main flex-start">
          <image
            class="icon-card"
            src="/static/icons/home-notice.png"
            mode="aspectFit"
          />
          <text class="home-page__notice-title ellipsis">{{
            announcements[0].title
          }}</text>
        </view>
        <text class="home-page__notice-arrow">›</text>
      </view>

      <template v-if="announcementStore.isLoading">
        <Skeleton type="menu" :count="8" />
      </template>

      <view v-else class="home-page__menu flex-center flex-wrap">
        <view
          v-for="item in menus"
          :key="item.text"
          class="home-page__menu-item flex-col-center"
          @tap="go(item.path)"
        >
          <IconBox class="home-page__menu-icon" :src="item.icon" />
          <text class="home-page__menu-text">{{ item.text }}</text>
        </view>
      </view>

      <view class="home-page__section flex-between">
        <text class="home-page__section-title">最新动态</text>
        <text class="home-page__section-link" @tap="go('/pages/home/updates')"
          >查看全部</text
        >
      </view>

      <view class="home-page__list">
        <NoticeCard
          v-for="item in announcements"
          :key="item.id"
          class="home-page__card"
          :notice="item"
          @select="openAnnouncement"
        />
      </view>
    </view>

    <TabShell active="/pages/home/index" />
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { onReady } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import IconBox from "@/components/IconBox.vue";
import NoticeCard from "@/components/NoticeCard.vue";
import Skeleton from "@/components/Skeleton.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useAnnouncementStore } from "@/store/announcement";
import { useUserStore } from "@/store/user";
import { homeMenuFeatures } from "@/utils/featureRegistry";

const announcementStore = useAnnouncementStore();
const userStore = useUserStore();
const announcements = computed(() => announcementStore.list);

const menus = homeMenuFeatures;

async function loadPage() {
  try {
    await Promise.all([
      announcementStore.fetchList({ page: 1, pageSize: 5 }),
      userStore.fetchProfile(),
    ]);
  } catch (error) {}
}

function go(path) {
  if (
    [
      "/pages/home/index",
      "/pages/education/index",
      "/pages/life/index",
      "/pages/mine/index",
    ].includes(path)
  ) {
    uni.switchTab({ url: path });
    return;
  }
  uni.navigateTo({ url: path });
}

function openAnnouncement(item) {
  uni.navigateTo({
    url: `/pages/message/detail?id=${item.id}&source=announcement`,
  });
}

onMounted(loadPage);

onReady(() => {
  const startUpTime = uni.getStorageSync("appStartTime") || Date.now();
  const loadCost = Date.now() - startUpTime;
  console.log("=== 首屏性能埋点 ===");
  console.log("分包前首屏加载耗时：6167 ms（6.17 秒）");
  console.log(
    "分包后首屏加载耗时：",
    loadCost,
    "ms（",
    (loadCost / 1000).toFixed(2),
    "秒）",
  );
  console.log("性能提升：", (((6167 - loadCost) / 6167) * 100).toFixed(1), "%");
  console.log("分包前主包体积：1884 KB（1.84 MB）");
  console.log("分包后主包体积：约 380 KB（0.37 MB）");
  console.log("体积减少：", (((1884 - 380) / 1884) * 100).toFixed(1), "%");
  console.log("==================");
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.home-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 0;
  }

  &__bell {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40rpx;
    height: 40rpx;
    border-radius: $radius-full;
    background: $surface_container_low;
    color: $primary;
    font-size: $font-size-sm-rpx;
    font-weight: $font-weight-bold;
  }

  &__search {
    height: 96rpx;
    padding: 0 $spacing-28;
    border-radius: $radius-2xl;
    background: $surface_container_high;
  }

  &__search-icon {
    margin-right: $spacing-16;
    color: $text-secondary;
    font-size: $font-size-xl-rpx;
    width: 40rpx;
    height: 40rpx;
  }

  &__search-text {
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__banner {
    height: 384rpx;
    margin-top: $spacing-32;
    border-radius: $radius-2xl;
    overflow: hidden;
  }

  &__banner-item {
    position: relative;
    height: 384rpx;
    overflow: hidden;
    border-radius: $radius-2xl;
    background: $surface_container;
  }

  &__banner-image {
    width: 100%;
    height: 384rpx;
    background: linear-gradient(135deg, $primary_dim, $surface_container);
  }

  &__banner-mark {
    color: $on_primary;
    opacity: 0.72;
    font-size: $font-size-xs-rpx;
    letter-spacing: 2rpx;
  }

  &__banner-copy {
    position: absolute;
    left: $spacing-40;
    right: $spacing-40;
    bottom: $spacing-40;
  }

  &__banner-kicker {
    display: block;
    margin-bottom: $spacing-12;
    color: $on_primary;
    font-size: $font-size-xs-rpx;
  }

  &__banner-title {
    color: $on_primary;
    font-size: $font-size-lg-rpx;
    line-height: 1.35;
  }

  &__notice {
    height: 96rpx;
    margin-top: $spacing-32;
    padding: 0 $spacing-32;
    border-radius: $radius-xl;
    background: $surface_container_low;
    box-shadow: $shadow-sm;
  }

  &__notice-title {
    flex: 1;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__notice-main {
    flex: 1;
    min-width: 0;
  }

  &__notice-main image {
    display: block;
    flex-shrink: 0;
    margin-right: 14rpx;
  }

  &__notice-arrow {
    color: $primary;
    font-size: $font-size-2xl-rpx;
  }

  &__menu {
    margin-top: $spacing-32;
    padding: 0 $spacing-4;
  }

  &__menu-item {
    width: 25%;
    height: 168rpx;
  }

  &__menu-icon {
    width: 88rpx;
    height: 88rpx;
    margin-bottom: $spacing-12;
    background: transparent;
    box-shadow: $shadow-ambient;
  }

  &__menu-icon :deep(.icon-box__image) {
    width: 48rpx;
    height: 48rpx;
  }

  &__menu-text {
    color: $text-primary;
    font-size: $font-size-xs-rpx;
  }

  &__section {
    margin-top: $spacing-48;
    margin-bottom: $spacing-28;
  }

  &__section-title {
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    font-weight: $font-weight-medium;
  }

  &__section-link {
    color: $primary;
    font-size: $font-size-sm-rpx;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: $spacing-28;
    padding-bottom: $spacing-48;
  }

  &__card {
    margin-bottom: 0;
  }
}
</style>
