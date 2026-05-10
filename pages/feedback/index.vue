<template>
  <view class="page-container feedback-page">
    <view class="page-header">
      <AppHeader title="反馈列表" show-back />
    </view>

    <view class="page-body feedback-page__body">
      <view class="feedback-page__seg">
        <text
          :class="{ 'feedback-page__seg-active': activeTab === 'all' }"
          @tap="switchTab('all')"
          >全部反馈</text
        >
        <text
          :class="{ 'feedback-page__seg-active': activeTab === 'mine' }"
          @tap="switchTab('mine')"
          >我的反馈</text
        >
      </view>

      <StateBlock
        v-if="feedbackStore.isLoading || feedbackStore.error"
        :loading="feedbackStore.isLoading"
        :error="feedbackStore.error"
        :empty="false"
        @retry="loadList"
      />

      <view v-else-if="displayList.length" class="feedback-page__list">
        <view
          v-for="item in displayList"
          :key="item.id"
          class="feedback-page__card"
          @tap="openDetail(item)"
        >
          <view class="feedback-page__card-head flex-between">
            <text
              class="feedback-page__status"
              :class="{ 'feedback-page__status--pending': !isReplied(item) }"
              >{{ statusText(item) }}</text
            >
            <text class="feedback-page__time">{{
              formatDate(item.createTime)
            }}</text>
          </view>
          <text class="feedback-page__title">{{ item.title }}</text>
          <text class="feedback-page__content ellipsis-3">{{
            item.content
          }}</text>

          <view
            v-if="item.handleContent"
            class="feedback-page__reply flex-start"
          >
            <image src="/static/icons/feedback_sure.png" mode="aspectFit" />
            <text>后勤部：{{ summary(item.handleContent) }}</text>
          </view>
          <view v-else class="feedback-page__progress">
            <view></view>
          </view>
        </view>
      </view>

      <StateBlock
        v-else
        :loading="false"
        :error="null"
        empty
        :empty-text="activeTab === 'mine' ? '暂无我的反馈' : '暂无反馈'"
        @retry="loadList"
      />
      <LoadMore
        v-if="!feedbackStore.isLoading && displayList.length"
        :loading="feedbackStore.isLoading"
        :has-more="feedbackStore.list.length < feedbackStore.total"
        :total="feedbackStore.total"
        :current-length="feedbackStore.list.length"
        @loadmore="loadMore"
      />

      <button class="feedback-page__button" @tap="goPublish">
        <image src="/static/icons/feedback_add.png" mode="aspectFit" />
        <text>提交新反馈</text>
      </button>
    </view>
    <TabShell active="/pages/mine/index" />
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import LoadMore from "@/components/LoadMore.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useFeedbackStore } from "@/store/feedback";
import { useUserStore } from "@/store/user";

const feedbackStore = useFeedbackStore();
const userStore = useUserStore();
const activeTab = ref("all");

const displayList = computed(() => {
  if (activeTab.value === "all") return feedbackStore.list;
  const userId = userStore.detail?.id;
  if (!userId) return [];
  return feedbackStore.list.filter(
    (item) => String(item.userId) === String(userId),
  );
});

async function loadList(page = 1) {
  try {
    await feedbackStore.fetchList({ page, pageSize: feedbackStore.size || 20 });
    if (!userStore.detail) {
      await userStore.fetchProfile();
    }
  } catch (error) {}
}

function loadMore() {
  const nextPage = feedbackStore.page + 1;
  loadList(nextPage);
}

async function switchTab(tab) {
  activeTab.value = tab;
  if (tab === "mine" && !userStore.detail) {
    try {
      await userStore.fetchProfile();
    } catch (error) {}
  }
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
  return item.status === 1 || Boolean(item.handleContent);
}

function statusText(item) {
  return isReplied(item) ? "已回复" : "处理中";
}

onMounted(loadList);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.feedback-page {
  min-height: 100vh;
  padding-bottom: 260rpx;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-48;
  }

  &__seg {
    display: flex;
    height: 104rpx;
    margin-bottom: $spacing-32;
    padding: $spacing-10;
    border-radius: $radius-2xl;
    background: #e9eefc;
  }

  &__seg text {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1;
    border-radius: $radius-xl;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__seg-active {
    background: $surface_container_lowest;
    color: $primary !important;
    box-shadow: $shadow-sm;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: $spacing-32;
  }

  &__card {
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 18rpx 48rpx rgba(42, 78, 148, 0.08);
    overflow: hidden;
  }

  &__status {
    padding: $spacing-8 $spacing-20;
    border-radius: $radius-xl;
    background: #7bf151;
    color: $tertiary;
    font-size: $font-size-xs-rpx;
  }

  &__status--pending {
    background: #d9e2ff;
    color: $text-secondary;
  }

  &__time {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__title {
    display: block;
    margin-top: $spacing-28;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__content {
    display: block;
    margin-top: $spacing-16;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.65;
  }

  &__cover {
    width: 100%;
    height: 224rpx;
    margin-top: $spacing-28;
    border-radius: $radius-lg;
    background: $surface_container;
  }

  &__reply {
    margin-top: $spacing-28;
    padding-top: $spacing-20;
    box-shadow: inset 0 1rpx 0 $border-light;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__reply image {
    width: 32rpx;
    height: 32rpx;
    margin-right: $spacing-12;
  }

  &__progress {
    height: 8rpx;
    margin-top: $spacing-28;
    border-radius: $radius-full;
    background: #e7ecfb;
    overflow: hidden;
  }

  &__progress view {
    width: 62%;
    height: 100%;
    border-radius: $radius-full;
    background: #67a8ff;
  }

  &__button {
    position: fixed;
    left: 64rpx;
    right: 64rpx;
    bottom: 150rpx;
    height: 96rpx;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, #0870b7, #63aefe);
    color: $on_primary;
    font-size: $font-size-base-rpx;
    box-shadow: 0 18rpx 40rpx rgba(0, 103, 182, 0.22);
  }

  &__button image {
    width: 34rpx;
    height: 34rpx;
    margin-right: $spacing-12;
    filter: brightness(0) invert(1);
  }
}
</style>
