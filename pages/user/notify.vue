<template>
  <view class="page-container notify-page">
    <view class="page-header">
      <AppHeader title="通知设置" show-back>
        <template #right>
          <text class="notify-page__gear">⚙</text>
        </template>
      </AppHeader>
    </view>
    <view class="page-body notify-page__body">
      <text class="notify-page__title">通知设置</text>
      <text class="notify-page__desc">定制您的校园信息流，确保您在合适的时间接收重要的动态。</text>

      <StateBlock
        v-if="userStore.isLoading || userStore.error || !settings"
        :loading="userStore.isLoading"
        :error="userStore.error"
        :empty="!userStore.isLoading && !settings"
        empty-text="暂无通知设置"
        @retry="loadSettings"
      />

      <view v-else>
        <view v-for="item in items" :key="item.key" class="notify-page__item flex-between">
          <view>
            <text>{{ item.title }}</text>
            <text>{{ item.desc }}</text>
          </view>
          <switch :checked="Boolean(settings[item.key])" :color="switchColor" @change="change(item.key, $event)" />
        </view>
        <view class="notify-page__image flex-center">
          <text>CAMPUS NOTICE</text>
        </view>
        <button class="notify-page__button" @tap="saveToast">保存设置</button>
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useUserStore } from "@/store/user";

const userStore = useUserStore();
const settings = computed(() => userStore.notifySettings);
const switchColor = "rgb(0, 93, 167)";
const items = [
  { key: "commentNotify", title: "评论通知", desc: "当有人评论您的动态时通知我" },
  { key: "likeNotify", title: "点赞通知", desc: "收到的点赞与互动实时提醒" },
  { key: "orderNotify", title: "跑腿任务更新", desc: "及时掌握您的跑腿订单进度" },
  { key: "systemNotify", title: "系统公告", desc: "重要的校园通告与功能升级" },
];

async function loadSettings() {
  try {
    await userStore.fetchNotifySettings(true);
  } catch (error) {}
}

async function change(key, event) {
  try {
    await userStore.saveNotifySetting(key, event.detail.value);
  } catch (error) {}
}

function saveToast() {
  uni.showToast({ title: "设置已保存", icon: "none" });
}

onMounted(loadSettings);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.notify-page {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-56;
  }

  &__gear {
    color: $primary;
    font-size: $font-size-xl-rpx;
  }

  &__title {
    display: block;
    color: $text-primary;
    font-size: $font-size-5xl-rpx;
    line-height: 1;
  }

  &__desc {
    display: block;
    margin-top: $spacing-20;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.7;
  }

  &__item {
    min-height: 120rpx;
    margin-top: $spacing-32;
    padding: $spacing-32;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__item view {
    flex: 1;
  }

  &__item view text:first-child {
    display: block;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__item view text:last-child {
    display: block;
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__image {
    width: 100%;
    height: 320rpx;
    margin-top: $spacing-56;
    border-radius: $radius-xl;
    background: $surface_container;
    color: $primary;
    font-size: $font-size-xs-rpx;
    letter-spacing: 4rpx;
  }

  &__button {
    height: 104rpx;
    margin-top: $spacing-48;
    border-radius: 52rpx;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-base-rpx;
  }
}
</style>
