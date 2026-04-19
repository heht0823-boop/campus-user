<template>
  <view class="secondhand-detail-page">
    <!-- 加载状态 -->
    <view
      v-if="secondhandStore.isLoading"
      class="secondhand-detail-page__loading-container"
    >
      <text>加载中...</text>
    </view>

    <view v-else>
      <!-- 商品图片 -->
      <view
        class="secondhand-detail-page__card secondhand-detail-page__card--no-padding"
      >
        <image
          class="secondhand-detail-page__detail-banner"
          :src="info.cover"
          mode="aspectFill"
        ></image>
      </view>

      <!-- 商品信息 -->
      <view class="secondhand-detail-page__card">
        <view class="secondhand-detail-page__header">
          <view class="secondhand-detail-page__header-info">
            <text class="secondhand-detail-page__price-text"
              >¥{{ info.price }}</text
            >
            <text class="secondhand-detail-page__title-text">{{
              info.name
            }}</text>
            <view class="secondhand-detail-page__desc-text"
              >{{ info.time }} · {{ info.statusText }}</view
            >
          </view>
          <view class="secondhand-detail-page__more-btn" @click="showMoreMenu">
            <image
              src="/static/icons/more.png"
              class="secondhand-detail-page__more-icon"
            ></image>
          </view>
        </view>
        <!-- 互动按钮 -->
        <view class="secondhand-detail-page__actions">
          <view class="secondhand-detail-page__action-item" @click="handleLike">
            <image
              :src="
                isLiked
                  ? '/static/icons/like-active.png'
                  : '/static/icons/like.png'
              "
              class="secondhand-detail-page__action-icon"
            />
            <text class="secondhand-detail-page__action-text">{{
              likesCount
            }}</text>
          </view>
          <view
            class="secondhand-detail-page__action-item"
            @click="handleCollect"
          >
            <image
              :src="
                isCollected
                  ? '/static/icons/collect-active.png'
                  : '/static/icons/collect.png'
              "
              class="secondhand-detail-page__action-icon"
            />
            <text class="secondhand-detail-page__action-text">{{
              isCollected ? "已收藏" : "收藏"
            }}</text>
          </view>
        </view>
      </view>

      <!-- 商品描述 -->
      <view class="secondhand-detail-page__card">
        <text class="secondhand-detail-page__section-title">商品描述</text>
        <view class="secondhand-detail-page__divider"></view>
        <text class="secondhand-detail-page__content-text">{{
          info.desc_content
        }}</text>
      </view>

      <!-- 卖家信息 -->
      <view class="secondhand-detail-page__card">
        <text class="secondhand-detail-page__section-title">卖家信息</text>
        <view class="secondhand-detail-page__divider"></view>
        <view class="secondhand-detail-page__user-row">
          <image
            :src="info.User?.avatar || '/static/avatar/default.png'"
            class="secondhand-detail-page__user-avatar"
          ></image>
          <view class="secondhand-detail-page__user-info">
            <text class="secondhand-detail-page__content-text">{{
              info.User?.nickname || "匿名用户"
            }}</text>
            <view class="secondhand-detail-page__user-status"
              >实名认证用户</view
            >
          </view>
        </view>
      </view>

      <!-- 评论组件 -->
      <view class="secondhand-detail-page__card">
        <comment-list
          :resource-id="info.id"
          :resource-type="'secondhand'"
          :comments="comments"
          @refresh="fetchComments"
        />
      </view>

      <!-- 底部按钮 -->
      <view class="secondhand-detail-page__btn-wrap">
        <view
          class="secondhand-detail-page__btn"
          v-if="info.status === 'on_sale'"
          @click="contact"
        >
          立即联系
        </view>
        <view
          class="secondhand-detail-page__btn secondhand-detail-page__btn--disabled"
          v-else
        >
          已售出
        </view>
      </view>

      <!-- 更多菜单 -->
      <view class="secondhand-detail-page__more-menu" v-if="moreMenuVisible">
        <view class="secondhand-detail-page__more-menu-content">
          <view
            class="secondhand-detail-page__more-menu-item"
            @click="handleReport"
          >
            <text class="secondhand-detail-page__more-menu-text">举报</text>
          </view>
          <view
            class="secondhand-detail-page__more-menu-item"
            @click="moreMenuVisible = false"
          >
            <text class="secondhand-detail-page__more-menu-text">取消</text>
          </view>
        </view>
      </view>

      <!-- 举报弹窗 -->
      <view
        class="secondhand-detail-page__report-dialog"
        v-if="reportDialogVisible"
      >
        <view class="secondhand-detail-page__report-dialog-content">
          <view class="secondhand-detail-page__report-dialog-header">
            <text class="secondhand-detail-page__report-dialog-title"
              >举报该信息</text
            >
            <text
              class="secondhand-detail-page__report-dialog-close"
              @click="reportDialogVisible = false"
              >×</text
            >
          </view>
          <view class="secondhand-detail-page__report-dialog-body">
            <text class="secondhand-detail-page__report-dialog-label"
              >举报原因</text
            >
            <textarea
              v-model="reportReason"
              class="secondhand-detail-page__report-dialog-textarea"
              placeholder="请输入举报原因..."
              maxlength="200"
            />
          </view>
          <view class="secondhand-detail-page__report-dialog-footer">
            <view
              class="secondhand-detail-page__report-dialog-btn secondhand-detail-page__report-dialog-btn--cancel"
              @click="reportDialogVisible = false"
            >
              取消
            </view>
            <view
              class="secondhand-detail-page__report-dialog-btn secondhand-detail-page__report-dialog-btn--confirm"
              @click="submitReport"
            >
              提交举报
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import { useSecondhandStore } from "@/store/secondhand";
import commentList from "@/components/commentList.vue";
import { like, collect, getCommentList, reportItem } from "@/apis/common";

