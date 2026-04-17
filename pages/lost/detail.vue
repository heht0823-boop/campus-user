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
          <text class="lost-detail-page__tag">{{ detail.statusText }}</text>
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
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import { useLostFoundStore } from "@/store/lostFound";
import commentList from "@/components/commentList.vue";
import { like, collect, getCommentList } from "@/apis/common";

const lostFoundStore = useLostFoundStore();

// 页面参数
const pageId = ref("");

// 互动数据
const likesCount = ref(0);
const isLiked = ref(false);
const isCollected = ref(false);
const comments = ref([]);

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
  }

  &__tag {
    font-size: $font-size-xs;
    padding: $spacing-8 $spacing-16;
    border-radius: 32rpx;
    background-color: $primary;
    color: $text-white;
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
    background-color: $bg-page;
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
    border-radius: 50%;
    margin-right: $spacing-20;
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
}
</style>
