<template>
  <view class="page-container mine-page">
    <view class="page-header">
      <AppHeader title="个人中心">
        <template #right>
          <view
            class="mine-page__header-action"
            @tap="go('/pages/user/settings')"
          >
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
          <image
            v-if="userStore.detail.avatar"
            class="mine-page__avatar"
            :src="userStore.detail.avatar"
            mode="aspectFill"
          />
          <view
            v-else
            class="mine-page__avatar mine-page__avatar--text flex-center"
          >
            <text>{{ avatarText }}</text>
          </view>

          <view class="mine-page__info">
            <view class="mine-page__name-line">
              <view class="mine-page__identity">
                <text class="mine-page__name ellipsis">{{
                  userStore.detail.name || "未命名用户"
                }}</text>
                <view
                  class="mine-page__status"
                  :class="{
                    'mine-page__status--done': isAuthed,
                    'mine-page__status--clickable': !isAuthed,
                  }"
                  @tap="goAuthIfNeeded"
                >
                  <image :src="authStatusIcon" mode="aspectFit" />
                  <text>{{ authText }}</text>
                </view>
                <view class="mine-page__online">
                  <image :src="onlineIcon" mode="aspectFit" />
                  <text>{{ onlineText }}</text>
                </view>
              </view>
              <button
                class="mine-page__edit flex-center"
                @tap="go('/pages/user/profile')"
              >
                <image src="/static/icons/edit.png" mode="aspectFit" />
              </button>
            </view>
            <view class="mine-page__identity-card">
              <view class="mine-page__identity-row">
                <text>{{ identityIdLabel }}</text>
                <text class="ellipsis">{{
                  userStore.detail.studentId || "待完善"
                }}</text>
              </view>
              <view class="mine-page__identity-row">
                <text>学院</text>
                <text class="ellipsis">{{
                  userStore.detail.college || "待完善"
                }}</text>
              </view>
              <view class="mine-page__identity-row">
                <text>专业</text>
                <text class="ellipsis">{{
                  userStore.detail.major || "待完善"
                }}</text>
              </view>
            </view>
          </view>
        </view>

        <view class="mine-page__stats">
          <view
            v-for="item in stats"
            :key="item.text"
            class="mine-page__stat"
            @tap="go(item.path)"
          >
            <text class="mine-page__stat-value">{{ item.value }}</text>
            <text class="mine-page__stat-label">{{ item.text }}</text>
          </view>
        </view>

        <view class="mine-page__quick-grid">
          <view
            v-for="item in quickMenus"
            :key="item.text"
            class="mine-page__quick-item"
            @tap="go(item.path)"
          >
            <IconBox class="mine-page__quick-icon" :src="item.icon" />
            <text>{{ item.text }}</text>
          </view>
        </view>

        <view
          v-for="section in menuSections"
          :key="section.title"
          class="mine-page__section"
        >
          <text class="mine-page__section-title">{{ section.title }}</text>
          <view class="mine-page__list">
            <view
              v-for="item in section.items"
              :key="item.text"
              class="mine-page__row"
              @tap="go(item.path)"
            >
              <view class="mine-page__row-icon-cell">
                <IconBox class="mine-page__row-icon" :src="item.icon" />
              </view>
              <view class="mine-page__row-copy">
                <text class="mine-page__row-title">{{ item.text }}</text>
              </view>
              <view
                v-if="item.badge"
                class="mine-page__row-badge"
                :class="{ 'mine-page__row-badge--done': isAuthed }"
              >
                <text>{{ item.badge }}</text>
              </view>
              <image
                class="mine-page__arrow"
                src="/static/icons/arrow_right.png"
                mode="aspectFit"
              />
            </view>
          </view>
        </view>

        <button class="mine-page__logout" @tap="logout">退出当前账号</button>
        <text class="mine-page__version">Academic Atelier v2.4.1</text>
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

const isAuthed = computed(() => userStore.detail?.authStatus === 1);
const authText = computed(() => (isAuthed.value ? "已实名" : "未实名"));
const authStatusIcon = computed(() =>
  isAuthed.value ? "/static/icons/safe.png" : "/static/icons/identify_safe.png",
);
const onlineText = computed(() =>
  userStore.detail?.isOnline === 1 ? "在线" : "离线",
);
const onlineIcon = computed(() =>
  userStore.detail?.isOnline === 1
    ? "/static/icons/online.png"
    : "/static/icons/offline.png",
);
const publishCount = computed(() => businessStore.publishes.length);
const orderCount = computed(() => businessStore.orders.length);
const favoriteCount = computed(() => businessStore.favorites.length);
const isTeacher = computed(() => Number(userStore.detail?.role) === 2);
const identityIdLabel = computed(() => (isTeacher.value ? "工号" : "学号"));
const avatarText = computed(() =>
  String(userStore.detail?.name || "我").slice(0, 1),
);

