<template>
  <view class="page-container home-page">
    <view class="home-page__hero">
      <view class="home-page__safe" :style="safeStyle"></view>

      <view class="home-page__top">
        <view class="home-page__greeting">
          <text class="home-page__hello">{{ greeting }}，{{ displayName }}</text>
          <text class="home-page__date">{{ dateText }}</text>
        </view>
        <view class="home-page__bell" @tap="go('/pages/message/index')">
          <image src="/static/icons/notification.png" mode="aspectFit" />
          <text v-if="bellUnread > 0" class="home-page__badge">
            {{ bellUnread > 99 ? "99+" : bellUnread }}
          </text>
        </view>
      </view>

      <view class="home-page__search" @tap="go('/pages/search/index')">
        <image class="home-page__search-icon" src="/static/icons/search.png" mode="aspectFit" />
        <text class="home-page__search-text">搜索校园服务</text>
      </view>
    </view>

    <view class="home-page__body">
      <view class="home-page__menu-card">
        <view class="home-page__menu-head">
          <text class="home-page__menu-title">常用服务</text>
          <text class="home-page__menu-more" @tap="go('/pages/home/functions')">全部</text>
        </view>
        <view class="home-page__menu">
          <view
            v-for="(item, index) in menus"
            :key="item.text"
            class="home-page__menu-item"
            @tap="go(item.path)"
          >
            <IconBox class="home-page__menu-icon" :src="item.icon" :tone="menuTones[index % menuTones.length]" />
            <text class="home-page__menu-text">{{ item.text }}</text>
          </view>
        </view>
      </view>

      <view v-if="announcements.length" class="home-page__section">
        <text class="home-page__section-title">校园动态</text>
        <text class="home-page__section-link" @tap="go('/pages/home/updates')">更多</text>
      </view>

      <Skeleton v-if="announcementStore.isLoading && !featured" type="banner" />
      <view v-else-if="featured" class="home-page__banner" @tap="openAnnouncement(featured)">
        <view class="home-page__banner-orb home-page__banner-orb--one"></view>
        <view class="home-page__banner-orb home-page__banner-orb--two"></view>
        <view class="home-page__banner-body">
          <text class="home-page__banner-tag">{{ featured.type || "校园公告" }}</text>
          <text class="home-page__banner-title ellipsis-2">{{ featured.title }}</text>
        </view>
      </view>
      <StateBlock
        v-else
        :error="announcementStore.error"
        :empty="!announcementStore.isLoading"
        empty-text="暂无公告"
        @retry="loadPage"
      />

      <view class="home-page__list">
        <NoticeCard
          v-for="item in announcements.slice(1)"
          :key="item.id"
          :notice="item"
          @select="openAnnouncement"
        />
      </view>
    </view>

    <TabShell active="/pages/home/index" />
  </view>
</template>

<script setup>
import { computed, nextTick, onMounted, ref } from "vue";
import { onLoad, onShow } from "@dcloudio/uni-app";
import IconBox from "@/components/IconBox.vue";
import NoticeCard from "@/components/NoticeCard.vue";
import Skeleton from "@/components/Skeleton.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useAnnouncementStore } from "@/store/announcement";
import { useMessageStore } from "@/store/message";
import { useUserStore } from "@/store/user";
import { getStatusBarHeight } from "@/utils/system";
import { homeMenuFeatures } from "@/utils/featureRegistry";
import {
  getPerformanceNow,
  markPageStart,
  reportFirstScreen,
} from "@/utils/performance";

const announcementStore = useAnnouncementStore();
const messageStore = useMessageStore();
const userStore = useUserStore();
const statusBarHeight = ref(24);
const safeStyle = computed(() => `height:${statusBarHeight.value}px;`);
const announcements = computed(() => announcementStore.list);
const featured = computed(() => announcements.value[0]);
const bellUnread = computed(() => Number(messageStore.unreadCount || 0) + Number(messageStore.chatUnread || 0));
const menus = homeMenuFeatures;
const menuTones = ["blue", "green", "amber", "violet"];

const displayName = computed(() => userStore.detail?.name || "同学");
const greeting = computed(() => {
  const hour = new Date().getHours();
  if (hour < 6) return "夜深了";
  if (hour < 11) return "早上好";
  if (hour < 14) return "中午好";
  if (hour < 18) return "下午好";
  return "晚上好";
});
const dateText = computed(() => {
  const date = new Date();
  const week = "日一二三四五六"[date.getDay()];
  return `${date.getMonth() + 1}月${date.getDate()}日 星期${week}`;
});

