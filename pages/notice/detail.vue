<template>
  <view class="page-container notice-detail">
    <view class="page-header">
      <AppHeader title="通知详情" show-back>
        <template #right>
          <text class="notice-detail__share">⌯</text>
        </template>
      </AppHeader>
    </view>

    <view class="page-body notice-detail__body">
      <StateBlock
        v-if="educationStore.isLoading || educationStore.error || !detail"
        :loading="educationStore.isLoading"
        :error="educationStore.error"
        :empty="!educationStore.isLoading && !detail"
        empty-text="未找到通知详情"
        @retry="loadDetail"
      />

      <template v-else>
        <view class="notice-detail__head">
          <view class="notice-detail__meta flex-start">
            <text>{{ detail.type }}</text>
            <text>{{ formatDate(detail.createTime) }}</text>
          </view>
          <text class="notice-detail__title">{{ detail.title }}</text>
          <view class="notice-detail__publisher flex-start">
            <image src="http://default.png" mode="aspectFit" />
            <view>
              <text>{{ detail.publisherName }}</text>
              <text>{{ detail.location }}</text>
            </view>
          </view>
        </view>

        <image class="notice-detail__image" src="http://default.png" mode="aspectFill" />

        <view class="notice-detail__content">
          <text class="notice-detail__section">通知内容</text>
          <text class="notice-detail__text">{{ detail.content }}</text>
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
import { useEducationStore } from "@/store/education";

const educationStore = useEducationStore();
let noticeId = "";
const detail = computed(() => educationStore.noticeDetail);

async function loadDetail() {
  try {
    if (!educationStore.setNoticeDetail(noticeId)) {
      await educationStore.fetchClassHome({ page: 1, pageSize: 50 });
      educationStore.setNoticeDetail(noticeId);
    }
  } catch (error) {}
}

function formatDate(value) {
  return value ? String(value).slice(0, 10) : "";
}

onLoad((options) => {
  noticeId = options?.id || "";
});

onMounted(loadDetail);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.notice-detail {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-32;
  }

  &__share {
    color: $primary;
    font-size: $font-size-xl-rpx;
  }

  &__head,
  &__content {
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__meta text {
    margin-right: $spacing-20;
    padding: $spacing-8 $spacing-20;
    border-radius: $radius-xl;
    background: $bg-success;
    color: $tertiary;
    font-size: $font-size-xs-rpx;
  }

  &__title {
    display: block;
    margin-top: $spacing-32;
    color: $text-primary;
    font-size: $font-size-2xl-rpx;
    line-height: 1.35;
  }

  &__publisher {
    margin-top: $spacing-32;
  }

  &__publisher image {
    width: 72rpx;
    height: 72rpx;
    margin-right: $spacing-20;
    border-radius: $radius-full;
    background: $surface_container_low;
  }

  &__publisher text:first-child {
    display: block;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__publisher text:last-child {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__image {
    width: 100%;
    height: 320rpx;
    margin-top: $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container;
  }

  &__content {
    margin-top: $spacing-40;
    background: $surface_container_low;
  }

  &__section {
    display: block;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    margin-bottom: $spacing-28;
  }

  &__text {
    color: $text-secondary;
    font-size: $font-size-base-rpx;
    line-height: 1.8;
  }
}
</style>
