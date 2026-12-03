<template>
  <view class="page-container feedback-page">
    <view class="page-header">
      <AppHeader title="反馈列表" show-back />
    </view>

    <view class="page-body feedback-page__body">
      <view class="feedback-page__seg"><text class="feedback-page__seg-active">我的反馈</text></view>

      <StateBlock
        v-if="feedbackStore.isLoading || feedbackStore.error"
        :loading="feedbackStore.isLoading"
        :error="feedbackStore.error"
        :empty="false"
        @retry="loadList"
      />

      <StateBlock
        v-else-if="!displayList.length"
        :loading="false"
        :error="null"
        empty
        empty-text="暂无我的反馈"
        @retry="loadList"
      />

      <VirtualList
        v-else
        :list="displayList"
        :item-h="140"
        :height="'calc(100vh - 380rpx)'"
        :loading="feedbackStore.isLoading"
        :total="feedbackStore.total"
        :page-size="feedbackStore.size || 20" :render-item="renderCard"
        @loadmore="loadMore" />

      <button class="feedback-page__button" @tap="goPublish">
        <image src="/static/icons/feedback_add.png" mode="aspectFit" />
        <text>提交新反馈</text>
      </button>
    </view>
    <TabShell active="/pages/mine/index" />
  </view>
</template>

<script setup>
import { h, computed, onMounted } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import VirtualList from "@/components/VirtualList.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useFeedbackStore } from "@/store/feedback";

const feedbackStore = useFeedbackStore();
const displayList = computed(() => feedbackStore.list);

async function loadList(page = 1) {
  try {
    await feedbackStore.fetchList({ page, pageSize: feedbackStore.size || 20 });
  } catch (error) {}
}

function loadMore() {
  const nextPage = feedbackStore.page + 1;
  feedbackStore.fetchList({ page: nextPage, pageSize: feedbackStore.size || 20, append: true });
}

function openDetail(item) {
  feedbackStore.detail = item;
  uni.navigateTo({ url: `/pages/feedback/detail?id=${item.id}` });
}

function goPublish() {
  uni.navigateTo({ url: "/pages/feedback/publish" });
}

function formatDate(value) {
  return value ? String(value).slice(0, 10).replace(/-/g, ".") : "";
}

function summary(value) {
  const text = String(value || "");
  return text.length > 20 ? `${text.slice(0, 20)}...` : text;
}

function isReplied(item) {
  return item.status >= 2 && item.handleContent;
}

function statusText(item) {
  return ({ 0: "待处理", 1: "处理中", 2: "已解决", 3: "已关闭" })[Number(item.status)] || "未知状态";
}

function renderCard(item) {
  const children = [
    h('view', { class: 'feedback-page__card-head flex-between' }, [
      h('text', { class: 'feedback-page__status' + (isReplied(item) ? '' : ' feedback-page__status--pending') }, statusText(item)),
      h('text', { class: 'feedback-page__time' }, formatDate(item.createTime))
    ]),
    h('text', { class: 'feedback-page__title' }, item.title),
    h('text', { class: 'feedback-page__content ellipsis-3' }, item.content)
  ]
  if (item.handleContent) {
    children.push(h('view', { class: 'feedback-page__reply flex-start' }, [
      h('image', { src: '/static/icons/feedback_sure.png', mode: 'aspectFit' }),
      h('text', {}, '\u540e\u52e4\u90e8\uff1a' + summary(item.handleContent))
    ]))
  } else {
    children.push(h('view', { class: 'feedback-page__progress' }, [h('view')]))
  }
  return h('view', { class: 'feedback-page__card', onClick: () => openDetail(item) }, children)
}
onMounted(loadList);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.feedback-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: 24rpx 44rpx 56rpx;
  }

  &__seg {
    display: flex;
    margin-bottom: 36rpx;
  }

  &__seg text {
    height: 72rpx;
    margin-right: 28rpx;
    padding: 0 36rpx;
    border-radius: 36rpx;
    background: #e9eefc;
    color: $text-secondary;
    font-size: 26rpx;
    line-height: 72rpx;
  }

  &__seg-active {
    background: $primary !important;
    color: #fff !important;
  }

  &__card {
    margin-bottom: 24rpx;
    padding: 28rpx;
    border-radius: $radius-2xl;
    background: #fff;
    box-shadow: $shadow-sm;
  }

  &__card-head {
    margin-bottom: 12rpx;
  }

  &__status {
    padding: 4rpx 16rpx;
    border-radius: 12rpx;
    background: #f0fdf4;
    color: #16a34a;
    font-size: 22rpx;
  }

  &__status--pending {
    background: #fef3c7;
    color: #d97706;
  }

  &__time {
    color: $text-secondary;
    font-size: 22rpx;
  }

  &__title {
    display: block;
    color: $text-primary;
    font-size: 28rpx;
    font-weight: 600;
  }

  &__content {
    display: block;
    color: $text-secondary;
    font-size: 24rpx;
    margin-top: 8rpx;
  }

  &__reply {
    margin-top: 16rpx;
    padding: 16rpx;
    border-radius: $radius-lg;
    background: $surface_container_low;
    color: $text-secondary;
    font-size: 24rpx;
  }

  &__reply image {
    width: 32rpx;
    height: 32rpx;
    margin-right: 8rpx;
  }

  &__progress {
    margin-top: 16rpx;
  }

  &__progress view {
    width: 40%;
    height: 4rpx;
    border-radius: 2rpx;
    background: $surface_container_high;
  }

  &__button {
    position: fixed;
    right: 54rpx;
    bottom: 180rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 88rpx;
    padding: 0 $spacing-32;
    border-radius: 44rpx;
    background: $gradient-primary;
    color: $on_primary;
    font-size: $font-size-sm-rpx;
    box-shadow: $shadow-lg;
  }

  &__button image {
    width: 32rpx;
    height: 32rpx;
    margin-right: $spacing-12;
  }
}
</style>
