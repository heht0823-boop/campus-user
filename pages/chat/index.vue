<template>
  <view class="page-container chat-page">
    <AppHeader :title="title" show-back>
      <template #title>
        <view class="chat-page__header-title">
          <text class="ellipsis">{{ title }}</text>
        </view>
      </template>
    </AppHeader>

    <view class="page-body chat-page__body">
      <StateBlock
        v-if="!targetUserId"
        empty
        empty-text="缺少会话对象，无法发起私信"
      />
      <template v-else>
        <view class="chat-page__date flex-center">
          <text>今天</text>
        </view>
        <StateBlock
          v-if="chatStore.isLoading && !chatStore.messages.length"
          loading
          empty-text="正在加载消息"
        />
        <view
          v-for="message in chatStore.messages"
          :key="message.id || message.createTime"
          class="chat-page__row"
          :class="{ 'chat-page__row--mine': message.isMine }"
        >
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
                'chat-page__bubble--voice': message.msgType === 3,
              }"
            >
              <image
                v-if="message.msgType === 2 && message.fileUrl"
                class="chat-page__message-image"
                :src="message.fileUrl"
                mode="aspectFill"
              />
              <view
                v-else-if="message.msgType === 3"
                class="chat-page__voice flex-start"
              >
                <image src="/static/icons/chat-voice.png" mode="aspectFit" />
                <view></view>
                <text>{{ message.voiceDuration || 12 }}"</text>
              </view>
              <text v-else>{{ message.content }}</text>
            </view>
            <text
              v-if="message.createTime"
              class="chat-page__time"
              :class="{ 'chat-page__time--mine': message.isMine }"
              >{{ formatTime(message.createTime) }}</text
            >
          </view>
          <image
            v-if="message.isMine"
            class="chat-page__avatar"
            :src="myAvatar"
            mode="aspectFill"
          />
        </view>
      </template>
    </view>

    <view class="chat-page__input">
      <button class="chat-page__tool">
        <image src="/static/icons/chat-plus.png" mode="aspectFit" />
      </button>
      <input
        v-model="content"
        placeholder="输入消息..."
        confirm-type="send"
        @confirm="send"
      />
      <button class="chat-page__emoji">
        <image src="/static/icons/chat-emoji.png" mode="aspectFit" />
      </button>
      <button
        class="chat-page__send"
        :loading="chatStore.isLoading"
        @tap="send"
      >
        <image src="/static/icons/chat-send.png" mode="aspectFit" />
      </button>
    </view>
  </view>
</template>

<script setup>
import { computed, ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useChatStore } from "@/store/chat";

const targetUserId = ref("");
const targetName = ref("");
const content = ref("");
const chatStore = useChatStore();
const title = computed(
  () => targetName.value || chatStore.currentSession?.otherUserName || "私信",
);
const peerAvatar = computed(
  () =>
    chatStore.currentSession?.otherUserAvatar ||
    "/static/icons/fallback_chat.png",
);
const myAvatar = computed(() => "/static/icons/fallback_user.png");

async function send() {
  if (!targetUserId.value || !content.value.trim()) return;
  try {
    await chatStore.sendText(targetUserId.value, content.value.trim());
    content.value = "";
    uni.showToast({ title: "已发送", icon: "none" });
  } catch (error) {}
}

async function loadMessages() {
  if (!targetUserId.value && !chatStore.currentSession?.sessionId) {
    uni.showToast({ title: "缺少聊天对象", icon: "none" });
    return;
  }
  try {
    const sessionId =
      chatStore.currentSession?.sessionId ||
      (await chatStore.ensureSession(targetUserId.value));
    if (!sessionId) {
      uni.showToast({ title: "创建会话失败", icon: "none" });
      return;
    }
    await chatStore.fetchMessages(sessionId, { page: 1, pageSize: 20 });
    await chatStore.markRead(sessionId);
  } catch (error) {
    uni.showToast({ title: "加载消息失败", icon: "none" });
  }
}

onLoad((options) => {
  targetUserId.value = options?.targetUserId || "";
  targetName.value = options?.targetName || "";
  if (options?.sessionId) {
    chatStore.setSession(options.sessionId);
  }
  if (!targetUserId.value && !options?.sessionId) {
    uni.showToast({ title: "缺少聊天对象", icon: "none" });
    return;
  }
  loadMessages();
});

