<template>
  <view class="lost-detail-page">
    <!-- 加载状态 -->
    <view
      v-if="lostFoundStore.isLoading"
      class="lost-detail-page__loading-container"
    >
      <text>加载中...</text>
    </view>

    <!-- 内容区域 -->
    <view v-else>
      <!-- 物品信息 -->
      <view class="lost-detail-page__card">
        <view class="lost-detail-page__flex-between">
          <text class="lost-detail-page__title">{{ detail.title }}</text>
          <view class="lost-detail-page__header-actions">
            <text class="lost-detail-page__tag">{{ detail.statusText }}</text>
            <view class="lost-detail-page__more-btn" @click="showMoreMenu">
              <image
                src="/static/icons/more.png"
                class="lost-detail-page__more-icon"
              ></image>
            </view>
          </view>
        </view>
        <!-- 互动按钮 -->
        <view class="lost-detail-page__actions">
          <view class="lost-detail-page__action-item" @click="handleLike">
            <image
              :src="
                isLiked
                  ? '/static/icons/like-active.png'
                  : '/static/icons/like.png'
              "
              class="lost-detail-page__action-icon"
            />
            <text class="lost-detail-page__action-text">{{ likesCount }}</text>
          </view>
          <view class="lost-detail-page__action-item" @click="handleCollect">
            <image
              :src="
                isCollected
                  ? '/static/icons/collect-active.png'
                  : '/static/icons/collect.png'
              "
              class="lost-detail-page__action-icon"
            />
            <text class="lost-detail-page__action-text">{{
              isCollected ? "已收藏" : "收藏"
            }}</text>
          </view>
        </view>
        <view class="lost-detail-page__divider"></view>
        <view class="lost-detail-page__info-container">
          <view
            class="lost-detail-page__flex-between lost-detail-page__info-item"
          >
            <text class="lost-detail-page__desc">丢失/捡到时间</text>
            <text class="lost-detail-page__content">{{ detail.time }}</text>
          </view>
          <view
            class="lost-detail-page__flex-between lost-detail-page__info-item"
          >
            <text class="lost-detail-page__desc">地点</text>
            <text class="lost-detail-page__content">{{ detail.place }}</text>
          </view>
          <view
            class="lost-detail-page__flex-between lost-detail-page__info-item"
          >
            <text class="lost-detail-page__desc">类型</text>
            <text class="lost-detail-page__content">{{ detail.typeText }}</text>
          </view>
          <view
            class="lost-detail-page__flex-between lost-detail-page__info-item"
            v-if="detail.reward_price"
          >
            <text class="lost-detail-page__desc">酬金</text>
            <text class="lost-detail-page__main-text"
              >¥{{ detail.reward_price }}</text
            >
          </view>
        </view>
      </view>

      <!-- 物品描述 -->
      <view class="lost-detail-page__card">
        <text class="lost-detail-page__section-title">物品描述</text>
        <view class="lost-detail-page__divider"></view>
        <text
          class="lost-detail-page__content lost-detail-page__desc-content"
          >{{ detail.desc_content }}</text
        >
      </view>

      <!-- 物品图片 -->
      <view class="lost-detail-page__card" v-if="detail.images?.length > 0">
        <text class="lost-detail-page__section-title">物品图片</text>
        <view class="lost-detail-page__divider"></view>
        <view class="lost-detail-page__image-list">
          <image
            v-for="(img, index) in detail.images"
            :key="index"
            :src="img"
            class="lost-detail-page__item-image"
            mode="aspectFill"
            @click="previewImage(index)"
          ></image>
        </view>
      </view>

      <!-- 联系人信息 -->
      <view class="lost-detail-page__card">
        <text class="lost-detail-page__section-title">联系人信息</text>
        <view class="lost-detail-page__divider"></view>
        <view
          class="lost-detail-page__flex lost-detail-page__contact-container"
        >
          <image
            :src="detail.User?.avatar || '/static/icons/avatar.png'"
            class="lost-detail-page__user-avatar"
          ></image>
          <view class="lost-detail-page__contact-info">
            <text class="lost-detail-page__content">{{
              detail.User?.nickname || "匿名用户"
            }}</text>
            <view
              class="lost-detail-page__desc lost-detail-page__contact-item"
              >{{
                detail.contact
                  ? "联系方式：" + detail.contact
                  : "联系方式：请通过平台联系"
              }}</view
            >
            <view
              class="lost-detail-page__desc lost-detail-page__contact-item"
              v-if="detail.contact_type"
            >
              联系类型：{{
                detail.contact_type === "phone"
                  ? "电话"
                  : detail.contact_type === "wechat"
                    ? "微信"
                    : "QQ"
              }}
            </view>
          </view>
        </view>
      </view>

      <!-- 评论组件 -->
      <view class="lost-detail-page__card">
        <comment-list
          :resource-id="detail.id"
          :resource-type="'lost'"
          :comments="comments"
          @refresh="fetchComments"
        />
      </view>

      <!-- 底部操作按钮 -->
      <view class="lost-detail-page__btn-container">
        <view class="lost-detail-page__btn" @click="contactOwner"
          >联系发布者</view
        >
      </view>

      <!-- 更多菜单 -->
      <view class="lost-detail-page__more-menu" v-if="moreMenuVisible">
        <view class="lost-detail-page__more-menu-content">
          <view class="lost-detail-page__more-menu-item" @click="handleReport">
            <text class="lost-detail-page__more-menu-text">举报</text>
          </view>
          <view
            class="lost-detail-page__more-menu-item"
            @click="moreMenuVisible = false"
          >
            <text class="lost-detail-page__more-menu-text">取消</text>
          </view>
        </view>
      </view>

      <!-- 举报弹窗 -->
      <view class="lost-detail-page__report-dialog" v-if="reportDialogVisible">
        <view class="lost-detail-page__report-dialog-content">
          <view class="lost-detail-page__report-dialog-header">
            <text class="lost-detail-page__report-dialog-title"
              >举报该信息</text
            >
            <text
              class="lost-detail-page__report-dialog-close"
              @click="reportDialogVisible = false"
              >×</text
            >
          </view>
          <view class="lost-detail-page__report-dialog-body">
            <text class="lost-detail-page__report-dialog-label">举报原因</text>
            <textarea
              v-model="reportReason"
              class="lost-detail-page__report-dialog-textarea"
              placeholder="请输入举报原因..."
              maxlength="200"
            />
          </view>
          <view class="lost-detail-page__report-dialog-footer">
            <view
              class="lost-detail-page__report-dialog-btn lost-detail-page__report-dialog-btn--cancel"
              @click="reportDialogVisible = false"
            >
              取消
            </view>
            <view
              class="lost-detail-page__report-dialog-btn lost-detail-page__report-dialog-btn--confirm"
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
import { useLostFoundStore } from "@/store/lostFound";
import commentList from "@/components/commentList.vue";
import { like, collect, getCommentList, reportItem } from "@/apis/common";

