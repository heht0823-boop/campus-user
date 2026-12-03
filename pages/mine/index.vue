<template>
  <view class="page-container mine-page">
    <view class="page-header">
      <AppHeader title="个人中心">
        <template #right>
          <view class="mine-page__header-action" @tap="go('/pages/user/settings')">
            <image src="/static/icons/settings.png" mode="aspectFit" />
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
          <view class="mine-page__profile-top">
            <image
              v-if="userStore.detail.avatar"
              class="mine-page__avatar"
              :src="userStore.detail.avatar"
              mode="aspectFill"
            />
            <view v-else class="mine-page__avatar mine-page__avatar--text flex-center">
              <text>{{ avatarText }}</text>
            </view>

            <view class="mine-page__info">
              <view class="mine-page__name-line">
                <text class="mine-page__name ellipsis">{{ userStore.detail.name || "未命名用户" }}</text>
                <view
                  class="mine-page__status"
                  :class="{ 'mine-page__status--done': isAuthed }"
                  @tap="goAuthIfNeeded"
                >
                  <text>{{ authText }}</text>
                </view>
              </view>
              <text class="mine-page__identity-id">{{ identityIdLabel }} {{ userStore.detail.studentId || "待完善" }}</text>
            </view>

            <button class="mine-page__edit flex-center" aria-label="编辑个人资料" @tap="go('/pages/user/profile')">
              <image src="/static/icons/edit.png" mode="aspectFit" />
            </button>
          </view>

          <view class="mine-page__meta">
            <view class="mine-page__meta-item">
              <text class="mine-page__meta-label">学院</text>
              <text class="mine-page__meta-value ellipsis">{{ userStore.detail.college || "待完善" }}</text>
            </view>
            <view class="mine-page__meta-divider"></view>
            <view class="mine-page__meta-item">
              <text class="mine-page__meta-label">专业</text>
              <text class="mine-page__meta-value ellipsis">{{ userStore.detail.major || "待完善" }}</text>
            </view>
          </view>
        </view>

        <view class="mine-page__stats">
          <view v-for="item in stats" :key="item.text" class="mine-page__stat" @tap="go(item.path)">
            <text class="mine-page__stat-value">{{ item.value }}</text>
            <text class="mine-page__stat-label">{{ item.text }}</text>
          </view>
        </view>

        <view class="mine-page__quick-grid">
          <view v-for="(item, index) in quickMenus" :key="item.text" class="mine-page__quick-item" @tap="go(item.path)">
            <IconBox
              class="mine-page__quick-icon"
              :src="item.icon"
              :tone="['blue', 'green', 'amber', 'violet'][index % 4]"
            />
            <text class="mine-page__quick-text">{{ item.text }}</text>
          </view>
        </view>

        <view v-for="section in menuSections" :key="section.title" class="mine-page__section">
          <text class="mine-page__section-title">{{ section.title }}</text>
          <view class="mine-page__list">
            <view v-for="item in section.items" :key="item.text" class="mine-page__row" @tap="go(item.path)">
              <view class="mine-page__row-icon-cell">
                <IconBox class="mine-page__row-icon" :src="item.icon" />
              </view>
              <text class="mine-page__row-title">{{ item.text }}</text>
              <view v-if="item.badge" class="mine-page__row-badge" :class="{ 'mine-page__row-badge--done': isAuthed }">
                <text>{{ item.badge }}</text>
              </view>
              <image class="mine-page__arrow" src="/static/icons/arrow_right.png" mode="aspectFit" />
            </view>
          </view>
        </view>

        <button class="mine-page__logout" @tap="logout">退出当前账号</button>
        <text class="mine-page__version">校园一站式服务</text>
      </template>
    </view>
    <AppDialog
      v-model="logoutVisible"
      title="退出登录"
      content="确定要退出当前账号吗"
      confirm-text="退出"
      danger
      @confirm="confirmLogout"
    />
    <TabShell active="/pages/mine/index" />
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import AppDialog from "@/components/AppDialog.vue";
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
const logoutVisible = ref(false);

const isAuthed = computed(() => userStore.detail?.authStatus === 1);
const authText = computed(() => (isAuthed.value ? "已实名" : "未实名"));
const publishCount = computed(() => businessStore.publishes.length);
const orderCount = computed(() => businessStore.orders.length);
const favoriteCount = computed(() => businessStore.favorites.length);
const isTeacher = computed(() => Number(userStore.detail?.role) === 2);
const identityIdLabel = computed(() => (isTeacher.value ? "工号" : "学号"));
const avatarText = computed(() => String(userStore.detail?.name || "我").slice(0, 1));

const stats = computed(() => [
  { text: "我的发布", value: publishCount.value, path: "/pages/user/publishes" },
  { text: "我的订单", value: orderCount.value, path: "/pages/user/orders" },
  { text: "我的收藏", value: favoriteCount.value, path: "/pages/user/favorites" },
]);

