<template>
  <view class="comments-page">
    <!-- 顶部导航栏 -->
    <view class="comments-page__header">
      <view class="comments-page__back" @click="goBack">
        <image
          src="/static/icons/arrow-left.png"
          class="comments-page__back-icon"
        ></image>
      </view>
      <text class="comments-page__title">我的评论</text>
      <view class="comments-page__header-right"></view>
    </view>

    <!-- 评论列表 -->
    <view class="comments-page__content">
      <view v-if="isLoading" class="comments-page__loading">
        <text>加载中...</text>
      </view>

      <view v-else-if="comments.length === 0" class="comments-page__empty">
        <image
          src="/static/icons/empty.png"
          class="comments-page__empty-icon"
        ></image>
        <text class="comments-page__empty-text">暂无评论</text>
      </view>

      <view v-else class="comments-page__list">
        <view
          v-for="(comment, index) in comments"
          :key="comment.id"
          class="comments-page__item"
        >
          <!-- 评论内容 -->
          <view class="comments-page__item-content">
            <view class="comments-page__item-header">
              <text class="comments-page__item-title">{{
                getResourceTitle(comment)
              }}</text>
              <text class="comments-page__item-time">{{
                formatTime(comment.created_at)
              }}</text>
            </view>
            <text class="comments-page__item-text">{{ comment.content }}</text>
          </view>

          <!-- 操作按钮 -->
          <view class="comments-page__item-actions">
            <view
              class="comments-page__item-action"
              @click="handleDelete(comment.id, index)"
            >
              <text class="comments-page__item-action-text">删除</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useUserStore } from "@/store/user";

const userStore = useUserStore();

// 评论列表
const comments = ref([]);
const isLoading = ref(true);

// 页面加载时获取评论列表
onMounted(async () => {
  await fetchComments();
});

// 获取评论列表
const fetchComments = async () => {
  isLoading.value = true;
  try {
    const res = await userStore.getUserComments({ page: 1, size: 100 });
    comments.value = res.list || [];
  } catch (error) {
    console.error("获取评论列表失败:", error);
    uni.showToast({ title: "获取评论失败", icon: "none" });
  } finally {
    isLoading.value = false;
  }
};

// 格式化时间
const formatTime = (time) => {
  if (!time) return "";
  const date = new Date(time);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")} ${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
};

// 获取资源标题
const getResourceTitle = (comment) => {
  switch (comment.target_type) {
    case 1:
      return `失物招领: ${comment.resource_title || "未命名"}`;
    case 2:
      return `跑腿服务: ${comment.resource_title || "未命名"}`;
    case 3:
      return `二手交易: ${comment.resource_title || "未命名"}`;
    default:
      return comment.resource_title || "未命名";
  }
};

// 删除评论
const handleDelete = (commentId, index) => {
  uni.showModal({
    title: "提示",
    content: "确定删除这条评论吗？",
    success: async (res) => {
      if (res.confirm) {
        uni.showLoading({ title: "删除中..." });
        try {
          await userStore.deleteUserComment(commentId);
          // 从列表中移除
          comments.value.splice(index, 1);
          uni.showToast({ title: "删除成功", icon: "success" });
        } catch (error) {
          console.error("删除评论失败:", error);
          uni.showToast({ title: "删除失败", icon: "none" });
        } finally {
          uni.hideLoading();
        }
      }
    },
  });
};

// 返回上一页
const goBack = () => {
  uni.navigateBack();
};
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.comments-page {
  min-height: 100vh;
  background-color: $bg-page;

  /* 顶部导航栏 */
  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: $spacing-20 $spacing-24;
    background-color: $bg-white;
    border-bottom: $border-width solid $border-light;
    position: sticky;
    top: 0;
    z-index: 10;
  }

  &__back {
    width: 44rpx;
    height: 44rpx;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__back-icon {
    width: 32rpx;
    height: 32rpx;
  }

  &__title {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
  }

  &__header-right {
    width: 44rpx;
  }

  /* 内容区域 */
  &__content {
    padding: $spacing-16;
  }

  /* 加载状态 */
  &__loading {
    padding: $spacing-64 0;
    text-align: center;
    color: $text-secondary;
    font-size: $font-size-base;
  }

  /* 空状态 */
  &__empty {
    padding: $spacing-96 0;
    text-align: center;
  }

  &__empty-icon {
    width: 128rpx;
    height: 128rpx;
    margin-bottom: $spacing-24;
    opacity: 0.5;
  }

  &__empty-text {
    font-size: $font-size-base;
    color: $text-secondary;
  }

  /* 评论列表 */
  &__list {
    display: flex;
    flex-direction: column;
    gap: $spacing-16;
  }

  /* 评论项 */
  &__item {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    padding: $spacing-24;
    box-shadow: $shadow-sm;
  }

  &__item-content {
    margin-bottom: $spacing-16;
  }

  &__item-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-12;
  }

  &__item-title {
    font-size: $font-size-sm;
    color: $text-secondary;
    flex: 1;
  }

  &__item-time {
    font-size: $font-size-xs;
    color: $text-placeholder;
  }

  &__item-text {
    font-size: $font-size-base;
    color: $text-primary;
    line-height: $line-height;
  }

  /* 操作按钮 */
  &__item-actions {
    display: flex;
    justify-content: flex-end;
    border-top: $border-width solid $border-light;
    padding-top: $spacing-16;
  }

  &__item-action {
    padding: $spacing-8 $spacing-16;
  }

  &__item-action-text {
    font-size: $font-size-sm;
    color: $text-error;
  }
}
</style>
