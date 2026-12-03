<template>
  <view class="chat-page">
    <view class="page-header">
      <AppHeader :title="title" show-back>
        <template #right>
          <view class="chat-page__status">
            <view class="chat-page__status-dot"></view>
            <text>校园私信</text>
          </view>
        </template>
      </AppHeader>
    </view>

    <view class="chat-page__body">
      <button v-if="chatStore.messages.length < chatStore.total" class="chat-page__older" @tap="loadOlder">
        加载更早消息
      </button>

      <view v-if="chatStore.isLoading && !chatStore.messages.length" class="chat-page__loading">
        <view class="chat-page__spinner"></view>
        <text>正在加载消息</text>
      </view>

      <view
        v-for="message in messageRows"
        :key="message.id || message.createTime"
        class="chat-page__message-wrap"
      >
        <text v-if="message.dateLabel" class="chat-page__date flex-center">{{ message.dateLabel }}</text>
        <view class="chat-page__row" :class="{ 'chat-page__row--mine': message.isMine }">
          <image
            v-if="!message.isMine"
            class="chat-page__avatar"
            :src="peerAvatar"
            mode="aspectFill"
          />
          <view class="chat-page__message">
            <view
              class="chat-page__bubble"
              :class="{
                'chat-page__bubble--mine': message.isMine,
                'chat-page__bubble--image': message.msgType === 2,
                'chat-page__bubble--recalled': Number(message.status) === 0,
              }"
              @longpress="openRecall(message)"
            >
              <image
                v-if="message.msgType === 2 && message.fileUrl"
                class="chat-page__message-image"
                :src="message.fileUrl"
                mode="aspectFill"
              />
              <text v-else>{{ message.content }}</text>
            </view>
            <text
              v-if="message.createTime"
              class="chat-page__time"
              :class="{ 'chat-page__time--mine': message.isMine }"
            >{{ formatTime(message.createTime) }}</text>
          </view>
          <image
            v-if="message.isMine"
            class="chat-page__avatar"
            :src="myAvatar"
            mode="aspectFill"
          />
        </view>
      </view>

      <view v-if="!chatStore.messages.length && !chatStore.isLoading" class="chat-page__empty">
        <image src="/static/icons/fallback_chat.png" mode="aspectFit" />
        <text>还没有消息，打个招呼吧</text>
      </view>
    </view>

    <view class="chat-page__input">
      <input
        v-model="content"
        class="chat-page__input-field"
        placeholder="输入消息..."
        confirm-type="send"
        :maxlength="2000"
        @confirm="send"
      />
      <button
        class="chat-page__send"
        :class="{ 'chat-page__send--disabled': !content.trim() }"
        :loading="chatStore.isLoading"
        :disabled="!content.trim() || chatStore.isLoading"
        @tap="send"
      >
        <image src="/static/icons/chat-send.png" mode="aspectFit" />
      </button>
    </view>

    <AppDialog
      v-model="recallVisible"
      title="撤回消息"
      content="仅支持撤回 2 分钟内发送的消息，撤回后对方将看到提示。"
      confirm-text="撤回"
      cancel-text="取消"
      danger
      @confirm="doRecall"
    />
  </view>
</template>

<script setup>
import { computed, nextTick, ref } from "vue";
import { onLoad, onShow, onHide, onUnload } from "@dcloudio/uni-app";
import AppDialog from "@/components/AppDialog.vue";
import AppHeader from "@/components/AppHeader.vue";
import { useChatStore } from "@/store/chat";

const targetUserId = ref("");
const targetName = ref("");
const content = ref("");
const chatStore = useChatStore();
const recallVisible = ref(false);
const recallTarget = ref(null);
let pollTimer = null;

const title = computed(
  () => targetName.value || chatStore.currentSession?.otherUserName || "私信",
);
const peerAvatar = computed(
  () => chatStore.currentSession?.otherUserAvatar || "/static/icons/fallback_chat.png",
);
const myAvatar = computed(() => "/static/icons/fallback_user.png");

// 按自然日插入日期分隔，跨天聊天不再统一显示“今天”。
const messageRows = computed(() => {
  let lastDateKey = "";
  return chatStore.messages.map((message) => {
    const dateKey = String(message.createTime || "").slice(0, 10);
    const dateLabel =
      dateKey && dateKey !== lastDateKey ? formatDateLabel(message.createTime) : "";
    if (dateKey) lastDateKey = dateKey;
    return { ...message, dateLabel };
  });
});

