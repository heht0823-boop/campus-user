<template>
  <view class="notice-detail-page">
    <!-- 加载状态 -->
    <view v-if="eduStore.isLoading" class="loading-wrap">
      <text class="loading-text">加载中...</text>
    </view>

    <view v-else-if="eduStore.noticeDetail">
      <view class="notice-detail-page__card">
        <view class="notice-detail-page__title">{{
          eduStore.noticeDetail.title
        }}</view>
        <view class="notice-detail-page__meta"
          >{{ eduStore.noticeDetail.created_at }}｜教务处</view
        >
      </view>
      <view class="notice-detail-page__card notice-detail-page__card--content">
        <view class="notice-detail-page__content">{{
          eduStore.noticeDetail.content
        }}</view>
      </view>
    </view>

    <!-- 错误状态 -->
    <view v-else class="error-wrap">
      <text class="error-text">公告信息加载失败</text>
    </view>
  </view>
</template>

<script setup>
import { ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import { useEduStore } from "@/store/edu";

const eduStore = useEduStore();
const noticeId = ref("");

// 获取路由参数并加载公告详情
onLoad(async (options) => {
  const id = options.id;
  if (id) {
    noticeId.value = id;
    try {
      await eduStore.fetchNoticeDetail(id);
    } catch (error) {
      console.error("获取公告详情失败:", error);
      uni.showToast({ title: "加载失败", icon: "none" });
    }
  }
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.notice-detail-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding: $spacing-24;
  padding-bottom: 96rpx;

  &__card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    padding: $spacing-24;
    margin-bottom: $spacing-20;

    &--content {
      .notice-detail-page__content {
        line-height: $line-height;
        white-space: pre-wrap;
      }
    }
  }

  &__title {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
    margin-bottom: $spacing-20;
  }

  &__meta {
    font-size: $font-size-sm;
    color: $text-secondary;
  }

  &__content {
    font-size: $font-size-base;
    color: $text-primary;
    line-height: $line-height;
  }
}

.loading-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 400rpx;
  color: $text-secondary;
  opacity: 0.8;
}

.loading-text {
  font-size: $font-size-base;
}

.error-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 400rpx;
  color: $text-error;
}

.error-text {
  font-size: $font-size-base;
}
</style>
