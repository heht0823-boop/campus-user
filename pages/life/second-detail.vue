<template>
  <view class="page-container detail-page">
    <AppHeader title="二手商品详情" show-back>
      <template #right><image class="detail-page__search" src="/static/icons/search.png" mode="aspectFit" /></template>
    </AppHeader>

    <view class="page-body detail-page__body">
      <StateBlock
        v-if="businessStore.isLoading || businessStore.error || !detail"
        :loading="businessStore.isLoading"
        :error="businessStore.error"
        :empty="!businessStore.isLoading && !detail"
        empty-text="未找到商品详情"
        @retry="loadDetail"
      />

      <template v-else>
        <image v-if="cover" class="detail-page__cover" :src="cover" mode="aspectFill" />
        <view v-else class="detail-page__cover detail-page__cover-empty">
          <IconBox class="detail-page__cover-icon" src="/static/icons/fallback_product.png" />
        </view>

        <view class="detail-page__main">
          <view class="detail-page__price-row">
            <text class="detail-page__price">¥{{ money(detail.price) }}</text>
            <button @tap="toggleFavorite">{{ detail.isFavorited ? "♥" : "♡" }}</button>
          </view>
          <text class="detail-page__title">{{ detail.title || detail.name }}</text>
          <view class="detail-page__tags">
            <text>二手闲置</text>
            <text v-if="detail.statusText">{{ detail.statusText }}</text>
          </view>
        </view>

        <view class="detail-page__info">
          <view v-if="detail.createTime" class="detail-page__info-item">
          <IconBox class="detail-page__info-icon" src="/static/icons/fallback_time.png" />
            <view>
              <text>发布于</text>
              <text>{{ formatDateTime(detail.createTime) }}</text>
            </view>
          </view>
          <view v-if="detail.location" class="detail-page__info-item">
          <IconBox class="detail-page__info-icon" src="/static/icons/fallback_location.png" />
            <view>
              <text>交易地点</text>
              <text>{{ detail.location }}</text>
            </view>
          </view>
        </view>

        <view v-if="detail.publisherName || detail.userId" class="detail-page__seller" @tap="goProfile">
          <image v-if="detail.publisherAvatar" class="detail-page__seller-avatar" :src="detail.publisherAvatar" mode="aspectFill" />
        <IconBox v-else class="detail-page__seller-avatar" src="/static/icons/fallback_user.png" />
          <view>
            <text>{{ detail.publisherName || "发布者" }}</text>
            <text>{{ sellerSubtitle }}</text>
          </view>
          <button>查看主页</button>
        </view>

        <text class="detail-page__section">商品详情</text>
        <text class="detail-page__desc">{{ detail.description || detail.remark || "暂无详情描述" }}</text>

        <view v-if="gallery.length" class="detail-page__gallery">
          <image v-for="item in gallery" :key="item" :src="item" mode="aspectFill" />
        </view>

        <view v-if="comments.length" class="detail-page__comments">
          <view class="detail-page__comment-head">
            <text>大家都在问 ({{ comments.length }})</text>
          </view>
          <view v-for="item in comments" :key="item.id" class="detail-page__comment">
            <image v-if="item.userAvatar" class="detail-page__comment-avatar" :src="item.userAvatar" mode="aspectFill" />
            <IconBox v-else class="detail-page__comment-avatar" src="/static/icons/fallback_user.png" />
            <view>
              <text>{{ item.userName || "同学" }}</text>
              <text>{{ item.content }}</text>
            </view>
          </view>
        </view>
        <view class="detail-page__comment-input flex-between">
          <input v-model="commentText" placeholder="询问商品详情..." confirm-type="send" @confirm="submitComment" />
          <text @tap="submitComment">发送</text>
        </view>
      </template>
    </view>

    <view v-if="detail && !detail.isMine && Number(detail.status) === 0" class="detail-page__footer">
      <button class="detail-page__footer-secondary" @tap="goBuy">确认购买</button>
      <button @tap="goChat">立即联系</button>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import IconBox from "@/components/IconBox.vue";
import StateBlock from "@/components/StateBlock.vue";
import { commentBusiness, favoriteBusiness } from "@/apis/business";
import { useBusinessStore } from "@/store/business";

const businessStore = useBusinessStore();
const id = ref("");
const commentText = ref("");
const detail = computed(() => businessStore.detail);
const cover = computed(() => detail.value?.image || detail.value?.imageList?.[0] || "");
const gallery = computed(() => (Array.isArray(detail.value?.imageList) ? detail.value.imageList.slice(1, 3) : []));
const comments = computed(() => (Array.isArray(detail.value?.comments) ? detail.value.comments : []));
const sellerSubtitle = computed(() => [detail.value?.publisherCollege, detail.value?.publisherMajor].filter(Boolean).join(" · ") || "查看主页");