async function loadMessages() {
  if (!targetUserId.value && !chatStore.currentSession?.sessionId) {
    uni.showToast({ title: "缺少聊天对象", icon: "none" });
    return;
  }
  try {
    const sessionId =
      (targetUserId.value
        ? await chatStore.ensureSession(targetUserId.value)
        : chatStore.currentSession?.sessionId) || "";
    if (!sessionId) {
      uni.showToast({ title: "创建会话失败", icon: "none" });
      return;
    }
    await chatStore.fetchMessages(sessionId, { page: 1, pageSize: 20 });
    await chatStore.markRead(sessionId);
    scrollToBottom();
  } catch (error) {
    uni.showToast({ title: "加载消息失败", icon: "none" });
  }
}

async function loadOlder() {
  const firstId = chatStore.messages[0]?.id;
  if (!firstId || !chatStore.currentSession?.sessionId) return;
  try {
    await chatStore.fetchMessages(chatStore.currentSession.sessionId, {
      page: 1,
      pageSize: 20,
      beforeId: firstId,
    });
  } catch (error) {}
}

async function send() {
  const text = content.value.trim();
  if (!text) return;
  try {
    await chatStore.sendText(targetUserId.value, text);
    content.value = "";
    scrollToBottom();
  } catch (error) {}
}

function scrollToBottom() {
  nextTick(() => {
    uni.pageScrollTo({ scrollTop: 999999, duration: 0, fail: () => {} });
  });
}

function openRecall(message) {
  if (!message.isMine || Number(message.status) === 0) return;
  const sentAt = new Date(message.createTime).getTime();
  if (!sentAt || Date.now() - sentAt > 2 * 60 * 1000) {
    uni.showToast({ title: "超过 2 分钟的消息无法撤回", icon: "none" });
    return;
  }
  recallTarget.value = message;
  recallVisible.value = true;
}

async function doRecall() {
  if (!recallTarget.value?.id) return;
  try {
    await chatStore.recallMessage(recallTarget.value.id);
    uni.showToast({ title: "消息已撤回", icon: "none" });
  } catch (error) {}
  recallTarget.value = null;
}

function startPolling() {
  stopPolling();
  if (!chatStore.currentSession?.sessionId) return;
  pollTimer = setInterval(pollOnce, 8000);
}

function stopPolling() {
  if (pollTimer) {
    clearInterval(pollTimer);
    pollTimer = null;
  }
}

async function pollOnce() {
  const sessionId = chatStore.currentSession?.sessionId;
  if (!sessionId || chatStore.isLoading) return;
  try {
    await chatStore.fetchMessages(sessionId, { page: 1, pageSize: 50, poll: true });
    const hasUnread = chatStore.messages.some(
      (message) => !message.isMine && Number(message.status) !== 0 && !message.isRead,
    );
    if (hasUnread) await chatStore.markRead(sessionId);
  } catch (error) {}
}

onLoad((options) => {
  targetUserId.value = options?.targetUserId || "";
  try {
    targetName.value = decodeURIComponent(options?.targetName || "");
  } catch (error) {
    targetName.value = options?.targetName || "";
  }
  if (options?.sessionId) chatStore.setSession(options.sessionId);
  if (!targetUserId.value && !options?.sessionId) {
    uni.showToast({ title: "缺少聊天对象", icon: "none" });
    return;
  }
  loadMessages().then(startPolling);
});

onShow(() => {
  if (chatStore.currentSession?.sessionId) startPolling();
});

onHide(stopPolling);
onUnload(stopPolling);

function formatTime(value) {
  const text = String(value || "").replace("T", " ");
  return text.slice(11, 16) || text.slice(0, 5);
}

