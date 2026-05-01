<template>
  <view class="page-container chat-page">
    <AppHeader :title="title" show-back>
      <template #right><text class="chat-page__bell">♧</text></template>
    </AppHeader>

    <view class="page-body chat-page__body">
      <StateBlock v-if="!targetUserId" empty empty-text="缺少会话对象，无法发起私信" />
      <template v-else>
        <view class="chat-page__status">
          <text>在线</text>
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
          <IconBox v-if="!message.isMine" class="chat-page__avatar" glyph="TA" />
          <view class="chat-page__bubble" :class="{ 'chat-page__bubble--mine': message.isMine }">
            <text>{{ message.content }}</text>
            <text v-if="message.createTime">{{ message.createTime }}</text>
          </view>
          <IconBox v-if="message.isMine" class="chat-page__avatar" glyph="我" tone="blue" />
        </view>
      </template>
    </view>

    <view class="chat-page__input">
      <button class="chat-page__tool">＋</button>
      <input v-model="content" placeholder="输入消息..." confirm-type="send" @confirm="send" />
      <button class="chat-page__send" :loading="chatStore.isLoading" @tap="send">发送</button>
    </view>
  </view>
</template>

<script setup>
import { computed, ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import IconBox from "@/components/IconBox.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useChatStore } from "@/store/chat";

const targetUserId = ref("");
const targetName = ref("");
const content = ref("");
const chatStore = useChatStore();
const title = computed(() => targetName.value || "私信对话");

async function send() {
  if (!targetUserId.value || !content.value.trim()) return;
  try {
    await chatStore.sendText(targetUserId.value, content.value.trim());
    content.value = "";
    uni.showToast({ title: "已发送", icon: "none" });
  } catch (error) {}
}

async function loadMessages() {
  if (!chatStore.currentSession?.sessionId) return;
  try {
    await chatStore.fetchMessages(chatStore.currentSession.sessionId, { page: 1, pageSize: 20 });
    await chatStore.markRead(chatStore.currentSession.sessionId);
  } catch (error) {}
}

onLoad((options) => {
  targetUserId.value = options?.targetUserId || "";
  targetName.value = options?.targetName || "";
  if (options?.sessionId) {
    chatStore.setSession(options.sessionId);
    loadMessages();
  }
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.chat-page {
  min-height: 100vh;
  padding-bottom: 150rpx;
  background: $surface;

  &__bell {
    color: $text-secondary;
    font-size: $font-size-lg-rpx;
  }

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-56;
  }

  &__status {
    display: flex;
    justify-content: center;
    margin-bottom: $spacing-28;
  }

  &__status text {
    padding: $spacing-8 $spacing-20;
    border-radius: $radius-xl;
    background: $surface_container_low;
    color: $tertiary;
    font-size: $font-size-xs-rpx;
  }

  &__notice {
    display: flex;
    align-items: center;
    margin-bottom: $spacing-40;
    padding: $spacing-24;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__notice-icon {
    flex-shrink: 0;
    width: 56rpx;
    height: 56rpx;
    margin-right: $spacing-16;
  }

  &__notice text {
    flex: 1;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    line-height: 1.6;
  }

  &__row {
    display: flex;
    align-items: flex-end;
    margin-bottom: $spacing-28;
  }

  &__row--mine {
    justify-content: flex-end;
  }

  &__bubble {
    max-width: 520rpx;
    padding: $spacing-24 $spacing-28;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__bubble--mine {
    margin-right: $spacing-16;
    background: $primary;
  }

  &__bubble text:first-child,
  &__bubble text:last-child {
    display: block;
  }

  &__bubble text:first-child {
    color: $text-primary;
    font-size: $font-size-base-rpx;
    line-height: 1.6;
  }

  &__bubble text:last-child {
    margin-top: $spacing-10;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    text-align: right;
  }

  &__bubble--mine text:first-child {
    color: $on_primary;
  }

  &__bubble--mine text:last-child {
    color: $surface_container_high;
  }

  &__avatar {
    width: 64rpx;
    height: 64rpx;
    border-radius: $radius-full;
  }

  &__input {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    align-items: center;
    padding: $spacing-20 $spacing-32 calc(#{$spacing-20} + env(safe-area-inset-bottom));
    background: $surface_container_lowest;
    box-shadow: $shadow-lg;
  }

  &__tool,
  &__send {
    flex-shrink: 0;
    border-radius: $radius-lg;
    font-size: $font-size-sm-rpx;
  }

  &__tool {
    width: 72rpx;
    height: 72rpx;
    margin-right: $spacing-16;
    background: $surface_container_low;
    color: $primary;
    line-height: 72rpx;
  }

  input {
    flex: 1;
    height: 72rpx;
    padding: 0 $spacing-24;
    border-radius: $radius-lg;
    background: $surface_container_high;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__send {
    width: 116rpx;
    height: 72rpx;
    margin-left: $spacing-16;
    background: $primary;
    color: $on_primary;
  }
}
</style>
