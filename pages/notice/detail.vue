<template>
  <view class="page-container notice-detail">
    <view class="page-header">
      <AppHeader title="通知详情" show-back>
        <template #right>
          <image class="notice-detail__share" src="/static/icons/notice-share.svg" mode="aspectFit" />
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
            <text class="notice-detail__tag">{{ detail.type || "班级通知" }}</text>
            <text class="notice-detail__time">{{ formatDate(detail.createTime) }}</text>
          </view>
          <text class="notice-detail__title">{{ detail.title }}</text>
          <view class="notice-detail__publisher flex-start">
            <view class="notice-detail__publisher-icon flex-center">
              <image class="notice-detail__publisher-image" src="/static/icons/notice-building.svg" mode="aspectFit" />
            </view>
            <view class="notice-detail__publisher-copy">
              <text class="notice-detail__publisher-name">{{ detail.publisherName || "发布人" }}</text>
              <text class="notice-detail__publisher-location">{{ detail.location || "地点待定" }}</text>
            </view>
          </view>
        </view>

        <view class="notice-detail__overview">
          <view class="notice-detail__section-title flex-start">
            <image class="notice-detail__section-icon" src="/static/icons/fallback_list.png" mode="aspectFit" />
            <text>通知内容</text>
          </view>
          <text class="notice-detail__paragraph">{{ detail.content || "暂无通知内容" }}</text>
        </view>
      </template>
    </view>
  </view>
</template>

<script setup>
import { computed, ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useEducationStore } from "@/store/education";

const educationStore = useEducationStore();
const noticeId = ref("");
const detail = computed(() => educationStore.noticeDetail);

async function loadDetail() {
  if (!noticeId.value) return;
  try {
    const cached = educationStore.setNoticeDetail(noticeId.value);
    if (cached) return;
    await educationStore.fetchNoticeDetail(noticeId.value);
  } catch (error) {}
}

function formatDate(value) {
  const text = String(value || "");
  if (!text) return "";
  const date = text.slice(0, 10).split("-");
  if (date.length !== 3) return text.slice(0, 10);
  return `${date[0]}年${Number(date[1])}月${Number(date[2])}日`;
}

onLoad((options = {}) => {
  noticeId.value = options.id || "";
  loadDetail();
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.notice-detail {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: 34rpx 40rpx 70rpx;
  }

  &__share {
    width: 42rpx;
    height: 42rpx;
  }

  &__head,
  &__overview {
    border-radius: 32rpx;
    background: #ffffff;
    box-shadow: 0 16rpx 44rpx rgba(52, 76, 136, 0.06);
  }

  &__head {
    padding: 44rpx;
  }

  &__meta {
    margin-bottom: 30rpx;
  }

  &__tag {
    height: 38rpx;
    padding: 0 20rpx;
    border-radius: 19rpx;
    background: #e5ffd7;
    color: #2e8d12;
    font-size: 20rpx;
    line-height: 38rpx;
  }

  &__time {
    margin-left: 24rpx;
    color: $text-secondary;
    font-size: 24rpx;
  }

  &__title {
    display: block;
    color: $text-primary;
    font-size: 38rpx;
    line-height: 1.35;
  }

  &__publisher {
    margin-top: 42rpx;
  }

  &__publisher-icon {
    flex-shrink: 0;
    width: 72rpx;
    height: 72rpx;
    margin-right: 20rpx;
    border-radius: $radius-full;
    background: #dcecff;
  }

  &__publisher-image {
    width: 42rpx;
    height: 42rpx;
  }

  &__publisher-copy {
    flex: 1;
    min-width: 0;
  }

  &__publisher-name,
  &__publisher-location {
    display: block;
  }

  &__publisher-name {
    color: $text-primary;
    font-size: 28rpx;
  }

  &__publisher-location {
    margin-top: 6rpx;
    color: $text-secondary;
    font-size: 24rpx;
  }

  &__overview {
    margin-top: 44rpx;
    padding: 42rpx;
    background: #e9eefc;
  }

  &__section-title {
    color: $text-primary;
    font-size: 34rpx;
  }

  &__section-icon {
    width: 34rpx;
    height: 34rpx;
    margin-right: 14rpx;
  }

  &__paragraph {
    display: block;
    margin-top: 34rpx;
    color: #40527d;
    font-size: 28rpx;
    line-height: 1.7;
  }

}
</style>
