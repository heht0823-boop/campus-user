<template>
  <view class="page-container updates-page">
    <view class="page-header">
      <AppHeader title="教务公告" show-back>
        <template #right>
          <image
            class="updates-page__more"
            src="/static/icons/three_bot.png"
            mode="aspectFit"
          />
        </template>
      </AppHeader>
    </view>

    <view class="updates-page__body">
      <view class="updates-page__intro">
        <text class="updates-page__eyebrow">ACADEMIC NOTICE</text>
        <text class="updates-page__title">教务公告</text>
        <text class="updates-page__desc"
          >课程、考试、成绩和教务服务相关通知会在这里持续更新。</text
        >
      </view>

      <StateBlock
        v-if="loading && !list.length"
        :loading="true"
      />

      <StateBlock
        v-else-if="error && !list.length"
        :error="error"
        @retry="loadFirstPage"
      />

      <template v-else-if="list.length">
        <view
          v-for="item in list"
          :key="item.id"
          class="updates-page__card"
        >
          <NoticeCard :notice="item" @select="openAnnouncement(item)" />
        </view>

        <LoadMore
          :loading="loading && list.length > 0"
          :finished="finished"
          :current-length="list.length"
          always-show
        />
      </template>

      <StateBlock
        v-else
        :empty="true"
        empty-text="暂无公告"
      />
    </view>
  </view>
</template>

<script setup>
import { onMounted } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import NoticeCard from "@/components/NoticeCard.vue";
import LoadMore from "@/components/LoadMore.vue";
import StateBlock from "@/components/StateBlock.vue";
import { getAnnouncements } from "@/apis/announcement";
import { useAnnouncementStore } from "@/store/announcement";
import { usePagingList } from "@/composables/usePagingList";

const announcementStore = useAnnouncementStore();

function mapAnnouncement(item = {}) {
  return {
    id: item.id,
    type: item.type || "系统公告",
    publisher: item.publisher || "",
    title: item.title || "",
    content: item.content || "",
    viewCount: item.viewCount || 0,
    createTime: item.createTime || "",
  };
}

const {
  list,
  loading,
  finished,
  error,
  loadFirstPage,
} = usePagingList({
  requestFn: (page, pageSize) => getAnnouncements({ page, pageSize }),
  pageSize: 10,
  getList: (res) => (res.list || []).map(mapAnnouncement),
  getTotal: (res) => res.total || 0,
});

function openAnnouncement(item) {
  announcementStore.detail = item;
  uni.navigateTo({
    url: `/pages/message/detail?id=${item.id}&source=announcement`,
  });
}

onMounted(() => {
  loadFirstPage();
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.updates-page {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-24 $spacing-32 $spacing-64;
  }

  &__more {
    width: 42rpx;
    height: 42rpx;
  }

  &__intro {
    margin-bottom: $spacing-32;
  }

  &__eyebrow,
  &__title,
  &__desc {
    display: block;
  }

  &__eyebrow {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__title {
    color: $text-primary;
    font-size: $font-size-4xl-rpx;
    font-weight: 600;
    margin: 4rpx 0 12rpx;
  }

  &__desc {
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__card {
    margin-bottom: 24rpx;
  }

  &__empty {
    text-align: center;
    padding: 120rpx 0;
  }

  &__empty-icon {
    width: 160rpx;
    height: 160rpx;
    margin: 0 auto 32rpx;
    border-radius: $radius-full;
    background: $surface_container_low;
  }

  &__empty-icon image {
    width: 72rpx;
    height: 72rpx;
  }

  &__empty-title {
    display: block;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    font-weight: 600;
    margin-bottom: 12rpx;
  }

  &__empty-desc {
    display: block;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }
}
</style>