async function loadDetail() {
  if (!id.value) return;
  await businessStore.fetchDetail("second", id.value);
}

function money(value) {
  return Number(value || 0).toFixed(2);
}

function formatDateTime(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  const pad = (part) => String(part).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

async function toggleFavorite() {
  if (!detail.value?.id) return;
  try {
    const res = await favoriteBusiness({ targetId: detail.value.id, targetType: 2 });
    businessStore.detail = { ...detail.value, isFavorited: Boolean(res.isFavorited) };
  } catch (error) {}
}

async function submitComment() {
  const content = commentText.value.trim();
  if (!content || !detail.value?.id) return;
  try {
    await commentBusiness({ targetId: detail.value.id, targetType: 2, content });
    commentText.value = "";
    await loadDetail();
    uni.showToast({ title: "评论成功", icon: "none" });
  } catch (error) {}
}

function goBuy() {
  uni.navigateTo({ url: `/pages/life/buy-confirm?id=${detail.value.id}` });
}

function goProfile() {
  if (!detail.value?.userId) return;
  uni.navigateTo({ url: `/pages/user/other?id=${detail.value.userId}` });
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

.detail-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__search {
    width: 40rpx;
    height: 40rpx;
  }

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-56;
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

  &__main,
  &__info,
  &__seller {
    margin-top: $spacing-32;
    padding: $spacing-32;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__price-row,
  &__seller,
  &__comment {
    display: flex;
    align-items: center;
  }

  &__price-row {
    justify-content: space-between;
  }

  &__price {
    color: $primary;
    font-size: $font-size-4xl-rpx;
  }

  &__price-row button {
    width: 72rpx;
    height: 72rpx;
    border-radius: $radius-full;
    background: $surface_container_low;
    color: $primary;
    font-size: $font-size-xl-rpx;
    line-height: 72rpx;
  }

  &__title {
    display: block;
    margin-top: $spacing-20;
    color: $text-primary;
    font-size: $font-size-2xl-rpx;
    line-height: 1.35;
  }

  &__tags text {
    display: inline-block;
    margin: $spacing-24 $spacing-12 0 0;
    padding: $spacing-8 $spacing-18;
    border-radius: $radius-xl;
    background: $bg-info;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__info-item {
    display: flex;
    align-items: center;
    margin-bottom: $spacing-24;
  }

  &__info-item:last-child {
    margin-bottom: 0;
  }

  &__info-icon {
    width: 72rpx;
    height: 72rpx;
    margin-right: $spacing-20;
  }

  &__info text:first-child,
  &__seller view text:last-child,
  &__comment view text:first-child {
    display: block;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__info text:last-child,
  &__seller view text:first-child {
    display: block;
    margin-top: $spacing-8;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__seller-avatar {
    flex-shrink: 0;
    width: 88rpx;
    height: 88rpx;
    margin-right: $spacing-24;
    border-radius: $radius-lg;
  }

  &__seller view {
    flex: 1;
    min-width: 0;
  }

  &__seller button {
    width: 144rpx;
    height: 64rpx;
    border-radius: $radius-xl;
    background: $surface_container_low;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__section {
    display: block;
    margin: $spacing-40 0 $spacing-20;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__desc {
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

  &__comment-head {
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

  &__comment-avatar {
    flex-shrink: 0;
    width: 64rpx;
    height: 64rpx;
    margin-right: $spacing-20;
    border-radius: $radius-full;
  }

  &__comment view text:last-child {
    display: block;
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.5;
  }

  &__footer {
    position: fixed;
    right: $spacing-32;
    bottom: calc(#{$spacing-32} + env(safe-area-inset-bottom));
    left: $spacing-32;
    display: flex;
    padding: $spacing-20;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-lg;
  }

  &__comment-input {
    margin-top: $spacing-28;
    padding: $spacing-20 $spacing-24;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
  }

  &__comment-input input { flex: 1; color: $text-primary; font-size: $font-size-sm-rpx; }
  &__comment-input text { margin-left: $spacing-20; color: $primary; font-size: $font-size-sm-rpx; }

  &__footer button {
    flex: 1;
    height: 88rpx;
    margin-left: $spacing-16;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-sm-rpx;
  }

  &__footer-secondary {
    margin-left: 0 !important;
    background: $surface_container_low !important;
    color: $primary !important;
  }
}
</style>