const quickMenus = computed(() => {
  const items = [
    { text: "我的课表", path: "/pages/timetable/index", icon: "/static/icons/home_timetable.png" },
    isTeacher.value
      ? { text: "老师端", path: "/pages/teacher/index", icon: "/static/icons/class_manage.png" }
      : { text: "成绩查询", path: "/pages/score/index", icon: "/static/icons/score_green.png" },
    { text: "考试计划", path: "/pages/exam/index", icon: "/static/icons/exam_plan.png" },
    { text: "我的收藏", path: "/pages/user/favorites", icon: "/static/icons/lost-collect.png" },
    { text: "我的订单", path: "/pages/user/orders", icon: "/static/icons/order.png" },
    { text: "我要发布", path: "/pages/life/publish", icon: "/static/icons/publish.png" },
    { text: "意见反馈", path: "/pages/feedback/index", icon: "/static/icons/feedback.png" },
    { text: "系统设置", path: "/pages/user/settings", icon: "/static/icons/settings.png" },
  ];
  return items;
});

const menuSections = computed(() => [
  ...(isTeacher.value
    ? [
        {
          title: "老师服务",
          items: [
            { text: "老师工作台", path: "/pages/teacher/index", icon: "/static/icons/class_manage.png" },
          ],
        },
      ]
    : []),
  {
    title: "生活服务",
    items: [
      { text: "我的订单", path: "/pages/user/orders", icon: "/static/icons/order.png" },
      { text: "地址管理", path: "/pages/user/address", icon: "/static/icons/address.png" },
    ],
  },
  {
    title: "账号服务",
    items: [
      { text: "实名认证", path: "/pages/user/auth", icon: "/static/icons/edit.png", badge: authText.value },
      { text: "系统设置", path: "/pages/user/settings", icon: "/static/icons/settings.png" },
      { text: "意见反馈", path: "/pages/feedback/index", icon: "/static/icons/feedback.png" },
      { text: "关于我们", path: "/pages/user/about", icon: "/static/icons/about_us.png" },
    ],
  },
]);

async function loadPage() {
  try {
    await Promise.all([
      userStore.fetchProfile(true),
      businessStore.fetchOrders({ page: 1, pageSize: 20 }),
      businessStore.fetchFavorites({ page: 1, pageSize: 20 }),
      businessStore.fetchPublishes({ tabType: "publish", page: 1, pageSize: 20 }),
    ]);
  } catch (error) {}
}

function go(path) {
  uni.navigateTo({ url: path });
}

function goAuthIfNeeded() {
  if (isAuthed.value) return;
  go("/pages/user/auth");
}

function logout() {
  logoutVisible.value = true;
}

async function confirmLogout() {
  await authStore.logout();
  uni.reLaunch({ url: "/pages/login/index" });
}

