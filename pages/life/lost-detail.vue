<template>
  <view class="page-container lost-detail">
    <AppHeader title="失物招领详情" show-back>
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
            <IconBox class="lost-detail__cover-icon" src="/static/icons/fallback_list.png" />
          </view>
          <text class="lost-detail__status">{{ statusText }}</text>
          <view class="lost-detail__float-actions">
            <button class="lost-detail__float-btn" @tap.stop="toggleLike">
              <image src="/static/icons/lost-like.png" mode="aspectFit" />
            </button>
            <button class="lost-detail__float-btn" @tap.stop="toggleCollect">
              <image src="/static/icons/lost-collect.png" mode="aspectFit" />
            </button>
          </view>
        </view>

        <view class="lost-detail__main">
          <text class="lost-detail__title">{{ detail.title || detail.name }}</text>
          <view v-if="detail.eventTime || detail.createTime" class="lost-detail__meta lost-detail__meta--time">
            <view class="lost-detail__meta-icon flex-center">
              <image src="/static/icons/timer.png" mode="aspectFit" />
            </view>
            <view class="lost-detail__meta-copy">
              <text>遗失/拾取时间</text>
              <text>{{ formatTime(detail.eventTime || detail.createTime) }}</text>
            </view>
          </view>
          <view v-if="detail.location" class="lost-detail__meta">
            <view class="lost-detail__meta-icon lost-detail__meta-icon--address flex-center">
              <image src="/static/icons/lost-address.png" mode="aspectFit" />
            </view>
            <view class="lost-detail__meta-copy">
              <text>遗失/拾取地点</text>
              <text>{{ detail.location }}</text>
            </view>
          </view>
          <view class="lost-detail__meta">
            <view class="lost-detail__meta-icon flex-center">
              <image src="/static/icons/lost-category.png" mode="aspectFit" />
            </view>
            <view class="lost-detail__meta-copy">
              <text>物品类型/名称</text>
              <text>{{ categoryText }}</text>
            </view>
          </view>
        </view>

        <view class="lost-detail__desc">
          <view class="lost-detail__desc-title">
            <view></view>
            <text>详细描述</text>
          </view>
          <text>{{ detail.description || detail.remark || "暂无详细描述" }}</text>
          <view v-if="gallery.length" class="lost-detail__gallery">
            <image v-for="item in gallery" :key="item" :src="item" mode="aspectFill" />
            <view v-if="hasMoreImages" class="lost-detail__gallery-more"></view>
          </view>
        </view>

        <view v-if="detail.publisherName || detail.userId" class="lost-detail__publisher" @tap="goProfile">
          <image v-if="detail.publisherAvatar" class="lost-detail__publisher-avatar" :src="detail.publisherAvatar" mode="aspectFill" />
          <IconBox v-else class="lost-detail__publisher-avatar" src="/static/icons/fallback_user.png" />
          <view>
            <text>{{ detail.publisherName || "发布者" }}</text>
            <text>{{ publisherSubtitle }}</text>
          </view>
          <text class="lost-detail__verified">已实名</text>
        </view>

        <view class="lost-detail__comments">
          <text class="lost-detail__section">评论互动 ({{ displayComments.length }})</text>
          <view v-for="item in displayComments" :key="item.id" class="lost-detail__comment">
            <image
              v-if="item.userAvatar && !commentAvatarErrors[item.id]"
              class="lost-detail__comment-avatar"
              :src="item.userAvatar"
              mode="aspectFill"
              @error="handleCommentAvatarError(item.id)"
            />
            <view v-else class="lost-detail__comment-avatar lost-detail__comment-avatar--text flex-center" :style="{ background: item.avatarColor || avatarColor(item) }">
              <text>{{ item.avatarText || String(item.userName || "同").slice(0, 1) }}</text>
            </view>
            <view class="lost-detail__comment-body">
              <view class="lost-detail__comment-head flex-between">
                <text>{{ item.userName || "同学" }}</text>
                <text>{{ item.timeText || "1小时前" }}</text>
              </view>
              <text>{{ item.content }}</text>
            </view>
          </view>
          <view class="lost-detail__comment-input flex-between">
            <input v-model="commentText" placeholder="说点什么帮帮他..." confirm-type="send" @confirm="submitComment" />
            <text @tap="submitComment">发送</text>
          </view>
        </view>
      </template>
    </view>

    <button v-if="detail" class="lost-detail__contact" @tap="goChat">
      <image src="/static/icons/lost-link.png" mode="aspectFit" />
      <text>联系发布者</text>
    </button>
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import IconBox from "@/components/IconBox.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useBusinessStore } from "@/store/business";
import { commentBusiness, favoriteBusiness, likeBusiness } from "@/apis/business";

