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

    <scroll-view
      class="updates-page__scroll"
      scroll-y
      refresher-enabled
      :refresher-triggered="isRefreshing"
      @refresherrefresh="refreshList"
      @scrolltolower="loadMore"
    >
      <view class="updates-page__body">
        <view class="updates-page__intro">
          <text class="updates-page__eyebrow">ACADEMIC NOTICE</text>
          <text class="updates-page__title">教务公告</text>
          <text class="updates-page__desc"
            >课程、考试、成绩和教务服务相关通知会在这里持续更新。</text
          >
        </view>

        <StateBlock
          v-if="isLoading && !list.length"
          :loading="isLoading"
          :error="null"
          :empty="false"
          @retry="refreshList"
        />

        <StateBlock
          v-else-if="error && !list.length"
          :loading="false"
          :error="error"
          :empty="false"
          @retry="refreshList"
        />

        <view v-else-if="list.length">
          <view class="updates-page__list">
            <NoticeCard
              v-for="item in list"
              :key="item.id"
              class="updates-page__card"
              :notice="item"
              @select="openAnnouncement"
            />
          </view>

          <LoadMore
            :loading="isLoading || isLoadingMore"
            :has-more="list.length < total"
            :total="total"
            :page-size="pageSize"
            :current-length="list.length"
          />
        </view>

        <view v-else class="updates-page__empty">
          <view class="updates-page__empty-icon flex-center">
            <image src="/static/icons/announcement.png" mode="aspectFit" />
          </view>
          <text class="updates-page__empty-title">暂无公告</text>
          <text class="updates-page__empty-desc"
            >接口返回教务公告后会展示在这里。</text
          >
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import NoticeCard from "@/components/NoticeCard.vue";
import LoadMore from "@/components/LoadMore.vue";
import StateBlock from "@/components/StateBlock.vue";
import { getAnnouncements } from "@/apis/announcement";
import { useAnnouncementStore } from "@/store/announcement";

const announcementStore = useAnnouncementStore();
const pageSize = 10;
const list = ref([]);
const total = ref(0);
const page = ref(1);
const isLoading = ref(false);
const isRefreshing = ref(false);
const isLoadingMore = ref(false);
const error = ref(null);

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

async function loadPage(nextPage, append = false) {
  if (!append) {
    isLoading.value = true;
  }
  error.value = null;
  try {
    const res = await getAnnouncements({ page: nextPage, pageSize });
    const nextList = (res.list || []).map(mapAnnouncement);
    if (append) {
      list.value = list.value.concat(nextList);
    } else {
      list.value = nextList;
    }
    total.value = res.total || 0;
    page.value = res.page || nextPage;
  } catch (err) {
    error.value = err;
    throw err;
  } finally {
    if (!append) {
      isLoading.value = false;
    }
  }
}

async function refreshList() {
  if (isRefreshing.value) return;
  isRefreshing.value = true;
  try {
    await loadPage(1);
  } catch (error) {
  } finally {
    isRefreshing.value = false;
  }
}

async function loadMore() {
  if (isLoading.value || isLoadingMore.value) return;
  const totalPages = Math.max(1, Math.ceil(total.value / pageSize));
  if (page.value >= totalPages) return;
  isLoadingMore.value = true;
  try {
    await loadPage(page.value + 1, true);
  } catch (error) {
  } finally {
    isLoadingMore.value = false;
  }
}

function openAnnouncement(item) {
  announcementStore.detail = item;
  uni.navigateTo({
    url: `/pages/message/detail?id=${item.id}&source=announcement`,
  });
}

onMounted(() => {
  loadPage(1).catch(() => {});
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.updates-page {
  min-height: 100vh;
  background: $surface;

  &__scroll {
    height: calc(100vh - 176rpx);
  }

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
    color: $primary;
    font-size: $font-size-xs-rpx;
    letter-spacing: 4rpx;
  }

  &__title {
    margin-top: $spacing-8;
    color: $text-primary;
    font-family: $font-family-display;
    font-size: $font-size-4xl-rpx;
  }

  &__desc {
    margin-top: $spacing-12;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.6;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: $spacing-28;
  }

  &__card {
    margin-bottom: 0;
  }

  &__footer {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 96rpx;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__empty {
    margin-top: $spacing-40;
    padding: $spacing-56 $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 12rpx 36rpx rgba(42, 78, 148, 0.08);
    text-align: center;
  }

  &__empty-icon {
    width: 112rpx;
    height: 112rpx;
    margin: 0 auto $spacing-28;
    border-radius: $radius-2xl;
    background: $surface_container_low;
  }

  &__empty-icon image {
    width: 60rpx;
    height: 60rpx;
  }

  &__empty-title,
  &__empty-desc {
    display: block;
  }

  &__empty-title {
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    font-weight: $font-weight-medium;
  }

  &__empty-desc {
    margin-top: $spacing-16;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }
}
</style>
