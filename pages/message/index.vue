<template>
  <view class="page-container message-page">
    <view class="page-header">
      <AppHeader title="消息中心" show-back right-text="全部已读" @tap="markAllRead">
        <template #right>
          <text class="message-page__read" @tap="markAllRead">全部已读</text>
        </template>
      </AppHeader>
    </view>

    <view class="page-body message-page__body">
      <view class="message-page__types flex-between">
        <view v-for="item in types" :key="item.value" class="message-page__type flex-col-center" @tap="switchType(item.value)">
          <view class="message-page__type-icon flex-center">
            <IconBox :glyph="item.glyph" :tone="item.tone" />
            <text v-if="item.value === '互动' && messageStore.unreadCount" class="message-page__dot">{{ messageStore.unreadCount }}</text>
          </view>
          <text>{{ item.text }}</text>
        </view>
      </view>

      <text class="message-page__section">最近消息</text>

      <StateBlock
        v-if="messageStore.isLoading || messageStore.error || !messageStore.list.length"
        :loading="messageStore.isLoading"
        :error="messageStore.error"
        :empty="!messageStore.isLoading && !messageStore.list.length"
        empty-text="暂无消息"
        @retry="loadMessages"
      />

      <view v-else class="message-page__list">
        <view v-for="item in messageStore.list" :key="item.id" class="message-page__item" @tap="openDetail(item)">
          <view class="message-page__avatar flex-center">
            <text>{{ item.typeText.slice(0, 1) }}</text>
          </view>
          <view class="message-page__content">
            <view class="message-page__line flex-between">
              <text class="message-page__title ellipsis">{{ item.title }}</text>
              <text class="message-page__time">{{ formatTime(item.createTime) }}</text>
            </view>
            <text class="message-page__desc ellipsis-2">{{ item.content }}</text>
          </view>
          <view v-if="item.isRead === 0" class="message-page__unread"></view>
        </view>
      </view>
    </view>

    <TabShell active="/pages/home/index" />
  </view>
</template>

<script setup>
import { onMounted } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import IconBox from "@/components/IconBox.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useMessageStore } from "@/store/message";

const messageStore = useMessageStore();
const types = [
  { text: "系统通知", value: "system", glyph: "↯", tone: "blue" },
  { text: "服务订单", value: "order", glyph: "▣", tone: "green" },
  { text: "互动提醒", value: "互动", glyph: "■", tone: "blue" },
];

async function loadMessages() {
  try {
    await messageStore.fetchList({ page: 1, pageSize: 20 });
  } catch (error) {}
}

function switchType(value) {
  messageStore.msgType = value;
  loadMessages();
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

onMounted(loadMessages);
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

  &__read {
    color: $primary;
    font-size: $font-size-sm-rpx;
  }

  &__types {
    margin-bottom: $spacing-56;
  }

  &__type {
    width: 31%;
    height: 232rpx;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__type-icon {
    position: relative;
    margin-bottom: $spacing-20;
  }

  &__dot {
    position: absolute;
    right: -6rpx;
    top: -6rpx;
    min-width: 32rpx;
    height: 32rpx;
    padding: 0 $spacing-8;
    border-radius: 16rpx;
    background: $error-color;
    color: $on_primary;
    font-size: 20rpx;
    text-align: center;
    line-height: 32rpx;
  }

  &__section {
    display: block;
    margin-bottom: $spacing-24;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__item {
    position: relative;
    display: flex;
    min-height: 144rpx;
    margin-bottom: $spacing-24;
    padding: $spacing-24;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__avatar {
    width: 88rpx;
    height: 88rpx;
    margin-right: $spacing-24;
    border-radius: $radius-full;
    background: $surface_container;
    color: $primary;
    font-size: $font-size-sm-rpx;
    flex-shrink: 0;
  }

  &__content {
    flex: 1;
    min-width: 0;
  }

  &__title {
    max-width: 330rpx;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__time {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__desc {
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.45;
  }

  &__unread {
    position: absolute;
    right: $spacing-24;
    bottom: $spacing-24;
    width: 14rpx;
    height: 14rpx;
    border-radius: $radius-full;
    background: $error-color;
  }
}
</style>