const lostFoundStore = useLostFoundStore();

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

// 计算属性获取详情数据
const detail = computed(() => {
  // 从 lostFound store 中获取数据
  const data = lostFoundStore.lostFoundDetail;
  if (!data) {
    return {
      id: "",
      title: "加载中...",
      time: "",
      place: "",
      type: 0,
      typeText: "",
      desc_content: "",
      status: 0,
      statusText: "",
      images: [],
      User: {},
      contact: "",
      contact_type: "",
      reward_price: 0,
    };
  }
  return {
    id: data.id || "",
    title: data.title || "加载中...",
    time: data.time || data.create_time || "",
    place: data.place || "",
    type: data.type || 0,
    typeText: data.type === 0 ? "捡到" : "丢失",
    desc_content: data.desc_content || data.desc || "",
    status: data.status || 0,
    statusText: data.status === 0 ? "待认领" : "已认领",
    images: data.images || [],
    User: data.User || data.user_info || {},
    contact: data.contact || "",
    contact_type: data.contact_type || "",
    reward_price: data.reward_price || 0,
  };
});

// 获取失物招领详情
const fetchDetail = async (id) => {
  try {
    await lostFoundStore.fetchLostFoundDetail(id);
    // 获取评论列表
    await fetchComments();
    // 初始化互动数据
    likesCount.value = detail.value.likes || 0;
    isLiked.value = detail.value.is_liked || false;
    isCollected.value = detail.value.is_collected || false;
  } catch (error) {
    console.error("获取失物招领详情失败:", error);
    uni.showToast({
      title: "获取失物招领详情失败",
      icon: "none",
    });
  }
};

