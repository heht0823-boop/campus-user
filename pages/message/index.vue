<template>
  <view class="page-container message-page">
    <view class="page-header">
      <AppHeader title="消息中心" show-back>
        <template #right>
          <view class="message-page__actions">
            <text class="message-page__read" @tap="markAllRead">全部已读</text>
            <image
              class="message-page__settings"
              src="/static/icons/settings.png"
              mode="aspectFit"
              @tap="goSettings"
            />
          </view>
        </template>
      </AppHeader>
    </view>

    <view class="page-body message-page__body">
      <view class="message-page__types flex-between">
        <view
          v-for="item in types"
          :key="item.value"
          class="message-page__type flex-col-center"
          @tap="item.value === 'chat' ? goChatList() : switchType(item.value)"
        >
          <view class="message-page__type-icon flex-center">
            <image
              class="message-page__type-image"
              :src="item.icon"
              mode="aspectFit"
            />
            <view
              v-if="unreadByType[item.type] > 0"
              class="message-page__badge"
            >
              <image src="/static/icons/notice_number.png" mode="aspectFit" />
              <text>{{ badgeText(unreadByType[item.type]) }}</text>
            </view>
          </view>
          <text>{{ item.text }}</text>
        </view>
      </view>

      <text class="message-page__section">最近消息</text>

      <StateBlock
        v-if="
          messageStore.isLoading ||
          messageStore.error ||
          !messageStore.list.length
        "
        :loading="messageStore.isLoading"
        :error="messageStore.error"
        :empty="!messageStore.isLoading && !messageStore.list.length"
        empty-text="暂无消息"
        @retry="loadMessages"
      />

      <view v-else class="message-page__list">
        <VirtualList
          :list="messageStore.list"
          :item-h="80"
          :height="'calc(100vh - 520rpx)'"
          :loading="messageStore.isLoading"
          :total="messageStore.total"
          :page-size="messageStore.size || 20" :render-item="renderCard"
          @loadmore="loadMoreMessages" />
      </view>
    </view>

    <TabShell active="/pages/home/index" />
  </view>
</template>

<script setup>
import { h, computed, onMounted } from "vue";
import { onShow } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import VirtualList from "@/components/VirtualList.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useMessageStore } from "@/store/message";
import { useChatStore } from "@/store/chat";

const messageStore = useMessageStore();
const chatStore = useChatStore();
const types = [
  {
    text: "系统通知",
    value: "system",
    type: 1,
    icon: "/static/icons/system_notice.png",
  },
  {
    text: "服务订单",
    value: "order",
    type: 2,
    icon: "/static/icons/server_order.png",
  },
  {
    text: "互动提醒",
    value: "interaction",
    type: 3,
    icon: "/static/icons/interact_notice.png",
  },
  {
    text: "私信会话",
    value: "chat",
    type: "chat",
    icon: "/static/icons/feature_message.png",
  },
];

const unreadByType = computed(() => ({
  ...messageStore.unreadByType,
  chat: chatStore.sessions.reduce((sum, item) => sum + Number(item.unreadCount || 0), 0),
}));

async function loadMessages(page = 1) {
  try {
    await messageStore.fetchList({ page, pageSize: messageStore.size || 20 });
  } catch (error) {}
}

function loadMoreMessages() {
  const nextPage = messageStore.page + 1;
  messageStore.fetchList({ page: nextPage, pageSize: messageStore.size || 20, append: true });
}

function switchType(value) {
  messageStore.msgType = value;
  loadMessages();
}

function goSettings() {
  uni.navigateTo({ url: "/pages/user/settings" });
}

async function markAllRead() {
  try {
    await messageStore.fetchReadAll();
    uni.showToast({ title: "已全部标记", icon: "none" });
  } catch (error) {}
}

function openDetail(item) {
  messageStore.detail = item;
  uni.navigateTo({ url: `/pages/message/detail?id=${item.id}` });
}

function formatTime(value) {
  return value ? String(value).slice(11, 16) : "";
}

function messageIcon(item) {
  const match = types.find((type) => type.type === item.type);
  return match?.icon || "/static/icons/system_notice.png";
}

