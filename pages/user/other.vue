<template>
  <view class="page-container other-page">
    <view class="page-header">
      <AppHeader title="主页详情" show-back>
        <template #right>
          <view class="other-page__more flex-center">
            <text>···</text>
          </view>
        </template>
      </AppHeader>
    </view>

    <view class="page-body other-page__body">
      <StateBlock
        v-if="userStore.isLoading || userStore.error || !profile"
        :loading="userStore.isLoading"
        :error="userStore.error"
        :empty="!userStore.isLoading && !profile"
        empty-text="暂无可展示的用户信息"
        @retry="loadProfile"
      />

      <template v-else>
        <view class="other-page__hero">
          <view class="other-page__cover">
            <image v-if="coverImage" class="other-page__cover-img" :src="coverImage" mode="aspectFill" />
            <view v-else class="other-page__cover-img other-page__cover-empty"></view>
          </view>

          <view class="other-page__profile">
            <image v-if="profile.avatar" class="other-page__avatar" :src="profile.avatar" mode="aspectFill" />
            <view v-else class="other-page__avatar other-page__avatar-empty flex-center">
              <text>{{ avatarText }}</text>
            </view>
            <view class="other-page__identity">
              <view class="other-page__name-row flex-start">
                <text class="other-page__name ellipsis">{{ profile.name || "校园用户" }}</text>
                <text class="other-page__badge">校友</text>
              </view>
              <text class="other-page__meta ellipsis">{{ metaText }}</text>
            </view>
          </view>
        </view>

        <view class="other-page__actions flex-between">
          <button class="other-page__chat" @tap="goChat">私信</button>
          <button class="other-page__follow" :class="{ 'other-page__follow--done': profile.isFollowed }" :loading="userStore.isLoading" @tap="toggleFollow">
            {{ profile.isFollowed ? "已关注" : "关注" }}
          </button>
        </view>

        <view class="other-page__bio-card">
          <text class="other-page__bio">{{ profile.bio || "热爱校园生活，常发布二手好物、失物招领和跑腿互助信息。" }}</text>
          <view class="other-page__stats">
            <view class="other-page__stat">
              <text class="other-page__stat-value">{{ profile.publishCount || posts.length }}</text>
              <text class="other-page__stat-label">发布</text>
            </view>
            <view class="other-page__stat">
              <text class="other-page__stat-value">{{ profile.likeCount || 0 }}</text>
              <text class="other-page__stat-label">获赞</text>
            </view>
            <view class="other-page__stat">
              <text class="other-page__stat-value">{{ secondCount }}</text>
              <text class="other-page__stat-label">好物</text>
            </view>
          </view>
        </view>

        <view class="other-page__tabs">
          <text
            v-for="item in tabs"
            :key="item.value"
            class="other-page__tab"
            :class="{ 'other-page__tab--active': activeTab === item.value }"
            @tap="activeTab = item.value"
          >
            {{ item.text }}
          </text>
        </view>

        <view v-if="displayPosts.length" class="other-page__posts">
          <view v-for="item in displayPosts" :key="`${moduleOf(item)}-${item.id}`" class="other-page__post" @tap="openPost(item)">
            <image v-if="item.image" class="other-page__post-image" :src="item.image" mode="aspectFill" />
            <view v-else class="other-page__post-image other-page__post-empty flex-center">
              <text>{{ typeText(moduleOf(item)).slice(0, 2) }}</text>
            </view>
            <view class="other-page__post-copy">
              <text class="other-page__post-tag">{{ typeText(moduleOf(item)) }}</text>
              <text class="other-page__post-title ellipsis-2">{{ item.title }}</text>
              <text class="other-page__post-meta ellipsis">{{ item.createTime || "发布时间待定" }}</text>
            </view>
          </view>
        </view>
        <StateBlock v-else empty empty-text="暂无公开动态" />
      </template>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useUserStore } from "@/store/user";

const userStore = useUserStore();
const userId = ref("");
const activeTab = ref("all");
const profile = computed(() => userStore.publicProfile);
const posts = computed(() => userStore.publicPosts || []);
const coverImage = computed(() => posts.value.find((item) => item.image)?.image || "");
const avatarText = computed(() => String(profile.value?.name || "校").slice(0, 1));
const metaText = computed(() => [profile.value?.college, profile.value?.major, profile.value?.className].filter(Boolean).join(" · ") || "校园生活用户");
const secondCount = computed(() => posts.value.filter((item) => moduleOf(item) === "second").length);
const tabs = [
  { text: "全部", value: "all" },
  { text: "二手", value: "second" },
  { text: "跑腿", value: "run" },
  { text: "失物", value: "lost" },
];
const displayPosts = computed(() => {
  if (activeTab.value === "all") return posts.value;
  return posts.value.filter((item) => moduleOf(item) === activeTab.value);
});

async function loadProfile() {
  if (!userId.value) return;
  await userStore.fetchPublicProfile(userId.value);
}

async function toggleFollow() {
  if (!userId.value) return;
  try {
    await userStore.toggleFollow(userId.value);
  } catch (error) {}
}

function goChat() {
  if (!userId.value) {
    uni.showToast({ title: "接口数据缺少用户ID", icon: "none" });
    return;
  }
  uni.navigateTo({ url: `/pages/chat/index?targetUserId=${userId.value}&targetName=${profile.value?.name || ""}` });
}

function moduleOf(item = {}) {
  return item.moduleType || item.type || item.businessType || "";
}