// 获取评论列表
const fetchComments = async () => {
  try {
    const res = await getCommentList({
      resource_id: detail.value.id,
      resource_type: "lost",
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
      resource_id: detail.value.id,
      resource_type: "lost",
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
      resource_id: detail.value.id,
      resource_type: "lost",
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

// 预览图片
const previewImage = (index) => {
  uni.previewImage({
    current: detail.value.images[index],
    urls: detail.value.images,
  });
};

// 联系发布者
const contactOwner = () => {
  uni.showModal({
    title: "联系发布者",
    content: `联系人：${detail.value.User?.nickname || "匿名用户"}\n联系方式：${detail.value.contact || "请通过平台联系"}`,
    showCancel: false,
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
      target_id: detail.value.id,
      target_type: 1, // 1表示失物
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

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.lost-detail-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding-bottom: $spacing-40;

  &__loading-container {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 400rpx;
    color: $text-placeholder;
  }

  &__card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    padding: $spacing-24;
    margin: $spacing-16 $spacing-24;
    box-shadow: $shadow-sm;
  }

  &__flex-between {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__flex {
    display: flex;
    align-items: center;
  }

  &__title {
    font-size: $font-size-xl;
    font-weight: $font-weight-bold;
    color: $text-primary;
    flex: 1;
  }

  &__header-actions {
    display: flex;
    align-items: center;
    gap: $spacing-16;
  }

  &__tag {
    font-size: $font-size-xs;
    padding: $spacing-8 $spacing-16;
    border-radius: 32rpx;
    background-color: $primary;
    color: $text-white;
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

  &__divider {
    height: $border-width;
    background-color: $border-light;
    margin: $spacing-20 0;
  }

  &__info-container {
    margin-top: $spacing-20;
  }

  &__info-item {
    margin-bottom: $spacing-20;
  }

  &__section-title {
    font-size: $font-size-lg;
    font-weight: $font-weight-medium;
    color: $text-primary;
  }

  &__desc {
    font-size: $font-size-sm;
    color: $text-secondary;
  }

  &__content {
    font-size: $font-size-sm;
    color: $text-primary;
  }

  &__main-text {
    font-size: $font-size-sm;
    color: $primary;
  }

  &__desc-content {
    line-height: 1.8;
    margin-top: $spacing-20;
  }

  &__image-list {
    display: flex;
    flex-wrap: wrap;
    margin-top: $spacing-20;
  }

  &__item-image {
    width: 200rpx;
    height: 200rpx;
    border-radius: $border-radius-md;
    margin-right: $spacing-20;
    margin-bottom: $spacing-20;

    &:nth-child(3n) {
      margin-right: 0;
    }
  }

  &__contact-container {
    margin-top: $spacing-20;
  }

  &__user-avatar {
    width: 80rpx;
    height: 80rpx;
    border-radius: $border-radius-xl;
    margin-right: $spacing-20;
    border: 1px solid $border-light;
    background-color: $bg-page;
  }

  &__contact-info {
    flex: 1;
  }

  &__contact-item {
    margin-top: $spacing-12;
  }

  &__btn-container {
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