function badgeText(value) {
  return value > 99 ? "99+" : String(value);
}

function truncate(value, maxLength) {
  const text = String(value || "").trim();
  return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
}

function displayTitle(value) {
  return truncate(value, 18);
}

function displayContent(value) {
  return truncate(value, 32);
}

function goChatList() {
  uni.navigateTo({ url: "/pages/chat/list" });
}

function loadChatSessions() {
  chatStore.fetchSessions({ page: 1, pageSize: 30 }).catch(() => {});
}

function renderCard(item) {
  return h('view', { class: 'message-page__item', onClick: () => openDetail(item) }, [
    h('view', { class: 'message-page__avatar flex-center' }, [
      h('image', { class: 'message-page__avatar-icon', src: messageIcon(item), mode: 'aspectFit' })
    ]),
    h('view', { class: 'message-page__content' }, [
      h('view', { class: 'message-page__line flex-between' }, [
        h('text', { class: 'message-page__title' }, displayTitle(item.title)),
        h('text', { class: 'message-page__time' }, formatTime(item.createTime))
      ]),
      h('text', { class: 'message-page__desc' }, displayContent(item.content))
    ]),
    item.isRead === 0 ? h('image', { class: 'message-page__unread', src: '/static/icons/notice_mark.png', mode: 'aspectFit' }) : null
  ])
}
onMounted(loadMessages);
onShow(loadChatSessions);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.message-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-56;
  }

  &__actions {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: $spacing-24;
  }

  &__read {
    flex-shrink: 0;
    color: $primary;
    font-size: $font-size-sm-rpx;
  }

  &__settings {
    flex-shrink: 0;
    width: 42rpx;
    height: 42rpx;
  }

  &__types {
    margin-bottom: $spacing-56;
  }

  &__type {
    width: 23.5%;
    height: 216rpx;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__type > text {
    margin-top: $spacing-18;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__type-icon {
    position: relative;
    width: 96rpx;
    height: 96rpx;
    border-radius: $radius-2xl;
    background: $surface_container_low;
  }

  &__type-image {
    width: 52rpx;
    height: 52rpx;
  }

  &__badge {
    position: absolute;
    right: -12rpx;
    top: -12rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 38rpx;
    height: 38rpx;
  }

  &__badge image {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  &__badge text {
    position: relative;
    z-index: 1;
    min-width: 38rpx;
    height: 38rpx;
    color: $on_primary;
    font-size: 20rpx;
    font-weight: $font-weight-bold;
    line-height: 38rpx;
    text-align: center;
  }

  &__section {
    display: block;
    margin-bottom: $spacing-28;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: $spacing-28;
    padding-bottom: $spacing-48;
  }

  &__item {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
    height: 176rpx;
    padding: $spacing-28;
    box-sizing: border-box;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
    box-shadow: 0 10rpx 32rpx rgba(16, 42, 86, 0.08);
    overflow: hidden;
  }

  &__avatar {
    width: 92rpx;
    height: 92rpx;
    margin-right: $spacing-28;
    border-radius: $radius-full;
    background: $surface_container;
    overflow: hidden;
    flex-shrink: 0;
  }

  &__avatar-cover {
    width: 100%;
    height: 100%;
  }

  &__avatar-icon {
    width: 52rpx;
    height: 52rpx;
  }

  &__content {
    flex: 1;
    min-width: 0;
    height: 112rpx;
    overflow: hidden;
  }

  &__line {
    height: 42rpx;
    overflow: hidden;
  }

  &__title {
    flex: 1;
    min-width: 0;
    height: 42rpx;
    color: $text-primary;
    font-size: $font-size-base-rpx;
    font-weight: $font-weight-medium;
    line-height: 42rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__time {
    flex-shrink: 0;
    margin-left: $spacing-20;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    line-height: 42rpx;
  }

  &__desc {
    display: block;
    height: 64rpx;
    margin-top: $spacing-6;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 32rpx;
    overflow: hidden;
  }

  &__unread {
    position: absolute;
    right: $spacing-28;
    bottom: $spacing-24;
    width: 18rpx;
    height: 18rpx;
  }
}
</style>
