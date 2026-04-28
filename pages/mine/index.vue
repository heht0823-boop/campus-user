<template>
  <view class="page-container mine-page">
    <view class="page-header">
      <AppHeader title="个人中心">
        <template #right>
          <view class="mine-page__icon" @tap="go('/pages/search/index')">
            <image
              src="/static/icons/搜索.png"
              class="mine-page__icon"
              mode="aspectFit"
            />
          </view>
        </template>
      </AppHeader>
    </view>

    <view class="page-body mine-page__body">
      <StateBlock
        v-if="userStore.isLoading || userStore.error || !userStore.detail"
        :loading="userStore.isLoading"
        :error="userStore.error"
        :empty="!userStore.isLoading && !userStore.detail"
        empty-text="暂无用户信息"
        @retry="loadPage"
      />

      <template v-else>
        <view class="mine-page__profile">
          <image
            v-if="userStore.detail.avatar"
            class="mine-page__avatar"
            :src="userStore.detail.avatar"
            mode="aspectFill"
          />
          <view v-else class="mine-page__avatar flex-center">
            <text>{{ userStore.detail.name?.slice(0, 1) || "我" }}</text>
          </view>
          <view class="mine-page__info">
            <view class="mine-page__name-line flex-start">
              <text class="mine-page__name">{{
                userStore.detail.name || "***"
              }}</text>
              <view class="mine-page__auth">{{ authText }}</view>
            </view>
            <view class="mine-page__meta"
              >{{ userStore.detail.studentId }}

              {{ onlineText }}</view
            >
            <view class="mine-page__meta"
              >{{ userStore.detail.college }} {{ userStore.detail.major }}</view
            >
          </view>
          <button class="mine-page__edit" @tap="go('/pages/user/profile')">
            ✎
          </button>
        </view>

        <view class="mine-page__stats flex-between">
          <view class="mine-page__stat">
            <text>{{ publishCount }}</text>
            <text>我的发布</text>
          </view>
          <view class="mine-page__stat">
            <text>{{ orderCount }}</text>
            <text>我的接单</text>
          </view>
          <view class="mine-page__stat">
            <text>{{ favoriteCount }}</text>
            <text>收藏夹</text>
          </view>
        </view>

        <text class="mine-page__section">学业概览</text>
        <view class="mine-page__list">
          <view class="mine-page__row" @tap="go('/pages/timetable/index')">
            <IconBox
              class="mine-page__row-icon"
              :src="/static/icons/课表.png"
            />
            <text>我的课表</text>
            <text>›</text>
          </view>
          <view class="mine-page__row" @tap="go('/pages/score/index')">
            <IconBox class="mine-page__row-icon" glyph="☆" tone="green" />
            <text>我的成绩</text>
            <text>›</text>
          </view>
          <view class="mine-page__row" @tap="go('/pages/exam/index')">
            <IconBox class="mine-page__row-icon" glyph="✓" />
            <text>考试计划</text>
            <text>›</text>
          </view>
        </view>

        <text class="mine-page__section">生活服务</text>
        <view class="mine-page__cards flex-between">
          <view class="mine-page__service" @tap="go('/pages/user/orders')">
            <IconBox class="mine-page__service-icon" glyph="▣" tone="green" />
            <text>我的订单</text>
            <text>查看购买与交易记录</text>
          </view>
          <view class="mine-page__service" @tap="go('/pages/user/favorites')">
            <IconBox class="mine-page__service-icon" glyph="☆" />
            <text>我的收藏</text>
            <text>收藏内容管理</text>
          </view>
        </view>
        <view class="mine-page__address" @tap="go('/pages/user/address')">
          <IconBox class="mine-page__row-icon" glyph="⌖" />
          <view>
            <text>地址管理</text>
            <text>常用的收货与宿舍地址</text>
          </view>
          <text>›</text>
        </view>

        <text class="mine-page__section">系统与反馈</text>
        <view class="mine-page__list">
          <view class="mine-page__row" @tap="go('/pages/user/settings')">
            <IconBox class="mine-page__row-icon" glyph="⚙" />
            <text>设置</text>
            <text>›</text>
          </view>
          <view class="mine-page__row" @tap="go('/pages/user/auth')">
            <IconBox class="mine-page__row-icon" glyph="✓" tone="green" />
            <text>实名认证</text>
            <text>›</text>
          </view>
          <view class="mine-page__row" @tap="go('/pages/user/about')">
            <IconBox class="mine-page__row-icon" glyph="i" />
            <text>关于我们</text>
            <text>›</text>
          </view>
        </view>

        <button class="mine-page__logout" @tap="logout">退出当前账号</button>
        <text class="mine-page__version"
          >Academic Atelier v2.4.1 (Stable Build)</text
        >
      </template>
    </view>
    <TabShell active="/pages/mine/index" />
  </view>