const secondhandStore = useSecondhandStore();

// 页面参数
const pageId = ref("");

// 互动数据
const likesCount = ref(0);
const isLiked = ref(false);
const isCollected = ref(false);
const comments = ref([]);

// 更多菜单和举报相关
const moreMenuVisible = ref(false);
const reportDialogVisible = ref(false);
const reportReason = ref("");

// 页面加载时获取参数
onLoad((options) => {
  const { id } = options;
  if (id) {
    pageId.value = id;
    fetchDetail(id);
  }
});

// 计算属性获取商品详情数据
const info = computed(() => {
  // 从 secondhand store 中获取数据
  const data = secondhandStore.secondhandDetail;
  if (!data) {
    return {
      id: "",
      name: "加载中...",
      cover: "/static/goods/default.png",
      price: 0,
      status: "on_sale",
      statusText: "可出售",
      time: "",
      desc_content: "加载中...",
      User: {},
      contact_info: "",
      images: [],
    };
  }
  return {
    id: data.id || "",
    name: data.name || "加载中...",
    cover: data.cover || "/static/goods/default.png",
    price: data.price || 0,
    status: data.status || "on_sale",
    statusText: data.status === "on_sale" ? "可出售" : "已售出",
    time: data.time || data.create_time || "",
    desc_content: data.desc_content || data.desc || "",
    User: data.User || data.user_info || {},
    contact_info: data.contact_info || "",
    images: data.images || [],
  };
});

// 获取二手商品详情
const fetchDetail = async (id) => {
  try {
    await secondhandStore.fetchSecondhandDetail(id);
    // 获取评论列表
    await fetchComments();
    // 初始化互动数据
    likesCount.value = info.value.likes || 0;
    isLiked.value = info.value.is_liked || false;
    isCollected.value = info.value.is_collected || false;
  } catch (error) {
    console.error("获取二手商品详情失败:", error);
    uni.showToast({
      title: "获取商品详情失败",
      icon: "none",
    });
  }
};

// 获取评论列表
const fetchComments = async () => {
  try {
    const res = await getCommentList({
      resource_id: info.value.id,
      resource_type: "secondhand",
    });
    comments.value = res.data || [];
  } catch (error) {
    console.error("获取评论列表失败:", error);
  }
};

// 处理点赞
const handleLike = async () => {
  try {
    await like({
      resource_id: info.value.id,
      resource_type: "secondhand",
    });
    isLiked.value = !isLiked.value;
    likesCount.value += isLiked.value ? 1 : -1;
    uni.showToast({
      title: isLiked.value ? "点赞成功" : "取消点赞",
      icon: "success",
    });
  } catch (error) {
    console.error("点赞失败:", error);
    uni.showToast({ title: "操作失败", icon: "none" });
  }
};

// 处理收藏
const handleCollect = async () => {
  try {
    await collect({
      resource_id: info.value.id,
      resource_type: "secondhand",
    });
    isCollected.value = !isCollected.value;
    uni.showToast({
      title: isCollected.value ? "收藏成功" : "取消收藏",
      icon: "success",
    });
  } catch (error) {
    console.error("收藏失败:", error);
    uni.showToast({ title: "操作失败", icon: "none" });
  }
};

const contact = () => {
  uni.navigateTo({
    url: `/pages/life/goodsConfirm?id=${info.value.id}&name=${encodeURIComponent(info.value.name)}&price=${info.value.price}`,
  });
};

// 显示更多菜单
const showMoreMenu = () => {
  moreMenuVisible.value = true;
};

// 处理举报
const handleReport = () => {
  moreMenuVisible.value = false;
  reportDialogVisible.value = true;
};

// 提交举报
const submitReport = async () => {
  if (!reportReason.value) {
    uni.showToast({ title: "请输入举报原因", icon: "none" });
    return;
  }

  uni.showLoading({ title: "提交举报中..." });
  try {
    await reportItem({
      target_id: info.value.id,
      target_type: 3, // 3表示二手
      reason: reportReason.value,
    });
    uni.showToast({
      title: "举报成功",
      icon: "success",
    });
    reportDialogVisible.value = false;
  } catch (error) {
    console.error("举报失败:", error);
    uni.showToast({
      title: "举报失败",
      icon: "none",
    });
  } finally {
    uni.hideLoading();
  }
};
</script>

