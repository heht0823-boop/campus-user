<template>
  <view class="errand-detail-page">
    <!-- 顶部状态卡片 -->
    <view class="errand-detail-page__card">
      <view class="errand-detail-page__card-header">
        <text class="errand-detail-page__card-title">订单状态</text>
        <text class="errand-detail-page__status-tag">{{
          orderInfo.status
        }}</text>
      </view>
      <!-- 互动按钮 -->
      <view class="errand-detail-page__actions">
        <view class="errand-detail-page__action-item" @click="handleLike">
          <image
            :src="
              isLiked
                ? '/static/icons/like-active.png'
                : '/static/icons/like.png'
            "
            class="errand-detail-page__action-icon"
          />
          <text class="errand-detail-page__action-text">{{ likesCount }}</text>
        </view>
        <view class="errand-detail-page__action-item" @click="handleCollect">
          <image
            :src="
              isCollected
                ? '/static/icons/collect-active.png'
                : '/static/icons/collect.png'
            "
            class="errand-detail-page__action-icon"
          />
          <text class="errand-detail-page__action-text">{{
            isCollected ? "已收藏" : "收藏"
          }}</text>
        </view>
      </view>
      <view class="errand-detail-page__divider"></view>
      <view class="errand-detail-page__price-section">
        <text class="errand-detail-page__price">¥{{ orderInfo.price }}</text>
        <text class="errand-detail-page__price-label">预计酬金</text>
      </view>
    </view>

    <!-- 任务详情卡片 -->
    <view class="errand-detail-page__card">
      <text class="errand-detail-page__card-title">任务详情</text>
      <view class="errand-detail-page__divider"></view>

      <view class="errand-detail-page__detail-section">
        <view class="errand-detail-page__detail-item">
          <text class="errand-detail-page__detail-label">任务标题</text>
          <text class="errand-detail-page__detail-value">{{
            orderInfo.title
          }}</text>
        </view>
        <view class="errand-detail-page__detail-item">
          <text class="errand-detail-page__detail-label">下单时间</text>
          <text class="errand-detail-page__detail-value">{{
            orderInfo.time
          }}</text>
        </view>
        <view class="errand-detail-page__detail-item">
          <text class="errand-detail-page__detail-label">取/送地址</text>
          <text class="errand-detail-page__detail-value">{{
            orderInfo.address
          }}</text>
        </view>
      </view>
    </view>

    <!-- 需求描述卡片 -->
    <view class="errand-detail-page__card">
      <text class="errand-detail-page__card-title">需求备注</text>
      <view class="errand-detail-page__divider"></view>
      <text class="errand-detail-page__remark">{{
        orderInfo.remark || "暂无额外备注"
      }}</text>
    </view>

    <!-- 发布人信息卡片 -->
    <view class="errand-detail-page__card">
      <text class="errand-detail-page__card-title">发布人信息</text>
      <view class="errand-detail-page__divider"></view>
      <view class="errand-detail-page__user-info">
        <image
          :src="
            errandStore.errandDetail?.User?.avatar ||
            errandStore.errandDetail?.user_info?.avatar ||
            '/static/icons/avatar.png'
          "
          class="errand-detail-page__user-avatar"
        ></image>
        <view class="errand-detail-page__user-info-content">
          <text class="errand-detail-page__user-name">{{
            orderInfo.nickName
          }}</text>
          <view class="errand-detail-page__user-verified"
            >校园实名认证用户</view
          >
        </view>
      </view>
    </view>

    <!-- 底部操作按钮区（根据状态显示不同按钮） -->
    <view class="errand-detail-page__action">
      <!-- 待接单 -->
      <view
        v-if="orderInfo.status === '待接单'"
        class="errand-detail-page__btn errand-detail-page__btn--primary"
        @click="acceptOrder"
      >
        立即接单
      </view>
      <!-- 进行中 -->
      <view
        v-if="orderInfo.status === '进行中'"
        class="errand-detail-page__btn errand-detail-page__btn--secondary"
        @click="finishOrder"
      >
        确认完成
      </view>
      <!-- 已完成/已关闭 无操作按钮 -->
      <view
        v-if="orderInfo.status === '已完成' || orderInfo.status === '已关闭'"
        class="errand-detail-page__btn errand-detail-page__btn--disabled"
      >
        订单已结束
      </view>
    </view>
  </view>

  <!-- 评论组件 -->
  <view class="errand-detail-page__card">
    <comment-list
      :resource-id="orderInfo.id"
      :resource-type="'errand'"
      :comments="comments"
      @refresh="fetchComments"
    />
  </view>
</template>

<script setup>
import { ref, computed } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import { useErrandStore } from "@/store/errand";
import commentList from "@/components/commentList.vue";
import { like, collect, getCommentList } from "@/apis/common";

const errandStore = useErrandStore();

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