const stats = computed(() => [
  {
    text: "我的发布",
    value: publishCount.value,
    path: "/pages/user/publishes",
  },
  {
    text: "我的订单",
    value: orderCount.value,
    path: "/pages/user/orders",
  },
  {
    text: "我的收藏",
    value: favoriteCount.value,
    path: "/pages/user/favorites",
  },
]);

const quickMenus = computed(() => {
  const items = [
    {
      text: "我的课表",
      path: "/pages/timetable/index",
      icon: "/static/icons/home_timetable.png",
    },
    {
      text: "成绩查询",
      path: "/pages/score/index",
      icon: "/static/icons/score_green.png",
    },
    {
      text: "考试计划",
      path: "/pages/exam/index",
      icon: "/static/icons/exam_plan.png",
    },
    {
      text: "AI 助手",
      path: "/pages/ai/chat",
      icon: "/static/icons/ai_assistant.png",
    },
    {
      text: "我要发布",
      path: "/pages/life/publish",
      icon: "/static/icons/publish.png",
    },
  ];
  if (isTeacher.value) {
    items.unshift({
      text: "老师端",
      path: "/pages/teacher/index",
      icon: "/static/icons/class_manage.png",
    });
  }
  return items;
});

const menuSections = computed(() => [
  ...(isTeacher.value
    ? [
        {
          title: "老师服务",
          items: [
            {
              text: "老师工作台",
              desc: "班级、通知、成绩、考试与评教管理",
              path: "/pages/teacher/index",
              icon: "/static/icons/class_manage.png",
            },
          ],
        },
      ]
    : []),
  {
    title: "生活服务",
    items: [
      {
        text: "我的订单",
        desc: "查看购买、接单与交易记录",
        path: "/pages/user/orders",
        icon: "/static/icons/order.png",
      },
      {
        text: "地址管理",
        desc: "维护常用收货与宿舍地址",
        path: "/pages/user/address",
        icon: "/static/icons/address.png",
      },
    ],
  },
  {
    title: "账号服务",
    items: [
      {
        text: "AI 助手",
        desc: "问入口、查流程、获得校园服务推荐",
        path: "/pages/ai/chat",
        icon: "/static/icons/ai_assistant.png",
      },
      {
        text: "实名认证",
        desc: isAuthed.value
          ? "已完成校园身份认证"
          : "认证后可使用完整校园服务",
        path: "/pages/user/auth",
        icon: "/static/icons/edit.png",
        badge: authText.value,
      },
      {
        text: "系统设置",
        desc: "账号、安全与通知偏好",
        path: "/pages/user/settings",
        icon: "/static/icons/settings.png",
      },
      {
        text: "意见反馈",
        desc: "提交建议或查看处理进度",
        path: "/pages/feedback/index",
        icon: "/static/icons/feedback.png",
      },
      {
        text: "关于我们",
        desc: "版本信息与服务说明",
        path: "/pages/user/about",
        icon: "/static/icons/about_us.png",
      },
    ],
  },
]);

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

function goAuthIfNeeded() {
  if (isAuthed.value) return;
  go("/pages/user/auth");
}

function logout() {
  uni.showModal({
    title: "提示",
    content: "确定要退出登录吗？",
    confirmText: "退出登录",
    cancelText: "取消",
    confirmColor: "#ef4444",
    success: (res) => {
      if (res.confirm) {
        authStore.logout();
        uni.reLaunch({ url: "/pages/login/index" });
      }
    },
  });
}