<style scoped lang="scss">
@import "@/styles/variables.scss";

.secondhand-detail-page {
  min-height: 100vh;
  background-color: $bg-page;

  &__loading-container {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 400rpx;
    color: $text-secondary;
  }

  &__card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    padding: $spacing-24;
    margin: $spacing-20;

    &--no-padding {
      padding: 0;
      margin: $spacing-20;
    }
  }

  &__detail-banner {
    width: 100%;
    height: 400rpx;
    border-radius: $border-radius-lg;
  }

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }

  &__header-info {
    flex: 1;
    margin-right: $spacing-16;
  }

  &__price-text {
    font-size: 44rpx;
    font-weight: $font-weight-bold;
    color: $primary;
    display: block;
  }

  &__title-text {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
    display: block;
    margin-top: $spacing-20;
  }

  &__desc-text {
    font-size: $font-size-sm;
    color: $text-secondary;
    margin-top: $spacing-20;
  }

  &__more-btn {
    padding: $spacing-8;
    cursor: pointer;
  }

  &__more-icon {
    width: 32rpx;
    height: 32rpx;
  }

  &__actions {
    display: flex;
    gap: $spacing-32;
    margin-top: $spacing-20;
  }

  &__action-item {
    display: flex;
    align-items: center;
    gap: $spacing-8;
    padding: $spacing-8 $spacing-16;
    border-radius: $border-radius-full;
    background-color: transparent;
    cursor: pointer;

    &:active {
      background-color: rgba($primary, 0.1);
    }
  }

  &__action-icon {
    width: 32rpx;
    height: 32rpx;
  }

  &__action-text {
    font-size: $font-size-sm;
    color: $text-secondary;
  }

  &__section-title {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
    display: block;
  }

  &__divider {
    height: $border-width;
    background-color: $border-light;
    margin-top: $spacing-20;
  }

  &__content-text {
    font-size: $font-size-base;
    color: $text-primary;
    display: block;
    margin-top: $spacing-20;
    line-height: 1.6;
  }

  &__user-row {
    display: flex;
    align-items: center;
    margin-top: $spacing-20;
  }

  &__user-avatar {
    width: 80rpx;
    height: 80rpx;
    border-radius: $border-radius-xl;
    margin-right: $spacing-32;
    border: 1px solid $border-light;
    background-color: $bg-page;
  }

  &__user-info {
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  &__user-status {
    font-size: $font-size-sm;
    color: $text-secondary;
    margin-top: $spacing-12;
  }

  &__btn-wrap {
    padding: $spacing-32;
  }

  &__btn {
    background-color: $primary;
    border-radius: $border-radius-lg;
    padding: $spacing-24;
    color: $text-white;
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    text-align: center;
    transition: opacity $transition-base;

    &:active {
      opacity: 0.9;
    }

    &--disabled {
      background-color: $text-placeholder;
    }
  }

  /* 更多菜单 */
  &__more-menu {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: flex-end;
    justify-content: center;
    z-index: 100;
  }

  &__more-menu-content {
    background-color: $bg-white;
    border-top-left-radius: $border-radius-lg;
    border-top-right-radius: $border-radius-lg;
    width: 100%;
    padding: $spacing-32;
  }

  &__more-menu-item {
    padding: $spacing-24 0;
    text-align: center;
    border-bottom: $border-width solid $border-light;

    &:last-child {
      border-bottom: none;
      margin-top: $spacing-16;
    }
  }

  &__more-menu-text {
    font-size: $font-size-base;
    color: $text-primary;
  }

  /* 举报弹窗 */
  &__report-dialog {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
  }

  &__report-dialog-content {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    width: 80%;
    max-width: 500rpx;
    overflow: hidden;
  }

  &__report-dialog-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: $spacing-24;
    border-bottom: $border-width solid $border-light;
  }

  &__report-dialog-title {
    font-size: $font-size-base;
    font-weight: $font-weight-bold;
    color: $text-primary;
  }

  &__report-dialog-close {
    font-size: $font-size-lg;
    color: $text-secondary;
    cursor: pointer;
  }

  &__report-dialog-body {
    padding: $spacing-32;
  }

  &__report-dialog-label {
    font-size: $font-size-base;
    color: $text-primary;
    margin-bottom: $spacing-16;
    display: block;
  }

  &__report-dialog-textarea {
    width: 100%;
    height: 160rpx;
    border: $border-width solid $border-light;
    border-radius: $border-radius-md;
    padding: $spacing-16;
    font-size: $font-size-base;
    color: $text-primary;
    resize: none;
  }

  &__report-dialog-footer {
    display: flex;
    border-top: $border-width solid $border-light;
  }

  &__report-dialog-btn {
    flex: 1;
    padding: $spacing-24;
    text-align: center;
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    cursor: pointer;

    &--cancel {
      color: $text-secondary;
      border-right: $border-width solid $border-light;
    }

    &--confirm {
      color: $primary;
    }
  }
}
</style>
