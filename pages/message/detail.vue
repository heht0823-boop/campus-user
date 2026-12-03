<template>
  <view class="page-container detail-page">
    <view class="page-header">
      <AppHeader title="消息详情" show-back />
    </view>

    <view class="page-body detail-page__body">
      <StateBlock
        v-if="activeLoading || activeError || !detail"
        :loading="activeLoading"
        :error="activeError"
        :empty="!activeLoading && !detail"
        empty-text="未找到消息详情"
        @retry="loadDetail"
      />

      <template v-else>
        <view class="detail-page__head">
          <view class="detail-page__chips flex-between">
            <text class="detail-page__tag">{{ detail.typeText }}</text>
            <view class="detail-page__read" :class="{ 'detail-page__read--unread': !detail.isRead }">
              <view></view>
              <text>{{ detail.isRead ? "已读" : "未读" }}</text>
            </view>
          </view>
          <text class="detail-page__title">{{ detail.title }}</text>
          <view class="detail-page__time">
            <image src="/static/icons/timer.png" mode="aspectFit" />
            <text>{{ formatTime(detail.createTime) }}</text>
          </view>
        </view>

        <view class="detail-page__content">
          <image v-if="detail.cover" class="detail-page__image" :src="detail.cover" mode="aspectFill" />
          <text class="detail-page__text">{{ detail.content }}</text>
        </view>
        <button v-if="detail.relatedId && relatedPath" class="detail-page__link" @tap="openRelated">查看相关内容</button>
      </template>
    </view>
  </view>
</template>

<script setup>
import { computed, ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useAnnouncementStore } from "@/store/announcement";
import { useMessageStore } from "@/store/message";

const messageStore = useMessageStore();
const announcementStore = useAnnouncementStore();
const query = ref({});
const isAnnouncement = computed(() => query.value.source === "announcement");
const activeLoading = computed(() => (isAnnouncement.value ? announcementStore.isLoading : messageStore.isLoading));
const activeError = computed(() => (isAnnouncement.value ? announcementStore.error : messageStore.error));

const detail = computed(() => {
  if (isAnnouncement.value) {
    const item = announcementStore.detail;
    if (!item) return null;
    return {
      ...item,
      typeText: item.type,
      isRead: 1,
    };
  }
  return messageStore.detail;
});

async function loadDetail() {
  try {
    if (!query.value.id) return;
    if (isAnnouncement.value) {
      const cached = announcementStore.list.find((item) => String(item.id) === String(query.value.id));
      if (cached) {
        announcementStore.detail = cached;
      }
      await announcementStore.fetchDetail(query.value.id);
      return;
    }
    await messageStore.fetchDetail(query.value.id);
  } catch (error) {}
}

function formatTime(value) {
  return value ? String(value).replace("T", " ").slice(0, 16) : "";
}

const relatedPath = computed(() => {
  if (!detail.value?.relatedId) return "";
  if (detail.value?.relatedType === "announcement") {
    return `/pages/message/detail?id=${detail.value.relatedId}&source=announcement`;
  }
  const paths = {
    order: "/pages/user/order-detail",
    lost: "/pages/life/lost-detail",
    run: "/pages/life/run-detail",
    second: "/pages/life/second-detail",
    course: "/pages/course/detail",
    feedback: "/pages/feedback/detail",
    class_notice: "/pages/notice/detail",
  };
  const base = paths[detail.value.relatedType];
  return base ? `${base}?id=${detail.value.relatedId}` : "";
});

function openRelated() {
  if (relatedPath.value) uni.navigateTo({ url: relatedPath.value });
}

onLoad((options) => {
  query.value = options || {};
  loadDetail();
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.detail-page {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-40 $spacing-32 $spacing-56;
  }

  &__more {
    width: 42rpx;
    height: 42rpx;
  }

  &__head {
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 12rpx 36rpx rgba(16, 42, 86, 0.08);
  }

  &__chips {
    margin-bottom: $spacing-28;
  }

  &__tag {
    padding: $spacing-6 $spacing-20;
    border-radius: $radius-xl;
    background: $bg-info;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__read {
    display: flex;
    align-items: center;
    height: 44rpx;
    padding: 0 $spacing-20;
    border-radius: 22rpx;
    background: $bg-success;
    color: $tertiary;
    font-size: $font-size-xs-rpx;
  }

  &__read view {
    width: 10rpx;
    height: 10rpx;
    margin-right: $spacing-10;
    border-radius: $radius-full;
    background: $tertiary;
  }

  &__read--unread {
    background: $bg-warning;
    color: $error-color;
  }

  &__read--unread view {
    background: $error-color;
  }

  &__title {
    display: block;
    color: $text-primary;
    font-size: $font-size-2xl-rpx;
    font-weight: $font-weight-medium;
    line-height: 1.4;
  }

  &__time {
    display: flex;
    align-items: center;
    margin-top: $spacing-20;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__time image {
    width: 30rpx;
    height: 30rpx;
    margin-right: $spacing-12;
  }

  &__content {
    margin-top: $spacing-48;
    padding: $spacing-48;
    border-radius: $radius-2xl;
    background: $surface_container_low;
  }

  &__image {
    width: 100%;
    height: 300rpx;
    margin-bottom: $spacing-40;
    border-radius: $radius-xl;
    background: $surface_container;
  }

  &__text {
    color: $text-secondary;
    font-size: $font-size-base-rpx;
    line-height: 1.9;
    white-space: pre-line;
  }

  &__link {
    height: 88rpx;
    margin-top: 32rpx;
    border-radius: 44rpx;
    background: $primary;
    color: $on_primary;
    font-size: $font-size-sm-rpx;
  }
}
</style>
