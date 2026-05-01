<template>
  <view class="page-container run-detail">
    <AppHeader title="跑腿详情" show-back>
      <template #right><image class="run-detail__search" src="/static/icons/search.png" mode="aspectFit" /></template>
    </AppHeader>

    <view class="page-body run-detail__body">
      <StateBlock
        v-if="businessStore.isLoading || businessStore.error || !detail"
        :loading="businessStore.isLoading"
        :error="businessStore.error"
        :empty="!businessStore.isLoading && !detail"
        empty-text="未找到跑腿详情"
        @retry="loadDetail"
      />

      <template v-else>
        <view class="run-detail__hero">
          <view class="run-detail__hero-head">
            <view>
              <text>当前状态</text>
              <text>{{ statusText }}</text>
            </view>
            <text v-if="detail.type || detail.moduleType">校园跑腿</text>
          </view>
          <text class="run-detail__price">¥{{ money(detail.price) }}</text>
          <view class="run-detail__hero-foot">
            <text v-if="detail.viewCount">已有 {{ detail.viewCount }} 人浏览此任务</text>
          </view>
        </view>

        <view class="run-detail__card">
          <view v-if="detail.deadline || detail.createTime" class="run-detail__line">
            <IconBox class="run-detail__icon" glyph="◷" />
            <view>
              <text>送达时间</text>
              <text>{{ detail.deadline || detail.createTime }}</text>
            </view>
          </view>
          <view v-if="locationText" class="run-detail__line">
            <IconBox class="run-detail__icon" glyph="⌖" />
            <view>
              <text>收货地址</text>
              <text>{{ locationText }}</text>
            </view>
          </view>
          <view class="run-detail__remark">
            <text>需求备注</text>
            <text>{{ detail.description || detail.remark || "暂无备注" }}</text>
          </view>
        </view>

        <view v-if="detail.publisherName || detail.userId" class="run-detail__publisher">
          <image v-if="detail.publisherAvatar" class="run-detail__publisher-avatar" :src="detail.publisherAvatar" mode="aspectFill" />
          <IconBox v-else class="run-detail__publisher-avatar" glyph="人" />
          <view>
            <text>{{ detail.publisherName || "发布者" }}</text>
            <text>{{ detail.publisherCollege || "发布人" }}</text>
          </view>
          <button @tap="goChat">□</button>
        </view>

        <view v-if="detail.comments?.length">
          <text class="run-detail__section">评论交流 ({{ detail.comments.length }})</text>
          <view v-for="item in detail.comments" :key="item.id" class="run-detail__comment">
            <text>{{ item.userName || "同学" }}</text>
            <text>{{ item.content }}</text>
          </view>
        </view>
      </template>
    </view>

    <view v-if="detail" class="run-detail__footer">
      <view>
        <text>酬金</text>
        <text>¥{{ money(detail.price) }}</text>
      </view>
      <button :loading="businessStore.isLoading" @tap="acceptTask">立即接单</button>
    </view>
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
const statusText = computed(() => detail.value?.statusText || (detail.value?.status === 1 ? "进行中" : "待接单"));
const locationText = computed(() =>
  [detail.value?.startLocation, detail.value?.endLocation].filter(Boolean).join(" → ") || detail.value?.location || ""
);

async function loadDetail() {
  if (!id.value) return;
  await businessStore.fetchDetail("run", id.value);
}

function money(value) {
  return Number(value || 0).toFixed(2);
}

async function acceptTask() {
  try {
    await businessStore.acceptRunTask(id.value);
    uni.showToast({ title: "接单成功", icon: "none" });
  } catch (error) {}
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

.run-detail {
  min-height: 100vh;
  padding-bottom: 170rpx;
  background: $surface;

  &__search {
    width: 40rpx;
    height: 40rpx;
  }

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-56;
  }

  &__hero {
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
  }

  &__hero-head,
  &__hero-foot,
  &__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__hero-head text {
    display: block;
    font-size: $font-size-sm-rpx;
    opacity: 0.8;
  }

  &__hero-head view text:last-child {
    margin-top: $spacing-10;
    font-size: $font-size-2xl-rpx;
    opacity: 1;
  }

  &__hero-head > text {
    padding: $spacing-8 $spacing-20;
    border-radius: $radius-xl;
    background: $primary_dim;
  }

  &__price {
    display: block;
    margin-top: $spacing-40;
    font-size: $font-size-5xl-rpx;
  }

  &__hero-foot {
    margin-top: $spacing-32;
    padding-top: $spacing-24;
    border-top: $border-width solid $primary_dim;
  }

  &__hero-foot text {
    color: $on_primary;
    font-size: $font-size-xs-rpx;
    opacity: 0.8;
  }

  &__card,
  &__publisher {
    margin-top: $spacing-32;
    padding: $spacing-32;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__line,
  &__publisher {
    display: flex;
    align-items: center;
  }

  &__line {
    margin-bottom: $spacing-28;
  }

  &__icon {
    width: 72rpx;
    height: 72rpx;
    margin-right: $spacing-20;
  }

  &__line view,
  &__publisher view {
    flex: 1;
    min-width: 0;
  }

  &__line text:first-child,
  &__remark text:first-child,
  &__publisher view text:last-child {
    display: block;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__line text:last-child,
  &__remark text:last-child,
  &__publisher view text:first-child {
    display: block;
    margin-top: $spacing-8;
    color: $text-primary;
    font-size: $font-size-base-rpx;
    line-height: 1.5;
  }

  &__remark {
    padding: $spacing-24;
    border-radius: $radius-lg;
    background: $surface_container_low;
  }

  &__publisher-avatar {
    flex-shrink: 0;
    width: 80rpx;
    height: 80rpx;
    margin-right: $spacing-24;
    border-radius: $radius-full;
  }

  &__publisher button {
    width: 72rpx;
    height: 72rpx;
    border-radius: $radius-full;
    background: $surface_container_low;
    color: $primary;
    font-size: $font-size-lg-rpx;
    line-height: 72rpx;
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
    margin-top: $spacing-10;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.5;
  }

  &__footer {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    padding: $spacing-24 $spacing-32 calc(#{$spacing-24} + env(safe-area-inset-bottom));
    background: $surface_container_lowest;
    box-shadow: $shadow-lg;
  }

  &__footer view text:first-child,
  &__footer view text:last-child {
    display: block;
  }

  &__footer view text:first-child {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__footer view text:last-child {
    margin-top: $spacing-8;
    color: $text-primary;
    font-size: $font-size-xl-rpx;
  }

  &__footer button {
    width: 420rpx;
    height: 88rpx;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-base-rpx;
  }
}
</style>