const businessStore = useBusinessStore();
const id = ref("");
const commentAvatarErrors = ref({});
const commentText = ref("");
const detail = computed(() => businessStore.detail);
const cover = computed(() => detail.value?.image || detail.value?.imageList?.[0] || "");
const statusText = computed(() => detail.value?.statusText || (detail.value?.status === 1 ? "寻找中" : "已处理"));
const gallery = computed(() => (Array.isArray(detail.value?.imageList) ? detail.value.imageList.slice(1, 3) : []));
const hasMoreImages = computed(() => (Array.isArray(detail.value?.imageList) ? detail.value.imageList.length > 3 : false));
const categoryText = computed(() => {
  const name = detail.value?.name || detail.value?.title || "物品";
  return name.replace(/^丢失|^拾到/, "");
});
const publisherSubtitle = computed(() => {
  return [detail.value?.publisherCollege, detail.value?.publisherMajor].filter(Boolean).join(" · ") || "校园用户";
});
const displayComments = computed(() => {
  if (Array.isArray(detail.value?.comments) && detail.value.comments.length) return detail.value.comments;
  return [];
});

async function loadDetail() {
  if (!id.value) return;
  await businessStore.fetchDetail("lost", id.value);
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

function formatTime(value) {
  const text = String(value || "");
  if (!text) return "";
  const normalized = text.replace("T", " ");
  const [date, time = ""] = normalized.split(" ");
  const [year, month, day] = date.split("-");
  return year && month && day ? `${year}年${Number(month)}月${Number(day)}日 ${time.slice(0, 5)}` : normalized.slice(0, 16);
}

function avatarColor(item) {
  const colors = ["#eaf0ff", "#e8f7ee", "#fff4e5", "#f1ecff", "#feecec"];
  const seed = Number(item?.id || 0);
  return colors[seed % colors.length];
}

function handleCommentAvatarError(commentId) {
  commentAvatarErrors.value = {
    ...commentAvatarErrors.value,
    [commentId]: true,
  };
}

async function toggleLike() {
  if (!detail.value?.id) return;
  try {
    const res = await likeBusiness({ targetId: detail.value.id, targetType: 3 });
    businessStore.detail = {
      ...detail.value,
      isLiked: Boolean(res.isLiked),
      likeCount: Math.max(0, Number(detail.value.likeCount || 0) + (res.isLiked ? 1 : -1)),
    };
    uni.showToast({ title: res.isLiked ? "已点赞" : "已取消点赞", icon: "none" });
  } catch (error) {}
}

async function toggleCollect() {
  if (!detail.value?.id) return;
  try {
    const res = await favoriteBusiness({ targetId: detail.value.id, targetType: 3 });
    businessStore.detail = { ...detail.value, isFavorited: Boolean(res.isFavorited) };
    uni.showToast({ title: res.isFavorited ? "已收藏" : "已取消收藏", icon: "none" });
  } catch (error) {}
}

async function submitComment() {
  const content = commentText.value.trim();
  if (!content || !detail.value?.id) return;
  try {
    await commentBusiness({ targetId: detail.value.id, targetType: 3, content });
    commentText.value = "";
    await loadDetail();
    uni.showToast({ title: "评论成功", icon: "none" });
  } catch (error) {}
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
  padding-bottom: 190rpx;
  background: $surface;

  &__search {
    width: 40rpx;
    height: 40rpx;
  }

  &__body {
    padding: 30rpx 32rpx 56rpx;
  }

  &__cover-wrap {
    position: relative;
  }

  &__cover {
    width: 100%;
    height: 526rpx;
    border-radius: 28rpx;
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

  &__status {
    position: absolute;
    top: 22rpx;
    left: 30rpx;
    padding: 10rpx 28rpx;
    border-radius: 28rpx;
    background: $tertiary_container;
    color: $success-color;
    font-size: 24rpx;
  }

  &__float-actions {
    position: absolute;
    right: 46rpx;
    bottom: -32rpx;
    display: flex;
    gap: 16rpx;
  }

  &__float-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 96rpx;
    height: 96rpx;
    padding: 0;
    border-radius: 24rpx;
    background: #ffffff;
    box-shadow: 0 14rpx 34rpx rgba(52, 76, 136, 0.14);
  }

  &__float-btn image {
    display: block;
    flex-shrink: 0;
    width: 42rpx;
    height: 42rpx;
  }

  &__main,
  &__desc,
  &__publisher {
    margin-top: 48rpx;
    padding: 48rpx;
    border-radius: 36rpx;
    background: #ffffff;
    box-shadow: 0 14rpx 42rpx rgba(52, 76, 136, 0.06);
  }

  &__title {
    display: block;
    margin-bottom: 38rpx;
    color: $text-primary;
    font-size: 38rpx;
    line-height: 1.28;
  }

  &__meta,
  &__publisher {
    display: flex;
    align-items: center;
  }

  &__meta {
    margin-top: 28rpx;
    padding: 30rpx;
    border-radius: 22rpx;
    background: $primary-tint;
  }

  &__meta-icon {
    flex-shrink: 0;
    width: 80rpx;
    height: 80rpx;
    margin-right: 24rpx;
    border-radius: 22rpx;
    background: $primary-tint;
  }

  &__meta-icon--address {
    background: $tertiary_container;
  }

  &__meta-icon image {
    display: block;
    flex-shrink: 0;
    width: 42rpx;
    height: 42rpx;
  }

  &__meta-copy,
  &__publisher view {
    flex: 1;
    min-width: 0;
  }

  &__meta text:first-child,
  &__publisher view text:last-child {
    display: block;
    color: $text-secondary;
    font-size: 22rpx;
  }

  &__meta text:last-child,
  &__publisher view text:first-child {
    display: block;
    margin-top: 8rpx;
    color: $text-primary;
    font-size: 26rpx;
    line-height: 1.5;
  }

  &__desc {
    background: $primary-tint;
  }

  &__desc-title {
    display: flex;
    align-items: center;
    margin-bottom: 30rpx;
  }

  &__desc-title view {
    width: 8rpx;
    height: 38rpx;
    margin-right: 18rpx;
    border-radius: 4rpx;
    background: $primary;
  }

  &__desc-title text {
    color: $text-primary;
    font-size: 32rpx;
    font-weight: $font-weight-medium;
  }

  &__desc > text:nth-child(2) {
    display: block;
    color: $text-secondary;
    font-size: 26rpx;
    line-height: 1.8;
  }

  &__gallery {
    display: flex;
    margin-top: 34rpx;
    overflow: hidden;
  }

  &__gallery image {
    flex-shrink: 0;
    width: 256rpx;
    height: 256rpx;
    margin-right: 24rpx;
    border-radius: 24rpx;
    background: $surface_container;
  }

  &__gallery image:last-child {
    margin-right: 0;
  }

  &__gallery-more {
    flex-shrink: 0;
    width: 42rpx;
    height: 256rpx;
    border-radius: 22rpx;
    background: $primary-tint;
  }

  &__publisher {
    min-height: 124rpx;
    padding: 32rpx 48rpx;
  }

  &__publisher-avatar {
    flex-shrink: 0;
    width: 88rpx;
    height: 88rpx;
    margin-right: 28rpx;
    border-radius: 20rpx;
  }

  &__verified {
    flex-shrink: 0;
    padding: 6rpx 18rpx;
    border-radius: 18rpx;
    background: $tertiary_container;
    color: $success-color;
    font-size: 22rpx;
  }

  &__section {
    display: block;
    margin: 54rpx 0 28rpx;
    color: $text-primary;
    font-size: 32rpx;
  }

  &__comments {
    margin-top: 0;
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
    width: 48rpx;
    height: 48rpx;
    margin-right: 24rpx;
    border-radius: $radius-full;
    background: $primary-tint;
    display: block;
    overflow: hidden;
  }

  &__comment-avatar--text {
    color: $text-secondary;
    font-size: 22rpx;
    font-weight: 600;
  }

  &__comment-body {
    flex: 1;
    min-width: 0;
  }

  &__comment-head text:first-child {
    color: $text-primary;
    font-size: 24rpx;
  }

  &__comment-head text:last-child {
    color: $text-secondary;
    font-size: 20rpx;
  }

  &__comment-body > text {
    display: block;
    margin-top: 18rpx;
    color: $text-secondary;
    font-size: 26rpx;
    line-height: 1.5;
  }

  &__comment-input {
    height: 96rpx;
    margin-top: 32rpx;
    padding: 0 34rpx;
    border-radius: 24rpx;
    background: $primary-tint;
    color: $text-placeholder;
    font-size: 26rpx;
  }

  &__comment-input text:last-child {
    color: $primary;
  }

  &__contact {
    position: fixed;
    right: $spacing-32;
    bottom: calc(#{$spacing-32} + env(safe-area-inset-bottom));
    left: $spacing-32;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 96rpx;
    border-radius: 24rpx;
    background: $gradient-primary;
    color: $on_primary;
    font-size: 30rpx;
    box-shadow: 0 16rpx 40rpx rgba(0, 105, 183, 0.26);
  }

  &__contact image {
    display: block;
    flex-shrink: 0;
    width: 36rpx;
    height: 36rpx;
    margin-right: 14rpx;
    filter: brightness(0) invert(1);
  }
}
</style>