onMounted(loadPage);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.mine-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__header-action {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44rpx;
    height: 44rpx;
  }

  &__header-action image {
    width: 40rpx;
    height: 40rpx;
  }

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-48;
  }

  &__profile {
    display: flex;
    align-items: center;
    padding: $spacing-32;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__avatar {
    flex: 0 0 132rpx;
    width: 132rpx;
    height: 132rpx;
    margin-right: $spacing-28;
    border-radius: $radius-full;
    background: $surface_container;
    overflow: hidden;
  }

  &__avatar--text {
    color: $primary;
    font-size: $font-size-xl-rpx;
    font-weight: $font-weight-bold;
  }

  &__info {
    flex: 1;
    min-width: 0;
  }

  &__name-line {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-width: 0;
  }

  &__identity {
    display: flex;
    align-items: center;
    min-width: 0;
    flex-wrap: wrap;
    row-gap: $spacing-8;
  }

  &__name {
    max-width: 220rpx;
    color: $text-primary;
    font-size: $font-size-xl-rpx;
    font-weight: $font-weight-bold;
  }

  &__status,
  &__row-badge {
    display: flex;
    align-items: center;
    flex-shrink: 0;
    margin-left: $spacing-16;
    padding: $spacing-6 $spacing-16;
    border-radius: $radius-xl;
    background: $bg-warning;
    color: $warning-color;
    font-size: $font-size-xs-rpx;
    line-height: 1;
  }

  &__status image {
    width: 24rpx;
    height: 24rpx;
    margin-right: $spacing-6;
  }

  &__status--clickable {
    box-shadow: inset 0 0 0 1rpx rgba(245, 158, 11, 0.2);
  }

  &__status--done,
  &__row-badge--done {
    background: $bg-success;
    color: $tertiary;
  }

  &__identity-card {
    margin-top: $spacing-16;
    padding: $spacing-16 $spacing-18;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, #f7f9ff, #eef4ff);
    box-shadow:
      inset 0 0 0 1rpx rgba(0, 93, 167, 0.06),
      0 8rpx 22rpx rgba(56, 80, 130, 0.06);
  }

  &__identity-row {
    display: flex;
    align-items: flex-start;
    min-width: 0;
    padding: $spacing-6 0;
  }

  &__identity-row > text:first-child {
    flex: 0 0 64rpx;
    color: rgba(0, 93, 167, 0.72);
    font-size: $font-size-xs-rpx;
    line-height: 1.45;
  }

  &__identity-row > text:last-child {
    flex: 1;
    min-width: 0;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    line-height: 1.45;
  }

  &__online {
    display: flex;
    align-items: center;
    flex-shrink: 0;
    margin-left: $spacing-12;
    padding: $spacing-6 $spacing-14;
    border-radius: $radius-xl;
    background: $bg-success;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    line-height: 1;
  }

  &__online image {
    width: 16rpx;
    height: 16rpx;
    margin-right: $spacing-6;
  }

  &__edit {
    flex-shrink: 0;
    width: 64rpx;
    height: 64rpx;
    margin-left: $spacing-16;
    padding: 0;
    border-radius: $radius-full;
    background: $surface_container_low;
  }

  &__edit image {
    width: 32rpx;
    height: 32rpx;
  }

  &__stats {
    display: flex;
    gap: $spacing-20;
    margin-top: $spacing-28;
  }

  &__stat {
    flex: 1;
    min-width: 0;
    padding: $spacing-28 $spacing-8;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
    text-align: center;
    box-shadow: $shadow-sm;
  }

  &__stat-value,
  &__stat-label {
    display: block;
  }

  &__stat-value {
    color: $primary;
    font-size: $font-size-2xl-rpx;
    font-weight: $font-weight-bold;
  }

  &__stat-label {
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__quick-grid {
    display: flex;
    flex-wrap: wrap;
    margin-top: $spacing-32;
    padding: $spacing-20 0;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-sm;
  }

  &__quick-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 25%;
    padding: $spacing-16 0;
    color: $text-primary;
    font-size: $font-size-xs-rpx;
  }

  &__quick-icon {
    margin-bottom: $spacing-12;
  }

  &__section {
    margin-top: $spacing-40;
  }

  &__section-title {
    display: block;
    margin-bottom: $spacing-20;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    font-weight: $font-weight-medium;
  }

  &__list {
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-sm;
    overflow: hidden;
  }

  &__row {
    display: flex;
    align-items: center;
    min-height: 168rpx;
    padding: 0 $spacing-32 0 $spacing-28;
    box-shadow: inset 0 -1rpx 0 $border-light;
  }

  &__row:last-child {
    box-shadow: none;
  }

  &__row-icon {
    flex-shrink: 0;
    width: 92rpx;
    height: 92rpx;
  }

  &__row-icon-cell {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 96rpx;
    width: 96rpx;
  }

  &__row-copy {
    flex: 1;
    min-width: 0;
    margin-left: $spacing-32;
    margin-right: $spacing-32;
  }

  &__row-title {
    display: block;
  }

  &__row-title {
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    line-height: 1.2;
  }

  &__arrow {
    flex-shrink: 0;
    width: 28rpx;
    height: 28rpx;
    margin-left: $spacing-16;
  }

  &__logout {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 88rpx;
    margin-top: $spacing-48;
    padding: 0;
    border-radius: $radius-xl;
    background: $bg-warning;
    color: $error-color;
    font-size: $font-size-sm-rpx;
    line-height: 88rpx;
  }

  &__version {
    display: block;
    margin-top: $spacing-32;
    color: $text-placeholder;
    font-size: $font-size-xs-rpx;
    text-align: center;
  }
}
</style>