function formatDateLabel(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const today = new Date();
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
  const startOfDate = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  const diffDays = Math.round((startOfToday - startOfDate) / (24 * 60 * 60 * 1000));
  if (diffDays === 0) return "今天";
  if (diffDays === 1) return "昨天";
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.chat-page {
  min-height: 100vh;
  padding-bottom: 180rpx;
  background: $surface;

  &__status {
    display: flex;
    align-items: center;
    gap: 8rpx;
    color: $text-secondary;
    font-size: 21rpx;
  }

  &__status-dot {
    width: 10rpx;
    height: 10rpx;
    border-radius: 50%;
    background: $success-color;
  }

  &__body {
    padding: 24rpx 28rpx 56rpx;
  }

  &__older {
    height: 60rpx;
    margin: 0 auto 28rpx;
    padding: 0 26rpx;
    border-radius: 30rpx;
    background: $surface_container_low;
    color: $text-secondary;
    font-size: 22rpx;
  }

  &__loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 18rpx;
    padding: 80rpx 0;
    color: $text-placeholder;
    font-size: 24rpx;
  }

  &__spinner {
    width: 34rpx;
    height: 34rpx;
    border: 4rpx solid rgba(47, 107, 255, 0.14);
    border-top-color: $primary;
    border-radius: 50%;
    animation: chat-spin 0.8s linear infinite;
  }

  &__message-wrap {
    display: block;
  }

  &__date {
    margin: 18rpx 0 30rpx;
  }

  &__date text {
    padding: 8rpx 18rpx;
    border-radius: 18rpx;
    background: rgba(47, 107, 255, 0.06);
    color: $text-secondary;
    font-size: 21rpx;
  }

  &__row {
    display: flex;
    align-items: flex-end;
    margin-bottom: 32rpx;
  }

  &__row--mine {
    justify-content: flex-end;
  }

  &__row:not(.chat-page__row--mine) &__avatar {
    margin-right: 20rpx;
  }

  &__row--mine &__avatar {
    margin-left: 20rpx;
  }

  &__message {
    max-width: 500rpx;
  }

  &__bubble {
    padding: 22rpx 28rpx;
    border: 1rpx solid rgba(216, 224, 236, 0.7);
    border-radius: 8rpx 28rpx 28rpx 28rpx;
    background: #ffffff;
    box-shadow: 0 10rpx 30rpx rgba(31, 53, 102, 0.06);
  }

  &__bubble--mine {
    border-color: rgba(47, 107, 255, 0.12);
    border-radius: 28rpx 8rpx 28rpx 28rpx;
    background: $gradient-primary;
    box-shadow: 0 12rpx 30rpx rgba(47, 107, 255, 0.2);
  }

  &__bubble--recalled {
    border-color: transparent;
    background: $surface_container_low;
    box-shadow: none;
  }

  &__bubble > text {
    display: block;
    color: $text-primary;
    font-size: 28rpx;
    line-height: 1.65;
    word-break: break-word;
  }

  &__bubble--mine > text {
    color: #ffffff;
  }

  &__bubble--recalled > text {
    color: $text-placeholder !important;
    font-size: 24rpx;
  }

  &__bubble--image {
    padding: 8rpx;
    border-radius: 20rpx;
  }

  &__message-image {
    display: block;
    width: 376rpx;
    height: 216rpx;
    border-radius: 14rpx;
    background: $surface_container_low;
  }

  &__time {
    display: block;
    margin-top: 10rpx;
    color: $text-placeholder;
    font-size: 20rpx;
    line-height: 1;
  }

  &__time--mine {
    text-align: right;
  }

  &__avatar {
    flex-shrink: 0;
    width: 68rpx;
    height: 68rpx;
    border-radius: 20rpx;
    background: $surface_container_low;
    box-shadow: 0 6rpx 16rpx rgba(31, 53, 102, 0.08);
  }

  &__empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20rpx;
    padding: 160rpx 0;
    color: $text-placeholder;
    font-size: 25rpx;
  }

  &__empty image {
    width: 120rpx;
    height: 120rpx;
    opacity: 0.8;
  }

  &__input {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    align-items: center;
    gap: 18rpx;
    padding: 24rpx 28rpx calc(24rpx + env(safe-area-inset-bottom));
    border-top: 1rpx solid rgba(216, 224, 236, 0.8);
    background: rgba(255, 255, 255, 0.94);
    box-shadow: 0 -12rpx 36rpx rgba(31, 53, 102, 0.06);
    backdrop-filter: blur(20rpx);
  }

  &__input-field {
    flex: 1;
    height: 76rpx;
    padding: 0 28rpx;
    border: 1rpx solid $border-base;
    border-radius: 22rpx;
    background: $surface_container_low;
    color: $text-primary;
    font-size: 27rpx;
    transition: border-color $duration-fast $ease-out, background $duration-fast $ease-out;
  }

  &__send {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 76rpx;
    height: 76rpx;
    padding: 0;
    border-radius: 22rpx;
    background: $gradient-primary;
    box-shadow: 0 10rpx 24rpx rgba(47, 107, 255, 0.26);
    transition: opacity $duration-fast $ease-out, transform $duration-fast $ease-out;
  }

  &__send--disabled {
    opacity: 0.45;
    box-shadow: none;
  }

  &__send:active {
    transform: scale(0.96);
  }

  &__send image {
    width: 34rpx;
    height: 34rpx;
    filter: brightness(0) invert(1);
  }
}

@keyframes chat-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
