<template>
  <view class="page-container home-page">
    <view class="page-header">
      <AppHeader title="首页" icon="http://default.png">
        <template #right>
          <text class="home-page__bell" @tap="go('/pages/message/index')">◔</text>
        </template>
      </AppHeader>
    </view>

    <view class="page-body home-page__body">
      <view class="home-page__search flex-start" @tap="go('/pages/search/index')">
        <text class="home-page__search-icon">⌕</text>
        <text class="home-page__search-text">搜索功能、动态或公告</text>
      </view>

      <swiper v-if="announcements.length" class="home-page__banner" circular autoplay>
        <swiper-item v-for="item in announcements" :key="item.id">
          <view class="home-page__banner-item">
            <image class="home-page__banner-image" src="http://default.png" mode="aspectFill" />
            <view class="home-page__banner-copy">
              <text class="home-page__banner-kicker">{{ item.type }}</text>
              <text class="home-page__banner-title ellipsis-2">{{ item.title }}</text>
            </view>
          </view>
        </swiper-item>
      </swiper>

      <StateBlock
        v-else
        :loading="announcementStore.isLoading"
        :error="announcementStore.error"
        :empty="!announcementStore.isLoading"
        empty-text="暂无公告"
        @retry="loadPage"
      />

      <view v-if="announcements[0]" class="home-page__notice flex-between" @tap="openAnnouncement(announcements[0])">
        <text class="home-page__notice-title ellipsis">{{ announcements[0].title }}</text>
        <text class="home-page__notice-arrow">›</text>
      </view>

      <view class="home-page__menu flex-wrap">
        <view v-for="item in menus" :key="item.text" class="home-page__menu-item flex-col-center" @tap="go(item.path)">
          <view class="home-page__menu-icon flex-center">
            <image class="home-page__menu-image" src="http://default.png" mode="aspectFit" />
          </view>
          <text class="home-page__menu-text">{{ item.text }}</text>
        </view>
      </view>

      <view class="home-page__section flex-between">
        <text class="home-page__section-title">最新动态</text>
        <text class="home-page__section-link" @tap="go('/pages/message/index')">查看全部</text>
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
import { computed, onMounted } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import NoticeCard from "@/components/NoticeCard.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useAnnouncementStore } from "@/store/announcement";
import { useUserStore } from "@/store/user";

const announcementStore = useAnnouncementStore();
const userStore = useUserStore();
const announcements = computed(() => announcementStore.list);

const menus = [
  { text: "课表", path: "/pages/timetable/index" },
  { text: "成绩", path: "/pages/score/index" },
  { text: "失物", path: "/pages/life/index" },
  { text: "跑腿", path: "/pages/life/index" },
  { text: "选课", path: "/pages/education/index" },
  { text: "考场", path: "/pages/education/index" },
  { text: "评教", path: "/pages/education/index" },
  { text: "班级", path: "/pages/education/index" },
];

async function loadPage() {
  try {
    await Promise.all([announcementStore.fetchList({ page: 1, pageSize: 5 }), userStore.fetchProfile()]);
  } catch (error) {}
}

function go(path) {
  if (path.includes("/home/") || path.includes("/education/") || path.includes("/life/") || path.includes("/mine/")) {
    uni.switchTab({ url: path });
    return;
  }
  uni.navigateTo({ url: path });
}

function openAnnouncement(item) {
  uni.navigateTo({ url: `/pages/message/detail?id=${item.id}&source=announcement` });
}

onMounted(loadPage);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.home-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: 0 $spacing-32;
  }

  &__bell {
    color: $primary;
    font-size: $font-size-2xl-rpx;
  }

  &__search {
    height: 96rpx;
    padding: 0 $spacing-28;
    border-radius: $radius-2xl;
    background: #dbe5ff;
  }

  &__search-icon {
    margin-right: $spacing-16;
    color: $text-secondary;
    font-size: $font-size-xl-rpx;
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

  &__notice-arrow {
    color: $primary;
    font-size: $font-size-2xl-rpx;
  }

  &__menu {
    margin-top: $spacing-32;
  }

  &__menu-item {
    width: 25%;
    height: 152rpx;
  }

  &__menu-icon {
    width: 88rpx;
    height: 88rpx;
    margin-bottom: $spacing-12;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__menu-image {
    width: 48rpx;
    height: 48rpx;
  }

  &__menu-text {
    color: $text-primary;
    font-size: $font-size-xs-rpx;
  }

  &__section {
    margin-top: $spacing-40;
    margin-bottom: $spacing-24;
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

  &__card {
    margin-bottom: $spacing-24;
  }
}
</style>
