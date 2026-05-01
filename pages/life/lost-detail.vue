<template>
  <view class="page-container lost-detail">
    <AppHeader title="失物招领详情" show-back>
      <template #right><image class="lost-detail__search" src="/static/icons/search.png" mode="aspectFit" /></template>
    </AppHeader>

    <view class="page-body lost-detail__body">
      <StateBlock
        v-if="businessStore.isLoading || businessStore.error || !detail"
        :loading="businessStore.isLoading"
        :error="businessStore.error"
        :empty="!businessStore.isLoading && !detail"
        empty-text="未找到失物详情"
        @retry="loadDetail"
      />

      <template v-else>
        <view class="lost-detail__cover-wrap">
          <image v-if="cover" class="lost-detail__cover" :src="cover" mode="aspectFill" />
          <view v-else class="lost-detail__cover lost-detail__cover-empty">
            <IconBox class="lost-detail__cover-icon" glyph="▤" />
          </view>
          <text>{{ detail.statusText || (detail.status === 1 ? "寻找中" : "已处理") }}</text>
        </view>

        <view class="lost-detail__main">
          <text class="lost-detail__title">{{ detail.title || detail.name }}</text>
          <view v-if="detail.eventTime || detail.createTime" class="lost-detail__meta">
            <IconBox class="lost-detail__meta-icon" glyph="◷" />
            <view>
              <text>遗失/拾取时间</text>
              <text>{{ detail.eventTime || detail.createTime }}</text>
            </view>
          </view>
          <view v-if="detail.location" class="lost-detail__meta">
            <IconBox class="lost-detail__meta-icon" glyph="⌖" />
            <view>
              <text>遗失/拾取地点</text>
              <text>{{ detail.location }}</text>
            </view>
          </view>
          <view class="lost-detail__meta">
            <IconBox class="lost-detail__meta-icon" glyph="▦" />
            <view>
              <text>物品类型/名称</text>
              <text>{{ detail.name || detail.title }}</text>
            </view>
          </view>
        </view>

        <view class="lost-detail__desc">
          <text>详细描述</text>
          <text>{{ detail.description || detail.remark || "暂无详细描述" }}</text>
          <view v-if="detail.imageList?.length > 1" class="lost-detail__gallery">
            <image v-for="item in detail.imageList.slice(1, 3)" :key="item" :src="item" mode="aspectFill" />
          </view>
        </view>

        <view v-if="detail.publisherName || detail.userId" class="lost-detail__publisher" @tap="goProfile">
          <image v-if="detail.publisherAvatar" class="lost-detail__publisher-avatar" :src="detail.publisherAvatar" mode="aspectFill" />
          <IconBox v-else class="lost-detail__publisher-avatar" glyph="人" />
          <view>
            <text>{{ detail.publisherName || "发布者" }}</text>
            <text>{{ [detail.publisherCollege, detail.publisherMajor].filter(Boolean).join(" · ") || "发布人" }}</text>
          </view>
        </view>

        <view v-if="detail.comments?.length">
          <text class="lost-detail__section">评论互动 ({{ detail.comments.length }})</text>
          <view v-for="item in detail.comments" :key="item.id" class="lost-detail__comment">
            <text>{{ item.userName || "同学" }}</text>
            <text>{{ item.content }}</text>
          </view>
        </view>
      </template>
    </view>

    <button v-if="detail" class="lost-detail__contact" @tap="goChat">联系发布者</button>
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import IconBox from "@/components/IconBox.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useBusinessStore } from "@/store/business";

const businessStore = useBusinessStore();
const id = ref("");
const detail = computed(() => businessStore.detail);
const cover = computed(() => detail.value?.image || detail.value?.imageList?.[0] || "");

async function loadDetail() {
  if (!id.value) return;
  await businessStore.fetchDetail("lost", id.value);
}

function goProfile() {
  if (!detail.value?.userId) return;
  uni.navigateTo({ url: `/pages/user/other?userId=${detail.value.userId}` });
}

function goChat() {
  if (!detail.value?.userId) {
    uni.showToast({ title: "接口数据缺少发布者ID", icon: "none" });
    return;
  }
  uni.navigateTo({ url: `/pages/chat/index?targetUserId=${detail.value.userId}` });
}

onLoad((options) => {
  id.value = options?.id || "";
});

onMounted(loadDetail);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.lost-detail {
  min-height: 100vh;
  padding-bottom: 150rpx;
  background: $surface;

  &__search {
    width: 40rpx;
    height: 40rpx;
  }

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-56;
  }

  &__cover-wrap {
    position: relative;
  }

  &__cover {
    width: 100%;
    height: 500rpx;
    border-radius: $radius-2xl;
    background: $surface_container;
  }

  &__cover-empty {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__cover-icon {
    width: 112rpx;
    height: 112rpx;
  }

  &__cover-wrap > text {
    position: absolute;
    top: $spacing-32;
    left: $spacing-32;
    padding: $spacing-10 $spacing-24;
    border-radius: $radius-xl;
    background: $tertiary_container;
    color: $tertiary;
    font-size: $font-size-xs-rpx;
  }

  &__main,
  &__desc,
  &__publisher {
    margin-top: $spacing-32;
    padding: $spacing-32;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__title {
    display: block;
    color: $text-primary;
    font-size: $font-size-2xl-rpx;
    line-height: 1.35;
  }

  &__meta,
  &__publisher {
    display: flex;
    align-items: center;
  }

  &__meta {
    margin-top: $spacing-24;
    padding: $spacing-24;
    border-radius: $radius-lg;
    background: $surface_container_low;
  }

  &__meta-icon {
    flex-shrink: 0;
    width: 72rpx;
    height: 72rpx;
    margin-right: $spacing-20;
  }

  &__meta view,
  &__publisher view {
    flex: 1;
    min-width: 0;
  }

  &__meta text:first-child,
  &__publisher view text:last-child {
    display: block;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__meta text:last-child,
  &__publisher view text:first-child {
    display: block;
    margin-top: $spacing-8;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
    line-height: 1.5;
  }

  &__desc > text:first-child {
    display: block;
    margin-bottom: $spacing-24;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__desc > text:nth-child(2) {
    display: block;
    color: $text-secondary;
    font-size: $font-size-base-rpx;
    line-height: 1.8;
  }

  &__gallery {
    display: flex;
    margin-top: $spacing-28;
  }

  &__gallery image {
    flex: 1;
    height: 220rpx;
    margin-right: $spacing-16;
    border-radius: $radius-lg;
    background: $surface_container;
  }

  &__gallery image:last-child {
    margin-right: 0;
  }

  &__publisher-avatar {
    flex-shrink: 0;
    width: 80rpx;
    height: 80rpx;
    margin-right: $spacing-24;
    border-radius: $radius-lg;
  }

  &__section {
    display: block;
    margin: $spacing-40 0 $spacing-20;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__comment {
    margin-bottom: $spacing-20;
    padding: $spacing-24;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
  }

  &__comment text:first-child,
  &__comment text:last-child {
    display: block;
  }

  &__comment text:first-child {
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__comment text:last-child {
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.5;
  }

  &__contact {
    position: fixed;
    right: $spacing-32;
    bottom: calc(#{$spacing-32} + env(safe-area-inset-bottom));
    left: $spacing-32;
    height: 96rpx;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-base-rpx;
  }
}
</style>
