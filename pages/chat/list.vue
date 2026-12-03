<template>
  <view class="page-container chat-list-page">
    <view class="page-header">
      <AppHeader title="私信会话" show-back>
        <template #right>
          <text class="chat-list-page__hint">仅展示最近联系人</text>
        </template>
      </AppHeader>
    </view>

    <view class="page-body chat-list-page__body">
      <StateBlock
        v-if="!chatStore.sessions.length"
        :loading="chatStore.isLoading"
        :error="chatStore.error"
        :empty="!chatStore.isLoading && !chatStore.sessions.length"
        empty-text="还没有私信会话，去校园圈找同学聊聊吧"
        @retry="loadSessions"
      />

      <view v-else class="chat-list-page__list">
        <view
          v-for="item in chatStore.sessions"
          :key="item.sessionId"
          class="chat-list-page__item"
          @tap="openSession(item)"
        >
          <view class="chat-list-page__avatar-wrap">
            <image class="chat-list-page__avatar" :src="item.otherUserAvatar || '/static/icons/fallback_user.png'" mode="aspectFill" />
            <view v-if="Number(item.unreadCount) > 0" class="chat-list-page__badge">
              <text>{{ item.unreadCount > 99 ? "99+" : item.unreadCount }}</text>
            </view>
          </view>
          <view class="chat-list-page__main">
            <view class="chat-list-page__top">
              <text class="chat-list-page__name">{{ item.otherUserName || "校园同学" }}</text>
              <text class="chat-list-page__time">{{ formatSessionTime(item.lastMessageTime) }}</text>
            </view>
            <text class="chat-list-page__preview">{{ item.lastMessage || "暂无消息" }}</text>
          </view>
          <image class="chat-list-page__arrow" src="/static/icons/arrow_right.png" mode="aspectFit" />
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { onShow } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useChatStore } from "@/store/chat";

const chatStore = useChatStore();

async function loadSessions() {
  try {
    await chatStore.fetchSessions({ page: 1, pageSize: 30 });
  } catch (error) {}
}

function openSession(item) {
  chatStore.setSession(item.sessionId, item);
  const targetUserId = item.otherUserId || "";
  const targetName = encodeURIComponent(item.otherUserName || "");
  uni.navigateTo({
    url: `/pages/chat/index?sessionId=${item.sessionId}&targetUserId=${targetUserId}&targetName=${targetName}`,
  });
}

function formatSessionTime(value) {
  if (!value) return "";
  const date = new Date(String(value).replace(" ", "T"));
  if (Number.isNaN(date.getTime())) return "";
  const now = new Date();
  const sameDay = date.toDateString() === now.toDateString();
  if (sameDay) {
    return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
  }
  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  if (date.toDateString() === yesterday.toDateString()) return "昨天";
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

onShow(loadSessions);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.chat-list-page {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-24 $spacing-32 $spacing-56;
  }

  &__hint {
    font-size: 24rpx;
    color: $on_surface_variant;
  }

  &__list {
    border-radius: $radius-2xl;
    overflow: hidden;
    background: $surface_container_lowest;
    box-shadow: $shadow-sm;
  }

  &__item {
    display: flex;
    align-items: center;
    gap: $spacing-24;
    padding: $spacing-28 $spacing-28;
    border-bottom: 1rpx solid $border-base;

    &:last-child {
      border-bottom: none;
    }

    &:active {
      background: $surface_container_low;
    }
  }

  &__avatar-wrap {
    position: relative;
    flex-shrink: 0;
  }

  &__avatar {
    width: 96rpx;
    height: 96rpx;
    border-radius: 50%;
    background: $surface_container;
  }

  &__badge {
    position: absolute;
    top: -8rpx;
    right: -10rpx;
    min-width: 34rpx;
    height: 34rpx;
    padding: 0 10rpx;
    border-radius: 999rpx;
    background: $error-color;
    border: 3rpx solid $surface_container_lowest;
    display: flex;
    align-items: center;
    justify-content: center;

    text {
      font-size: 20rpx;
      color: #fff;
      line-height: 1;
    }
  }

  &__main {
    flex: 1;
    min-width: 0;
  }

  &__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: $spacing-16;
  }

  &__name {
    font-size: 30rpx;
    font-weight: 600;
    color: $on_surface;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__time {
    flex-shrink: 0;
    font-size: 22rpx;
    color: $on_surface_variant;
  }

  &__preview {
    margin-top: 8rpx;
    font-size: 26rpx;
    color: $on_surface_variant;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__arrow {
    width: 28rpx;
    height: 28rpx;
    flex-shrink: 0;
    opacity: 0.5;
  }
}
</style>