function typeText(type) {
  if (type === "second") return "二手交易";
  if (type === "run") return "校园跑腿";
  if (type === "lost") return "失物招领";
  return "动态";
}

function openPost(item) {
  const routeMap = {
    lost: "/pages/life/lost-detail",
    run: "/pages/life/run-detail",
    second: "/pages/life/second-detail",
  };
  const target = routeMap[moduleOf(item)];
  if (!target) return;
  uni.navigateTo({ url: `${target}?id=${item.id}` });
}

onLoad((options) => {
  userId.value = options?.userId || options?.id || "";
});

onMounted(loadProfile);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.other-page {
  min-height: 100vh;
  background: $surface;

  &__more {
    width: 44rpx;
    height: 44rpx;
    color: $text-primary;
    font-size: 28rpx;
  }

  &__body {
    padding: 22rpx 44rpx 64rpx;
  }

  &__hero {
    overflow: hidden;
    border-radius: 32rpx;
    background: #ffffff;
    box-shadow: 0 16rpx 44rpx rgba(52, 76, 136, 0.06);
  }

  &__cover {
    height: 260rpx;
    background: linear-gradient(135deg, $primary-tint, $tertiary_container);
  }

  &__cover-img {
    width: 100%;
    height: 100%;
  }

  &__cover-empty {
    opacity: 0.8;
  }

  &__profile {
    display: flex;
    align-items: flex-end;
    padding: 0 32rpx 34rpx;
  }

  &__avatar {
    flex-shrink: 0;
    width: 136rpx;
    height: 136rpx;
    margin-top: -54rpx;
    margin-right: 24rpx;
    border: 6rpx solid #ffffff;
    border-radius: $radius-full;
    background: $primary-tint;
    color: $primary;
    font-size: 44rpx;
    box-sizing: border-box;
  }

  &__identity {
    flex: 1;
    min-width: 0;
    padding-top: 20rpx;
  }

  &__name-row {
    min-width: 0;
  }

  &__name {
    max-width: 320rpx;
    color: $text-primary;
    font-size: 38rpx;
    font-weight: $font-weight-bold;
  }

  &__badge {
    flex-shrink: 0;
    height: 38rpx;
    margin-left: 14rpx;
    padding: 0 16rpx;
    border-radius: 19rpx;
    background: $tertiary_container;
    color: $success-color;
    font-size: 20rpx;
    line-height: 38rpx;
  }

  &__meta {
    display: block;
    margin-top: 10rpx;
    color: $text-secondary;
    font-size: 24rpx;
  }

  &__actions {
    margin-top: 28rpx;
  }

  &__chat,
  &__follow {
    width: 48%;
    height: 82rpx;
    margin: 0;
    padding: 0;
    border-radius: 20rpx;
    font-size: 28rpx;
    line-height: 82rpx;
  }

  &__chat {
    background: $primary-tint;
    color: $primary;
  }

  &__follow {
    background: $gradient-primary;
    color: #ffffff;
  }

  &__follow--done {
    background: $tertiary_container;
    color: $success-color;
  }

  &__bio-card {
    margin-top: 28rpx;
    padding: 32rpx;
    border-radius: 28rpx;
    background: #ffffff;
    box-shadow: 0 16rpx 44rpx rgba(52, 76, 136, 0.06);
  }

  &__bio {
    display: block;
    color: $text-secondary;
    font-size: 26rpx;
    line-height: 1.6;
  }

  &__stats {
    display: flex;
    margin-top: 28rpx;
    gap: 18rpx;
  }

  &__stat {
    flex: 1;
    min-width: 0;
    padding: 22rpx 8rpx;
    border-radius: 18rpx;
    background: $primary-tint;
    text-align: center;
  }

  &__stat-value,
  &__stat-label {
    display: block;
  }

  &__stat-value {
    color: $primary;
    font-size: 34rpx;
    font-weight: $font-weight-bold;
  }

  &__stat-label {
    margin-top: 6rpx;
    color: $text-secondary;
    font-size: 22rpx;
  }

  &__tabs {
    display: flex;
    margin: 42rpx 0 28rpx;
  }

  &__tab {
    height: 64rpx;
    margin-right: 18rpx;
    padding: 0 28rpx;
    border-radius: 32rpx;
    background: $primary-tint;
    color: $text-secondary;
    font-size: 24rpx;
    line-height: 64rpx;
  }

  &__tab--active {
    background: $primary;
    color: #ffffff;
  }

  &__posts {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
  }

  &__post {
    width: 318rpx;
    margin-bottom: 28rpx;
    overflow: hidden;
    border-radius: 24rpx;
    background: #ffffff;
    box-shadow: 0 14rpx 34rpx rgba(52, 76, 136, 0.06);
  }

  &__post-image {
    width: 100%;
    height: 236rpx;
    background: $primary-tint;
  }

  &__post-empty {
    color: $primary;
    font-size: 24rpx;
  }

  &__post-copy {
    padding: 22rpx;
  }

  &__post-tag {
    height: 36rpx;
    padding: 0 16rpx;
    border-radius: 18rpx;
    background: $tertiary_container;
    color: $success-color;
    font-size: 20rpx;
    line-height: 36rpx;
  }

  &__post-title {
    display: block;
    margin-top: 14rpx;
    color: $text-primary;
    font-size: 26rpx;
    line-height: 1.45;
  }

  &__post-meta {
    display: block;
    margin-top: 12rpx;
    color: $text-secondary;
    font-size: 22rpx;
  }
}
</style>