// 计算属性获取订单详情数据
const orderInfo = computed(() => {
  // 从 errand store 中获取数据
  const data = errandStore.errandDetail;
  if (!data) {
    return {
      id: "",
      title: "加载中...",
      price: 0,
      status: "待接单",
      time: "",
      address: "",
      remark: "",
      nickName: "匿名同学",
    };
  }
  // 状态文本映射
  const statusMap = {
    pending: "待接单",
    accepted: "进行中",
    completed: "已完成",
    cancelled: "已关闭",
  };
  return {
    id: data.id || "",
    title: data.title || "加载中...",
    price: data.price || 0,
    status: statusMap[data.status] || "待接单",
    time: data.time || data.create_time || "",
    address: data.address || "",
    remark: data.remark || "",
    nickName: data.User?.nickname || data.user_info?.nickname || "匿名同学",
  };
});

// 获取跑腿详情
const fetchDetail = async (id) => {
  try {
    await errandStore.fetchErrandDetail(id);
    // 获取评论列表
    await fetchComments();
    // 初始化互动数据
    likesCount.value = orderInfo.value.likes || 0;
    isLiked.value = orderInfo.value.is_liked || false;
    isCollected.value = orderInfo.value.is_collected || false;
  } catch (error) {
    console.error("获取跑腿订单详情失败:", error);
    uni.showToast({
      title: "获取订单详情失败",
      icon: "none",
    });
  }
};

// 获取评论列表
const fetchComments = async () => {
  try {
    const res = await getCommentList({
      resource_id: orderInfo.value.id,
      resource_type: "errand",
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
      resource_id: orderInfo.value.id,
      resource_type: "errand",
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
      resource_id: orderInfo.value.id,
      resource_type: "errand",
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

// 接单操作
const acceptOrder = async () => {
  uni.showModal({
    title: "确认接单",
    content: "确定要承接该跑腿任务吗？",
    success: async (res) => {
      if (res.confirm) {
        try {
          await errandStore.accept(orderInfo.value.id);
          uni.showToast({ title: "接单成功" });
        } catch (error) {
          console.error("接单失败:", error);
          uni.showToast({
            title: "接单失败",
            icon: "none",
          });
        }
      }
    },
  });
};

// 完成订单
const finishOrder = async () => {
  uni.showModal({
    title: "确认完成",
    content: "确定任务已经完成？",
    success: async (res) => {
      if (res.confirm) {
        try {
          await errandStore.finish(orderInfo.value.id);
          uni.showToast({ title: "订单已完成" });
        } catch (error) {
          console.error("确认完成失败:", error);
          uni.showToast({
            title: "确认完成失败",
            icon: "none",
          });
        }
      }
    },
  });
};
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.errand-detail-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding-bottom: 96rpx;

  &__card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    padding: $spacing-24;
    margin-bottom: $spacing-16;

    &:last-child {
      margin-bottom: 0;
    }
  }

  &__card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-20;
  }

  &__card-title {
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    color: $text-primary;
  }

  &__status-tag {
    font-size: $font-size-sm;
    padding: $spacing-8 $spacing-16;
    border-radius: $border-radius-full;
    background-color: rgba($primary, 0.1);
    color: $primary;
  }

  &__actions {
    display: flex;
    gap: $spacing-32;
    margin-bottom: $spacing-20;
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

  &__price-section {
    display: flex;
    align-items: baseline;
  }

  &__price {
    font-size: 40rpx;
    font-weight: $font-weight-bold;
    color: $text-main;
    margin-right: $spacing-20;
  }

  &__price-label {
    font-size: $font-size-sm;
    color: $text-desc;
  }

  &__detail-section {
    margin-top: $spacing-32;
  }

  &__detail-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-20;

    &:last-child {
      margin-bottom: 0;
    }
  }

  &__detail-label {
    font-size: $font-size-sm;
    color: $text-desc;
    flex: 0 0 auto;
  }

  &__detail-value {
    font-size: $font-size-sm;
    color: $text-primary;
    flex: 1;
    text-align: right;
    margin-left: $spacing-20;
  }

  &__remark {
    font-size: $font-size-sm;
    color: $text-primary;
    margin-top: $spacing-20;
    line-height: $line-height;
  }

  &__user-info {
    display: flex;
    align-items: center;
    margin-top: $spacing-32;
  }

  &__user-avatar {
    width: 80rpx;
    height: 80rpx;
    border-radius: 50%;
    flex-shrink: 0;
  }

  &__user-info-content {
    margin-left: $spacing-32;
    flex: 1;
  }

  &__user-name {
    font-size: $font-size-base;
    color: $text-primary;
    margin-bottom: $spacing-12;
  }

  &__user-verified {
    font-size: $font-size-sm;
    color: $text-desc;
  }

  &__action {
    padding: $spacing-32;
  }

  &__btn {
    border-radius: $border-radius-lg;
    padding: $spacing-20;
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    text-align: center;
    transition: $transition-base;

    &:active {
      opacity: 0.9;
    }

    &--primary {
      background-color: $primary;
      color: $text-white;
    }

    &--secondary {
      background-color: $text-placeholder;
      color: $text-white;
    }

    &--disabled {
      background-color: $bg-gray;
      color: $text-placeholder;
    }
  }
}
</style>
