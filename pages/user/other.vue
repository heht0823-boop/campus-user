<template>
  <view class="page-container other-page">
    <AppHeader title="主页详情" show-back>
      <template #right><text class="other-page__more">⋯</text></template>
    </AppHeader>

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
        <view class="other-page__cover">
          <IconBox class="other-page__cover-icon" glyph="⌂" />
        </view>

        <view class="other-page__profile">
          <image v-if="profile.avatar" class="other-page__avatar" :src="profile.avatar" mode="aspectFill" />
          <IconBox v-else class="other-page__avatar" glyph="人" />
          <view class="other-page__actions">
            <button @tap="goChat">私信</button>
            <button :loading="userStore.isLoading" @tap="toggleFollow">{{ profile.isFollowed ? "已关注" : "关注" }}</button>
          </view>
          <text class="other-page__name">{{ profile.name || "校园用户" }}</text>
          <text class="other-page__meta">{{ [profile.college, profile.major, profile.className].filter(Boolean).join(" · ") }}</text>
          <text v-if="profile.bio" class="other-page__bio">{{ profile.bio }}</text>
          <view class="other-page__stats">
            <view>
              <text>{{ profile.publishCount || posts.length }}</text>
              <text>发布动态</text>
            </view>
            <view>
              <text>{{ profile.likeCount || 0 }}</text>
              <text>获得点赞</text>
            </view>
          </view>
        </view>

        <view class="other-page__tabs">
          <text>动态</text>
          <text>好物</text>
          <text>收藏</text>
        </view>

        <view v-if="posts.length" class="other-page__posts">
          <view v-for="item in posts" :key="item.id" class="other-page__post">
            <image v-if="item.image" :src="item.image" mode="aspectFill" />
            <IconBox v-else class="other-page__post-image" glyph="▣" />
            <text>{{ item.title }}</text>
            <view class="other-page__post-foot">
              <text>{{ item.likeCount || 0 }} 赞</text>
              <text>{{ item.createTime }}</text>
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
import IconBox from "@/components/IconBox.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useUserStore } from "@/store/user";

const userStore = useUserStore();
const userId = ref("");
const profile = computed(() => userStore.publicProfile);
const posts = computed(() => userStore.publicPosts || []);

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

onLoad((options) => {
  userId.value = options?.userId || "";
});

onMounted(loadProfile);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.other-page {
  min-height: 100vh;
  background: $surface;

  &__more {
    color: $text-primary;
    font-size: $font-size-xl-rpx;
  }

  &__body {
    padding-bottom: $spacing-64;
  }

  &__cover {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 320rpx;
    background: $surface_container;
  }

  &__cover-icon {
    width: 112rpx;
    height: 112rpx;
  }

  &__profile {
    position: relative;
    margin: -80rpx $spacing-32 0;
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__avatar {
    width: 128rpx;
    height: 128rpx;
    border-radius: $radius-full;
  }

  &__actions {
    position: absolute;
    top: $spacing-48;
    right: $spacing-40;
    display: flex;
  }

  &__actions button {
    width: 120rpx;
    height: 64rpx;
    margin-left: $spacing-16;
    border-radius: $radius-xl;
    background: $surface_container_low;
    color: $primary;
    font-size: $font-size-sm-rpx;
  }

  &__actions button:last-child {
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
  }

  &__name {
    display: block;
    margin-top: $spacing-24;
    color: $text-primary;
    font-size: $font-size-2xl-rpx;
  }

  &__meta,
  &__bio {
    display: block;
    margin-top: $spacing-12;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.5;
  }

  &__stats {
    display: flex;
    margin-top: $spacing-32;
  }

  &__stats view {
    flex: 1;
    padding: $spacing-28;
    border-radius: $radius-lg;
    background: $surface_container_low;
    text-align: center;
  }

  &__stats view:first-child {
    margin-right: $spacing-20;
  }

  &__stats text:first-child,
  &__stats text:last-child {
    display: block;
  }

  &__stats text:first-child {
    color: $text-primary;
    font-size: $font-size-xl-rpx;
  }

  &__stats text:last-child {
    margin-top: $spacing-6;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__tabs {
    display: flex;
    margin: $spacing-48 $spacing-32 $spacing-24;
  }

  &__tabs text {
    margin-right: $spacing-40;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__tabs text:first-child {
    color: $primary;
  }

  &__posts {
    display: flex;
    flex-wrap: wrap;
    padding: 0 $spacing-32;
  }

  &__post {
    width: 334rpx;
    margin: 0 $spacing-18 $spacing-28 0;
    overflow: hidden;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__post:nth-child(2n) {
    margin-right: 0;
  }

  &__post image,
  &__post-image {
    width: 100%;
    height: 260rpx;
  }

  &__post > text {
    display: block;
    padding: $spacing-18 $spacing-20 0;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
    line-height: 1.5;
  }

  &__post-foot {
    display: flex;
    justify-content: space-between;
    padding: $spacing-18 $spacing-20 $spacing-20;
  }

  &__post-foot text {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }
}
</style>