async function loadPage() {
  const dataStart = getPerformanceNow();
  let status = "success";
  try {
    await Promise.all([
      announcementStore.fetchList({ page: 1, pageSize: 5 }),
      userStore.fetchProfile(),
    ]);
  } catch (error) {
    status = "fail";
  } finally {
    const dataEnd = getPerformanceNow();
    await nextTick();
    reportFirstScreen("home", {
      dataStart,
      dataEnd,
      status,
      remark: "首页公告和用户信息完成后统计",
    });
  }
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

onLoad(() => {
  markPageStart("home");
});

onShow(() => {
  messageStore.fetchUnreadSummary();
});

onMounted(async () => {
  try {
    statusBarHeight.value = getStatusBarHeight(statusBarHeight.value);
  } catch (error) {}
  await loadPage();
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.home-page {
  min-height: 100vh;
  padding-bottom: 180rpx;
  background: $surface;

  &__hero {
    position: relative;
    padding: 0 $spacing-32 $spacing-64;
    border-radius: 0 0 44rpx 44rpx;
    background: $gradient-hero;
    box-shadow: 0 20rpx 48rpx rgba(47, 107, 255, 0.24);
  }

  &__safe {
    flex-shrink: 0;
  }

  &__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: $spacing-24;
  }

  &__greeting {
    min-width: 0;
    flex: 1;
  }

  &__hello {
    display: block;
    overflow: hidden;
    color: #ffffff;
    font-size: 44rpx;
    font-weight: 700;
    line-height: 1.3;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__date {
    display: block;
    margin-top: $spacing-8;
    color: rgba(255, 255, 255, 0.78);
    font-size: 22rpx;
    letter-spacing: 1rpx;
  }

  &__bell {
    position: relative;
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 76rpx;
    height: 76rpx;
    margin-left: $spacing-24;
    border: 1rpx solid rgba(255, 255, 255, 0.32);
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.16);
    backdrop-filter: blur(16rpx);
  }

  &__badge {
    position: absolute;
    top: -6rpx;
    right: -4rpx;
    min-width: 32rpx;
    height: 32rpx;
    padding: 0 7rpx;
    border: 2rpx solid rgba(255, 255, 255, 0.9);
    border-radius: 18rpx;
    background: #ef4444;
    color: #ffffff;
    font-size: 18rpx;
    font-weight: 700;
    line-height: 28rpx;
    text-align: center;
    box-shadow: 0 4rpx 10rpx rgba(239, 68, 68, 0.34);
  }

  &__bell image {
    width: 36rpx;
    height: 36rpx;
    filter: brightness(0) invert(1);
  }

  &__search {
    display: flex;
    align-items: center;
    height: 84rpx;
    margin-top: $spacing-32;
    padding: 0 $spacing-28;
    border: 1rpx solid rgba(255, 255, 255, 0.3);
    border-radius: $radius-pill;
    background: rgba(255, 255, 255, 0.16);
    backdrop-filter: blur(18rpx);
  }

  &__search-icon {
    width: 34rpx;
    height: 34rpx;
    margin-right: $spacing-16;
    filter: brightness(0) invert(1);
    opacity: 0.9;
  }

  &__search-text {
    color: rgba(255, 255, 255, 0.82);
    font-size: $font-size-sm-rpx;
  }

  &__body {
    margin-top: -40rpx;
    padding: 0 $spacing-32;
  }

  &__menu-card {
    position: relative;
    z-index: 2;
    padding: $spacing-28 $spacing-16 $spacing-20;
    border: 1rpx solid $border-light;
    border-radius: 40rpx;
    background: #ffffff;
    box-shadow: 0 20rpx 48rpx rgba(16, 42, 86, 0.1);
  }

  &__menu-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 $spacing-16 $spacing-8;
  }

  &__menu-title {
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    font-weight: 600;
  }

  &__menu-more {
    color: $text-placeholder;
    font-size: $font-size-xs-rpx;
  }

  &__menu {
    display: flex;
    flex-wrap: wrap;
  }

  &__menu-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 25%;
    padding: $spacing-16 0 $spacing-12;
    border-radius: $radius-xl;
  }

  &__menu-item:active {
    background: $surface_container_low;
  }

  &__menu-icon {
    width: 88rpx;
    height: 88rpx;
    margin-bottom: $spacing-12;
    border-radius: 26rpx;
  }

  &__menu-icon :deep(.icon-box__image) {
    width: 44rpx;
    height: 44rpx;
  }

  &__menu-text {
    color: $text-primary;
    font-size: 24rpx;
    line-height: 1.2;
  }

  &__section {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: $spacing-48 0 $spacing-20;
    padding: 0 $spacing-8;
  }

  &__section-title {
    color: $text-primary;
    font-size: $font-size-xl-rpx;
    font-weight: 600;
  }

  &__section-link {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__banner {
    position: relative;
    display: flex;
    align-items: flex-end;
    min-height: 268rpx;
    overflow: hidden;
    border-radius: 36rpx;
    background: $gradient-hero;
    box-shadow: 0 16rpx 40rpx rgba(47, 107, 255, 0.18);
  }

  &__banner-orb {
    position: absolute;
    border-radius: 50%;
  }

  &__banner-orb--one {
    top: -120rpx;
    right: -60rpx;
    width: 360rpx;
    height: 360rpx;
    background: rgba(255, 255, 255, 0.12);
  }

  &__banner-orb--two {
    right: 160rpx;
    bottom: -160rpx;
    width: 300rpx;
    height: 300rpx;
    background: rgba(255, 255, 255, 0.08);
  }

  &__banner-body {
    position: relative;
    z-index: 1;
    width: 100%;
    padding: $spacing-36;
  }

  &__banner-tag {
    display: inline-block;
    margin-bottom: $spacing-12;
    padding: 4rpx 14rpx;
    border-radius: $radius-pill;
    background: rgba(255, 255, 255, 0.18);
    color: #ffffff;
    font-size: 20rpx;
    letter-spacing: 1rpx;
  }

  &__banner-title {
    display: block;
    color: #ffffff;
    font-size: $font-size-lg-rpx;
    font-weight: 600;
    line-height: 1.45;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: $spacing-20;
    padding-top: $spacing-20;
    padding-bottom: $spacing-48;
  }
}
</style>
