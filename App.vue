<template>
  <view class="app">
    <slot></slot>
  </view>
</template>

<script setup>
import { onLaunch, onShow, onHide } from "@dcloudio/uni-app";
import { markAppLaunchStart } from "@/utils/performance";
import { useMessageStore } from "@/store/message";

const MESSAGE_POLL_INTERVAL = 30 * 1000;
let messagePollTimer = null;

function stopMessagePolling() {
  if (messagePollTimer) {
    clearInterval(messagePollTimer);
    messagePollTimer = null;
  }
}

function startMessagePolling() {
  if (!uni.getStorageSync("token")) return;
  stopMessagePolling();
  const messageStore = useMessageStore();
  messageStore.fetchUnreadSummary();
  messagePollTimer = setInterval(() => {
    if (!uni.getStorageSync("token")) {
      stopMessagePolling();
      return;
    }
    messageStore.fetchUnreadSummary();
  }, MESSAGE_POLL_INTERVAL);
}

function setNavigationBarColor() {
  uni.setNavigationBarColor({
    frontColor: "#000000",
    backgroundColor: "#ffffff",
    animation: {
      duration: 0,
    },
  });
}

function clearToastOnNavigation() {
  ["navigateTo", "redirectTo", "reLaunch", "switchTab", "navigateBack"].forEach((method) => {
    uni.addInterceptor(method, {
      invoke() {
        uni.hideToast();
      },
    });
  });
}

onLaunch(() => {
  markAppLaunchStart();
  clearToastOnNavigation();
  setNavigationBarColor();
  const token = uni.getStorageSync("token");
  if (!token) {
    uni.reLaunch({
      url: "/pages/login/index",
    });
    return;
  }
  startMessagePolling();
});

onShow(() => {
  setNavigationBarColor();
  startMessagePolling();
});

onHide(() => {
  stopMessagePolling();
});
</script>

<style lang="scss">
@import "@/styles/index.scss";
</style>