</template>

<script setup>
import { computed, onMounted } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import IconBox from "@/components/IconBox.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useAuthStore } from "@/store/auth";
import { useBusinessStore } from "@/store/business";
import { useUserStore } from "@/store/user";

const authStore = useAuthStore();
const userStore = useUserStore();
const businessStore = useBusinessStore();

const authText = computed(() =>
  userStore.detail?.authStatus === 2 ? "已实名" : "未实名",
);
const onlineText = computed(() =>
  userStore.detail?.isOnline === 1 ? "在线" : "离线",
);
const publishCount = computed(() => businessStore.publishes.length);
const orderCount = computed(() => businessStore.orders.length);
const favoriteCount = computed(() => businessStore.favorites.length);

async function loadPage() {
  try {
    await Promise.all([
      userStore.fetchProfile(true),
      businessStore.fetchOrders({ page: 1, pageSize: 20 }),
      businessStore.fetchFavorites({ page: 1, pageSize: 20 }),
      businessStore.fetchPublishes({
        tabType: "publish",
        page: 1,
        pageSize: 20,
      }),
    ]);
  } catch (error) {}
}

function go(path) {
  uni.navigateTo({ url: path });
}

function logout() {
  authStore.logout();
  uni.reLaunch({ url: "/pages/login/index" });
}

onMounted(loadPage);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.mine-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;
  &__icon {
    width: 40rpx;
    height: 40rpx;
  }
  &__online_icon {
    width: 4rpx;
    height: 4rpx;
  }

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-48;
  }

  &__profile {
    display: flex;
    align-items: center;
  }

  &__avatar {
    width: 144rpx;
    height: 144rpx;
    margin-right: $spacing-32;
    border-radius: $radius-full;
    background: $surface_container;
    color: $primary;
    font-size: $font-size-xl-rpx;
  }

  &__info {
    flex: 1;
    min-width: 0;
  }

  &__name {
    color: $text-primary;
    font-size: $font-size-xl-rpx;
    font-weight: $font-weight-medium;
  }

  &__auth {
    margin-left: $spacing-16;
    padding: $spacing-4 $spacing-16;
    border-radius: $radius-xl;
    background: $bg-success;
    color: $tertiary;
    font-size: $font-size-xs-rpx;
  }

  &__meta {
    display: block;
    margin-top: $spacing-10;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__edit {
    width: 72rpx;
    height: 72rpx;
    border-radius: $radius-full;
    background: $surface_container_low;
    color: $primary;
    font-size: $font-size-lg-rpx;
  }

  &__stats {
    margin-top: $spacing-56;
  }

  &__stat {
    width: 30%;
    padding: $spacing-32 0;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
    text-align: center;
    box-shadow: $shadow-ambient;
  }

  &__stat text:first-child {
    display: block;
    color: $primary;
    font-size: $font-size-2xl-rpx;
  }

  &__stat text:last-child {
    display: block;
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__section {
    display: block;
    margin: $spacing-56 0 $spacing-24;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    font-weight: $font-weight-medium;
  }

  &__list,
  &__address {
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
    overflow: hidden;
  }

  &__row,
  &__address {
    display: flex;
    align-items: center;
    min-height: 112rpx;
    padding: 0 $spacing-32;
    box-shadow: inset 0 -1rpx 0 $border-light;
  }

  &__row-icon {
    width: 56rpx;
    height: 56rpx;
    margin-right: $spacing-24;
  }

  &__row text:nth-child(2),
  &__address view {
    flex: 1;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__row text:last-child,
  &__address > text {
    color: $primary_container;
    font-size: $font-size-2xl-rpx;
  }

  &__cards {
    margin-bottom: $spacing-24;
  }

  &__service {
    width: 48%;
    min-height: 184rpx;
    padding: $spacing-32;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__service-icon {
    width: 56rpx;
    height: 56rpx;
    margin-bottom: $spacing-24;
  }

  &__service text:nth-child(2),
  &__address view text:first-child {
    display: block;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__service text:last-child,
  &__address view text:last-child {
    display: block;
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__logout {
    height: 88rpx;
    margin-top: $spacing-56;
    border-radius: $radius-xl;
    background: $bg-warning;
    color: $error-color;
    font-size: $font-size-sm-rpx;
  }

  &__version {
    display: block;
    margin-top: $spacing-40;
    color: $text-placeholder;
    font-size: $font-size-xs-rpx;
    text-align: center;
  }
}
</style>