function formatTime(value) {
  const text = String(value || "").replace("T", " ");
  return text.slice(11, 16) || text.slice(0, 5);
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.chat-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: #f5f6ff;

  &__body {
    padding: 38rpx 32rpx 56rpx;
  }

  &__header-title {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 0;
    max-width: 100%;
  }

  &__header-title > text {
    display: block;
    max-width: 260rpx;
    color: #172852;
    font-size: 30rpx;
    font-weight: 500;
  }

  &__header-status {
    display: flex;
    align-items: center;
    flex-shrink: 0;
    margin-left: 18rpx;
  }

  &__header-status image {
    flex-shrink: 0;
    width: 12rpx;
    height: 12rpx;
    margin-right: 8rpx;
  }

  &__header-status text {
    color: #209600;
    font-size: 22rpx;
  }

  &__date {
    margin-bottom: 42rpx;
  }

  &__date text {
    padding: 10rpx 22rpx;
    border-radius: 22rpx;
    background: #e8eefc;
    color: #7481a3;
    font-size: 22rpx;
  }

  &__row {
    display: flex;
    align-items: flex-end;
    margin-bottom: 36rpx;
  }

  &__row--mine {
    justify-content: flex-end;
  }

  &__row:not(.chat-page__row--mine) &__avatar {
    margin-right: 22rpx;
  }

  &__row--mine &__avatar {
    margin-left: 22rpx;
  }

  &__message {
    max-width: 500rpx;
  }

  &__bubble {
    padding: 28rpx 32rpx;
    border-radius: 0 36rpx 36rpx 36rpx;
    background: #ffffff;
    box-shadow: 0 18rpx 48rpx rgba(52, 76, 136, 0.06);
  }

  &__bubble--mine {
    border-radius: 36rpx 0 36rpx 36rpx;
    background: #2f86d5;
  }

  &__bubble > text {
    display: block;
    color: #172852;
    font-size: 28rpx;
    line-height: 1.6;
  }

  &__bubble--mine > text {
    color: $on_primary;
  }

  &__bubble--image {
    padding: 12rpx;
    border-radius: 28rpx;
  }

  &__message-image {
    display: block;
    width: 376rpx;
    height: 216rpx;
    border-radius: 18rpx;
    background: #dce7ff;
  }

  &__voice {
    width: 292rpx;
    height: 68rpx;
    color: #ffffff;
  }

  &__voice image {
    width: 30rpx;
    height: 30rpx;
    margin-right: 22rpx;
    filter: brightness(0) invert(1);
  }

  &__voice view {
    width: 96rpx;
    height: 6rpx;
    margin-right: 18rpx;
    border-radius: 4rpx;
    background: #ffffff;
  }

  &__voice text {
    color: #dcecff;
    font-size: 22rpx;
  }

  &__time {
    display: block;
    margin-top: 12rpx;
    color: #667597;
    font-size: 20rpx;
    line-height: 1;
  }

  &__time--mine {
    text-align: right;
  }

  &__avatar {
    flex-shrink: 0;
    width: 72rpx;
    height: 72rpx;
    border-radius: 18rpx;
    background: #dce7ff;
  }

  &__input {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    align-items: center;
    padding: 32rpx 24rpx calc(32rpx + env(safe-area-inset-bottom));
    border-radius: 36rpx 36rpx 0 0;
    background: #ffffff;
    box-shadow: 0 -14rpx 42rpx rgba(52, 76, 136, 0.08);
  }

  &__tool,
  &__emoji,
  &__send {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    padding: 0;
  }

  &__tool {
    width: 64rpx;
    height: 64rpx;
    margin-right: 20rpx;
    border-radius: 20rpx;
    background: #e8eefc;
  }

  &__tool image,
  &__emoji image {
    width: 34rpx;
    height: 34rpx;
  }

  input {
    flex: 1;
    height: 72rpx;
    padding: 0 72rpx 0 28rpx;
    border-radius: 16rpx;
    background: #dce7ff;
    color: #172852;
    font-size: 26rpx;
  }

  &__emoji {
    width: 54rpx;
    height: 54rpx;
    margin-left: -64rpx;
    margin-right: 20rpx;
    background: transparent;
  }

  &__send {
    width: 72rpx;
    height: 72rpx;
    border-radius: 20rpx;
    background: #2f86d5;
    box-shadow: 0 12rpx 28rpx rgba(47, 134, 213, 0.24);
  }

  &__send image {
    width: 36rpx;
    height: 36rpx;
    filter: brightness(0) invert(1);
  }
}
</style>