onMounted(loadPage);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.mine-page {
  min-height: 100vh;
  padding-bottom: 180rpx;
  background: $surface;

  &__header-action {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 64rpx;
    height: 64rpx;
    border-radius: 50%;
    background: $surface_container_low;
  }

  &__header-action image {
    width: 36rpx;
    height: 36rpx;
  }

  &__body {
    padding: $spacing-24 $spacing-32 $spacing-48;
  }

  &__profile {
    overflow: hidden;
    padding: $spacing-40 $spacing-36 $spacing-32;
    border-radius: 40rpx;
    background: $gradient-hero;
    box-shadow: 0 24rpx 56rpx rgba(47, 107, 255, 0.22);
  }

  &__profile-top {
    display: flex;
    align-items: center;
  }

  &__avatar {
    flex: 0 0 112rpx;
    width: 112rpx;
    height: 112rpx;
    margin-right: $spacing-28;
    border: 4rpx solid rgba(255, 255, 255, 0.5);
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.2);
    overflow: hidden;
  }

  &__avatar--text {
    color: #ffffff;
    font-size: 44rpx;
    font-weight: 700;
  }

  &__info {
    flex: 1;
    min-width: 0;
  }

  &__name-line {
    display: flex;
    align-items: center;
    min-width: 0;
    gap: $spacing-16;
  }

  &__name {
    max-width: 300rpx;
    color: #ffffff;
    font-size: 40rpx;
    font-weight: 700;
    line-height: 1.25;
  }

  &__status {
    flex-shrink: 0;
    padding: 5rpx 16rpx;
    border: 1rpx solid rgba(255, 255, 255, 0.32);
    border-radius: $radius-pill;
    background: rgba(255, 255, 255, 0.16);
    color: rgba(255, 255, 255, 0.86);
    font-size: 20rpx;
    line-height: 1.3;
  }

  &__status--done {
    background: rgba(255, 255, 255, 0.24);
    color: #ffffff;
  }

  &__identity-id {
    display: block;
    margin-top: $spacing-8;
    color: rgba(255, 255, 255, 0.74);
    font-size: 24rpx;
    letter-spacing: 0.5rpx;
  }

  &__edit {
    flex-shrink: 0;
    width: 68rpx;
    height: 68rpx;
    margin-left: $spacing-16;
    padding: 0;
    border: 1rpx solid rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.16);
  }

  &__edit image {
    width: 32rpx;
    height: 32rpx;
    filter: brightness(0) invert(1);
  }

  &__meta {
    display: flex;
    align-items: stretch;
    margin-top: $spacing-32;
    padding: $spacing-24;
    border: 1rpx solid rgba(255, 255, 255, 0.22);
    border-radius: 28rpx;
    background: rgba(255, 255, 255, 0.12);
  }

  &__meta-item {
    flex: 1;
    min-width: 0;
    padding: 0 $spacing-16;
  }

  &__meta-divider {
    width: 1rpx;
    background: rgba(255, 255, 255, 0.2);
  }

  &__meta-label {
    display: block;
    margin-bottom: $spacing-8;
    color: rgba(255, 255, 255, 0.66);
    font-size: 20rpx;
    letter-spacing: 1rpx;
  }

  &__meta-value {
    display: block;
    color: #ffffff;
    font-size: 26rpx;
    font-weight: $font-weight-medium;
  }

  &__stats {
    display: flex;
    margin-top: -20rpx;
    padding: $spacing-28 0;
    border: 1rpx solid $border-light;
    border-radius: 32rpx;
    background: $bg-card;
    box-shadow: 0 16rpx 40rpx rgba(16, 42, 86, 0.08);
  }

  &__stat {
    flex: 1;
    min-width: 0;
    text-align: center;
  }

  &__stat-value,
  &__stat-label {
    display: block;
  }

  &__stat-value {
    color: $text-primary;
    font-size: 44rpx;
    font-weight: 700;
    line-height: 1.2;
  }

  &__stat-label {
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: 22rpx;
  }

  &__quick-grid {
    display: flex;
    flex-wrap: wrap;
    margin-top: $spacing-24;
    padding: $spacing-16 0;
    border: 1rpx solid $border-light;
    border-radius: 36rpx;
    background: $bg-card;
    box-shadow: $shadow-sm;
  }

  &__quick-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 25%;
    padding: $spacing-20 0;
    border-radius: $radius-xl;
  }

  &__quick-item:active {
    background: $surface_container_low;
  }

  &__quick-icon {
    width: 84rpx;
    height: 84rpx;
    margin-bottom: $spacing-12;
    border-radius: 24rpx;
  }

  &__quick-text {
    color: $text-primary;
    font-size: 23rpx;
    line-height: 1.2;
  }

  &__section {
    margin-top: $spacing-40;
  }

  &__section-title {
    display: block;
    margin-bottom: $spacing-16;
    padding-left: $spacing-8;
    color: $text-secondary;
    font-size: 24rpx;
    font-weight: $font-weight-medium;
  }

  &__list {
    overflow: hidden;
    border: 1rpx solid $border-light;
    border-radius: 32rpx;
    background: $bg-card;
    box-shadow: $shadow-sm;
  }

  &__row {
    display: flex;
    align-items: center;
    min-height: 108rpx;
    padding: 0 $spacing-28;
    box-shadow: inset 0 -1rpx 0 $border-light;
  }

  &__row:last-child {
    box-shadow: none;
  }

  &__row:active {
    background: $surface_container_low;
  }

  &__row-icon-cell {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 64rpx;
    width: 64rpx;
  }

  &__row-icon {
    width: 64rpx;
    height: 64rpx;
    border-radius: 20rpx;
  }

  &__row-title {
    flex: 1;
    min-width: 0;
    margin-left: $spacing-24;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__row-badge {
    flex-shrink: 0;
    margin-right: $spacing-8;
    padding: 5rpx 14rpx;
    border-radius: $radius-pill;
    background: $bg-warning;
    color: $warning-color;
    font-size: 20rpx;
    line-height: 1.3;
  }

  &__row-badge--done {
    background: $bg-success;
    color: $tertiary;
  }

  &__arrow {
    flex-shrink: 0;
    width: 26rpx;
    height: 26rpx;
    opacity: 0.4;
  }

  &__logout {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 96rpx;
    margin-top: $spacing-48;
    padding: 0;
    border: 1rpx solid $border-light;
    border-radius: $radius-xl;
    background: $bg-card;
    color: $error-color;
    font-size: $font-size-sm-rpx;
    line-height: 96rpx;
  }

  &__version {
    display: block;
    margin-top: $spacing-32;
    color: $text-placeholder;
    font-size: 20rpx;
    letter-spacing: 2rpx;
    text-align: center;
  }
}
</style>
