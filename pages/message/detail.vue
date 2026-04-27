<template>
  <view class="page-container detail-page">
    <view class="page-header">
      <AppHeader title="消息详情" show-back>
        <template #right>
          <text class="detail-page__more">⋮</text>
        </template>
      </AppHeader>
    </view>

    <view class="page-body detail-page__body">
      <StateBlock
        v-if="messageStore.isLoading || messageStore.error || !detail"
        :loading="messageStore.isLoading"
        :error="messageStore.error"
        :empty="!messageStore.isLoading && !detail"
        empty-text="未找到消息详情"
        @retry="loadDetail"
      />

      <template v-else>
        <view class="detail-page__head">
          <view class="detail-page__chips flex-between">
            <text class="detail-page__tag">{{ detail.typeText }}</text>
            <text class="detail-page__read">{{ detail.isRead ? "已读" : "未读" }}</text>
          </view>
          <text class="detail-page__title">{{ detail.title }}</text>
          <text class="detail-page__time">{{ detail.createTime }}</text>
        </view>

        <view class="detail-page__content">
          <image class="detail-page__image" src="http://default.png" mode="aspectFill" />
          <text class="detail-page__text">{{ detail.content }}</text>
        </view>
      </template>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useAnnouncementStore } from "@/store/announcement";
import { useMessageStore } from "@/store/message";

const messageStore = useMessageStore();
const announcementStore = useAnnouncementStore();
let query = {};

const detail = computed(() => {
  if (query.source === "announcement") {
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
    if (query.source === "announcement") {
      await announcementStore.fetchDetail(query.id);
      return;
    }
    if (!messageStore.setDetailById(query.id)) {
      await messageStore.fetchList({ page: 1, pageSize: 20 });
      messageStore.setDetailById(query.id);
    }
  } catch (error) {}
}

onLoad((options) => {
  query = options || {};
});

onMounted(loadDetail);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.detail-page {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-32;
  }

  &__more {
    color: $text-secondary;
    font-size: $font-size-2xl-rpx;
  }

  &__head,
  &__content {
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__chips {
    margin-bottom: $spacing-24;
  }

  &__tag,
  &__read {
    padding: $spacing-6 $spacing-20;
    border-radius: $radius-xl;
    font-size: $font-size-xs-rpx;
  }

  &__tag {
    background: $bg-info;
    color: $primary;
  }

  &__read {
    background: $bg-success;
    color: $tertiary;
  }

  &__title {
    display: block;
    color: $text-primary;
    font-size: $font-size-2xl-rpx;
    font-weight: $font-weight-medium;
    line-height: 1.4;
  }

  &__time {
    display: block;
    margin-top: $spacing-20;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__content {
    margin-top: $spacing-40;
  }

  &__image {
    width: 100%;
    height: 320rpx;
    margin-bottom: $spacing-32;
    border-radius: $radius-xl;
    background: $surface_container;
  }

  &__text {
    color: $text-secondary;
    font-size: $font-size-base-rpx;
    line-height: 1.8;
  }
}
</style>
