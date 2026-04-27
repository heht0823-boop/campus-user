<template>
  <view class="page-container chat-page">
    <view class="page-header">
      <AppHeader title="学术工作协助" show-back>
        <template #right><image class="chat-page__avatar" src="http://default.png" mode="aspectFill" /></template>
      </AppHeader>
    </view>
    <view class="page-body chat-page__body">
      <StateBlock v-if="!targetUserId" empty empty-text="缺少会话对象，无法发起私信" />
      <template v-else>
        <text class="chat-page__tip">接口文档暂未提供消息历史列表，本页仅支持创建会话并发送新消息。</text>
        <view v-for="message in chatStore.sentMessages" :key="message.id || message.createTime" class="chat-page__bubble chat-page__bubble--mine">
          {{ message.content }}
        </view>
      </template>
    </view>
    <view class="chat-page__input flex-between">
      <input v-model="content" placeholder="输入消息..." />
      <button :loading="chatStore.isLoading" @tap="send">发送</button>
    </view>
  </view>
</template>

<script setup>
import { ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useChatStore } from "@/store/chat";

const targetUserId = ref("");
const content = ref("");
const chatStore = useChatStore();

async function send() {
  if (!targetUserId.value || !content.value.trim()) return;
  try {
    await chatStore.sendText(targetUserId.value, content.value.trim());
    content.value = "";
    uni.showToast({ title: "已发送", icon: "none" });
  } catch (error) {}
}

onLoad((options) => {
  targetUserId.value = options?.targetUserId || "";
  if (options?.sessionId) chatStore.setSession(options.sessionId);
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";
.chat-page{min-height:100vh;background:$surface;&__avatar{width:64rpx;height:64rpx;border-radius:$radius-full;}&__body{padding:$spacing-40;padding-bottom:180rpx;}&__tip{display:block;margin:0 auto $spacing-40;padding:$spacing-24;border-radius:$radius-xl;background:$surface_container_low;color:$text-secondary;font-size:$font-size-xs-rpx;text-align:center;line-height:1.6;}&__bubble{max-width:540rpx;margin-left:auto;margin-bottom:$spacing-24;padding:$spacing-28;border-radius:$radius-2xl;background:$primary;color:$on_primary;font-size:$font-size-base-rpx;line-height:1.6;}&__input{position:fixed;left:$spacing-32;right:$spacing-32;bottom:$spacing-32;padding:$spacing-20;border-radius:$radius-2xl;background:$surface_container_lowest;box-shadow:$shadow-lg;}.chat-page__input input{flex:1;height:72rpx;padding:0 $spacing-24;border-radius:$radius-lg;background:$surface_container_low;color:$text-primary;font-size:$font-size-sm-rpx;}.chat-page__input button{width:116rpx;height:72rpx;margin-left:$spacing-16;border-radius:$radius-lg;background:$primary;color:$on_primary;font-size:$font-size-sm-rpx;}}
</style>
