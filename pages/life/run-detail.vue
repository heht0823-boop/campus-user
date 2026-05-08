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
          <view class="run-detail__amount">
            <text>预计酬金</text>
            <text>¥{{ money(detail.price || detail.reward) }}</text>
          </view>
          <view class="run-detail__hero-line"></view>
          <view class="run-detail__hero-foot">
            <view class="run-detail__dots">
              <text></text>
              <text></text>
              <text></text>
            </view>
            <text v-if="detail.viewCount">已有 {{ detail.viewCount }} 人浏览此任务</text>
          </view>
        </view>

        <view class="run-detail__card">
          <view v-if="detail.deadline || detail.createTime" class="run-detail__line">
            <view class="run-detail__icon flex-center">
              <image src="/static/icons/errand-time.png" mode="aspectFit" />
            </view>
            <view class="run-detail__line-copy">
              <text>送达时间</text>
              <text>{{ formatDeadline(detail.deadline || detail.createTime) }}</text>
            </view>
          </view>
          <view v-if="locationText" class="run-detail__line">
            <view class="run-detail__icon flex-center">
              <image src="/static/icons/errand-address.png" mode="aspectFit" />
            </view>
            <view class="run-detail__line-copy">
              <text>收货地址</text>
              <text>{{ locationText }}</text>
            </view>
          </view>
          <view class="run-detail__remark">
            <view class="run-detail__remark-title">
              <image src="/static/icons/errand-require.png" mode="aspectFit" />
              <text>需求备注</text>
            </view>
            <text>{{ detail.description || detail.remark || "暂无备注" }}</text>
          </view>
        </view>

        <view v-if="detail.publisherName || detail.userId" class="run-detail__publisher">
          <image v-if="detail.publisherAvatar" class="run-detail__publisher-avatar" :src="detail.publisherAvatar" mode="aspectFill" />
          <IconBox v-else class="run-detail__publisher-avatar" src="/static/icons/fallback_user.png" />
          <view>
            <text>{{ detail.publisherName || "发布者" }}</text>
            <text>信用分 98 · 实名认证</text>
          </view>
          <button @tap="goChat">
            <image src="/static/icons/lost-link.png" mode="aspectFit" />
          </button>
        </view>

        <view class="run-detail__comments">
          <view class="run-detail__section flex-between">
            <text>评论交流 ({{ comments.length }})</text>
            <text>写评论</text>
          </view>
          <view v-for="item in comments" :key="item.id" class="run-detail__comment">
            <view class="run-detail__comment-avatar flex-center" :style="{ background: item.avatarColor || avatarColor(item) }">
              <text>{{ item.avatarText || String(item.userName || '同').slice(0, 1) }}</text>
            </view>
            <view class="run-detail__comment-copy">
              <view class="run-detail__comment-head flex-between">
                <text>{{ item.userName || "同学" }}</text>
                <text>{{ item.timeText || "10分钟前" }}</text>
              </view>
              <text>{{ item.content }}</text>
            </view>
          </view>
        </view>
      </template>
    </view>

    <view v-if="detail" class="run-detail__footer">
      <view>
        <text>酬金</text>
        <text>¥{{ money(detail.price || detail.reward) }}</text>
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
const statusText = computed(() => detail.value?.statusText || (detail.value?.status === 1 ? "待接单" : "已完成"));
const locationText = computed(() =>
  [detail.value?.startLocation, detail.value?.endLocation].filter(Boolean).join(" → ") || detail.value?.location || ""
);
const comments = computed(() => (Array.isArray(detail.value?.comments) ? detail.value.comments : []));

async function loadDetail() {
  if (!id.value) return;
  await businessStore.fetchDetail("run", id.value);
}

function money(value) {
  return Number(value || 0).toFixed(2);
}

function formatDeadline(value) {
  const text = String(value || "").replace("T", " ");
  if (!text) return "";
  const today = text.slice(0, 10) === "2026-05-06";
  return `${today ? "今天 " : ""}${text.slice(11, 16) || text.slice(5, 16)} 前`;
}

