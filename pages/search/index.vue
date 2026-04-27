<template>
  <view class="page-container search-page">
    <view class="page-header search-page__head" :style="headStyle">
      <view class="search-page__bar flex-between">
        <view class="search-page__mode flex-col-center p-8">
          <image
            src="/static/icons/openAI.png"
            class="search-page__AI-icon"
            mode="aspectFit"
          />
          <text>AI搜索</text>
        </view>
        <view class="search-page__box flex-start">
          <view class="flex-center">
            <image
              src="/static/icons/搜索.png"
              class="search-page__icon"
              mode="aspectFit"
            />
          </view>
          <input
            v-model="keyword"
            class="search-page__input"
            placeholder="随便搜点啥吧"
            confirm-type="search"
            @confirm="submit"
          />
        </view>
        <text class="search-page__cancel" @tap="goBack">取消</text>
      </view>
    </view>

    <view class="page-body search-page__body">
      <view v-if="searchStore.aiReply" class="search-page__ai">
        <view class="flex-start">
          <image
            src="/static/icons/AI装饰.png"
            class="search-page__AI-icon"
            mode="aspectFit"
          />
          <text class="search-page__ai-title ml-8">AI 智能分析中</text>
        </view>
        <text class="search-page__ai-text">{{
          searchStore.aiReply.reply
        }}</text>
      </view>

      <StateBlock
        v-if="
          searchStore.isLoading ||
          searchStore.error ||
          (searchStore.keyword && !searchStore.list.length)
        "
        :loading="searchStore.isLoading"
        :error="searchStore.error"
        :empty="
          Boolean(searchStore.keyword) &&
          !searchStore.isLoading &&
          !searchStore.list.length
        "
        empty-text="暂无搜索结果"
        @retry="submit"
      />

      <view v-if="searchStore.list.length" class="search-page__results">
        <view class="search-page__tabs flex-end">
          <text>全部</text>
        </view>
        <view
          v-for="item in searchStore.list"
          :key="`${item.type}-${item.id}`"
          class="search-page__result"
        >
          <view class="search-page__thumb flex-center">
            <text>{{ item.typeText }}</text>
          </view>
          <view class="search-page__content">
            <view class="search-page__meta flex-start">
              <text class="search-page__tag">{{ item.type }}</text>
              <text>{{ item.createTime }}</text>
            </view>
            <text class="search-page__title ellipsis-2">{{ item.title }}</text>
            <text class="search-page__desc ellipsis-2">{{
              item.description
            }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import StateBlock from "@/components/StateBlock.vue";
import { useSearchStore } from "@/store/search";

const searchStore = useSearchStore();
const keyword = ref("");
const statusBarHeight = ref(24);
const capsuleReserve = ref(0);
const headStyle = computed(() => {
  const right = capsuleReserve.value ? capsuleReserve.value + 16 : 0;
  return `padding-top:${statusBarHeight.value}px;${right ? `padding-right:${right}px;` : ""}`;
});

onMounted(() => {
  try {
    const systemInfo = uni.getSystemInfoSync();
    statusBarHeight.value = systemInfo.statusBarHeight || statusBarHeight.value;
    if (uni.getMenuButtonBoundingClientRect) {
      const menu = uni.getMenuButtonBoundingClientRect();
      capsuleReserve.value =
        (menu.width || 0) +
        Math.max((systemInfo.windowWidth || 0) - (menu.right || 0), 0);
    }
  } catch (error) {}
});

async function submit() {
  const value = keyword.value.trim();
  if (!value) return;
  try {
    await Promise.all([
      searchStore.fetchList({ keyword: value, page: 1, pageSize: 20 }),
      searchStore.fetchAiReply(value),
    ]);
  } catch (error) {}
}

function goBack() {
  uni.navigateBack({ delta: 1 });
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.search-page {
  min-height: 100vh;
  background: $surface;

  &__head {
    padding-left: $spacing-32;
    padding-right: $spacing-32;
    padding-bottom: $spacing-16;
  }

  &__bar {
    height: 88rpx;
  }

  &__mode {
    width: 88rpx;
    height: 88rpx;
    border-radius: $radius-xl;
    background: $surface_container;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }
  &__AI-icon {
    width: 70rpx;
    height: 70rpx;
  }
  &__box {
    flex: 1;
    height: 88rpx;
    margin: 0 $spacing-16;
    padding: 0 $spacing-24;
    border-radius: 44rpx;
    background: $surface_container_high;
  }

  &__icon {
    margin-right: $spacing-12;
    color: $text-secondary;
    font-size: $font-size-lg-rpx;
    width: 40rpx;
    height: 40rpx;
  }

  &__input {
    flex: 1;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__cancel {
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__body {
    padding: 0 $spacing-32 $spacing-56;
  }

  &__ai {
    padding: $spacing-32;
    border-radius: $radius-2xl;
    background: rgba(245, 249, 253, 0.86);
    box-shadow: $shadow-ambient;
  }

  &__ai-title {
    display: block;
    color: $text-primary;
    font-size: $font-size-base-rpx;
    margin-bottom: $spacing-16;
  }

  &__ai-text {
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.7;
  }

  &__tabs {
    margin: $spacing-32 0 $spacing-24;
    color: $primary;
    font-size: $font-size-sm-rpx;
  }

  &__result {
    display: flex;
    margin-bottom: $spacing-24;
    padding: $spacing-24;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__thumb {
    width: 160rpx;
    height: 160rpx;
    margin-right: $spacing-24;
    border-radius: $radius-lg;
    background: $surface_container;
    color: $primary;
    font-size: $font-size-xs-rpx;
    flex-shrink: 0;
  }

  &__content {
    flex: 1;
    min-width: 0;
  }

  &__meta {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__tag {
    margin-right: $spacing-16;
    padding: $spacing-4 $spacing-12;
    border-radius: $radius-md;
    background: $bg-info;
    color: $primary;
  }

  &__title {
    display: block;
    margin-top: $spacing-12;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__desc {
    display: block;
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }
}
</style>