function avatarColor(item = {}) {
  const colors = ["#dbe7ff", "#dff2e1", "#ffe8d4", "#eadfff", "#ffe0eb"];
  return colors[Number(item.id || 0) % colors.length];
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
  background: #f5f6ff;

  &__search {
    width: 40rpx;
    height: 40rpx;
  }

  &__body {
    padding: 28rpx 50rpx 56rpx;
  }

  &__hero {
    padding: 48rpx;
    border-radius: 36rpx;
    background: linear-gradient(135deg, #0069b7, #045aa2);
    color: $on_primary;
    box-shadow: 0 18rpx 48rpx rgba(0, 105, 183, 0.16);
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
    font-size: 24rpx;
    opacity: 0.8;
  }

  &__hero-head view text:last-child {
    margin-top: 12rpx;
    font-size: 40rpx;
    opacity: 1;
  }

  &__hero-head > text {
    padding: 10rpx 24rpx;
    border-radius: 24rpx;
    background: rgba(255, 255, 255, 0.14);
    box-shadow: inset 0 0 0 1rpx rgba(255, 255, 255, 0.2);
  }

  &__amount {
    display: flex;
    align-items: flex-end;
    justify-content: center;
    margin-top: 48rpx;
  }

  &__amount text:first-child {
    margin-right: 16rpx;
    padding-bottom: 10rpx;
    font-size: 24rpx;
    opacity: 0.86;
  }

  &__amount text:last-child {
    font-size: 58rpx;
    line-height: 1;
  }

  &__hero-line {
    height: 1rpx;
    margin-top: 44rpx;
    background: rgba(255, 255, 255, 0.18);
  }

  &__hero-foot {
    margin-top: 34rpx;
  }

  &__hero-foot text {
    color: $on_primary;
    font-size: 22rpx;
    opacity: 0.8;
  }

  &__dots {
    display: flex;
  }

  &__dots text {
    width: 34rpx;
    height: 34rpx;
    margin-right: -8rpx;
    border-radius: $radius-full;
    background: rgba(255, 255, 255, 0.88);
  }

  &__dots text:nth-child(2) {
    background: #c9e6ff;
  }

  &__dots text:nth-child(3) {
    background: #7ba7cc;
  }

  &__card,
  &__publisher {
    margin-top: 48rpx;
    padding: 48rpx;
    border-radius: 36rpx;
    background: #ffffff;
    box-shadow: 0 14rpx 42rpx rgba(52, 76, 136, 0.06);
  }

  &__line,
  &__publisher {
    display: flex;
    align-items: center;
  }

  &__line {
    margin-bottom: 34rpx;
  }

  &__icon {
    flex-shrink: 0;
    width: 80rpx;
    height: 80rpx;
    margin-right: 24rpx;
    border-radius: 22rpx;
    background: #ecf1ff;
  }

  &__icon image {
    width: 42rpx;
    height: 42rpx;
  }

  &__line-copy,
  &__publisher view {
    flex: 1;
    min-width: 0;
  }

  &__line text:first-child,
  &__remark text:first-child,
  &__publisher view text:last-child {
    display: block;
    color: #667597;
    font-size: 24rpx;
  }

  &__line text:last-child,
  &__remark text:last-child,
  &__publisher view text:first-child {
    display: block;
    margin-top: 8rpx;
    color: #172852;
    font-size: 28rpx;
    line-height: 1.5;
  }

  &__remark {
    padding: 28rpx;
    border-radius: 20rpx;
    background: #f3f6ff;
  }

  &__remark-title {
    display: flex;
    align-items: center;
    margin-bottom: 20rpx;
  }

  &__remark-title image {
    width: 26rpx;
    height: 26rpx;
    margin-right: 10rpx;
  }

  &__publisher-avatar {
    flex-shrink: 0;
    width: 80rpx;
    height: 80rpx;
    margin-right: 24rpx;
    border-radius: $radius-full;
  }

  &__publisher button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 72rpx;
    height: 72rpx;
    border-radius: $radius-full;
    background: #ffffff;
    box-shadow: 0 8rpx 24rpx rgba(52, 76, 136, 0.08);
  }

  &__publisher button image {
    width: 34rpx;
    height: 34rpx;
  }

  &__section {
    margin: 64rpx 0 28rpx;
    color: #172852;
    font-size: 32rpx;
  }

  &__section text:last-child {
    color: #0069b7;
    font-size: 24rpx;
  }

  &__comment {
    display: flex;
    align-items: center;
    margin-bottom: 24rpx;
    padding: 28rpx 32rpx;
    border-radius: 24rpx;
    background: #ffffff;
    box-shadow: 0 10rpx 32rpx rgba(52, 76, 136, 0.05);
  }

  &__comment-avatar {
    flex-shrink: 0;
    align-self: center;
    width: 54rpx;
    height: 54rpx;
    margin-right: 24rpx;
    border-radius: $radius-full;
    background: #dce7ff;
  }

  &__comment-avatar text {
    color: #0069b7;
    font-size: 22rpx;
    font-weight: $font-weight-medium;
  }

  &__comment-copy {
    flex: 1;
    min-width: 0;
  }

  &__comment-head text:first-child {
    color: #172852;
    font-size: 24rpx;
  }

  &__comment-head text:last-child {
    color: #667597;
    font-size: 20rpx;
  }

  &__comment-copy > text {
    display: block;
    margin-top: 18rpx;
    color: #40527d;
    font-size: 26rpx;
    line-height: 1.5;
  }

  &__footer {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    padding: 34rpx 50rpx calc(34rpx + env(safe-area-inset-bottom));
    border-radius: 36rpx 36rpx 0 0;
    background: #ffffff;
    box-shadow: 0 -14rpx 42rpx rgba(52, 76, 136, 0.08);
  }

  &__footer view text:first-child,
  &__footer view text:last-child {
    display: block;
  }

  &__footer view text:first-child {
    color: #667597;
    font-size: 22rpx;
  }

  &__footer view text:last-child {
    margin-top: $spacing-8;
    color: #172852;
    font-size: 34rpx;
  }

  &__footer button {
    width: 456rpx;
    height: 96rpx;
    border-radius: 24rpx;
    background: linear-gradient(135deg, #0069b7, #55a9ff);
    color: $on_primary;
    font-size: $font-size-base-rpx;
  }
}
</style>
