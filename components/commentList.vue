<template>
  <view class="comment-list">
    <!-- 评论标题 -->
    <view class="comment-list__header">
      <text class="comment-list__title"
        >评论 ({{ comments?.length || 0 }})</text
      >
    </view>

    <!-- 评论列表 -->
    <view class="comment-list__content">
      <view v-if="comments && comments.length > 0">
        <view
          v-for="(comment, index) in comments"
          :key="comment.id || index"
          class="comment-list__item"
        >
          <image
            :src="comment.user_avatar || '/static/icons/avatar.png'"
            class="comment-list__avatar"
          />
          <view class="comment-list__info">
            <view class="comment-list__header-row">
              <text class="comment-list__username">{{
                comment.user_name || "用户"
              }}</text>
              <text class="comment-list__time">{{
                formatTime(comment.created_at)
              }}</text>
            </view>
            <text class="comment-list__content-text">{{
              comment.content
            }}</text>
            <view class="comment-list__actions">
              <text
                class="comment-list__action"
                @click="handleDelete(comment.id)"
                v-if="isOwner(comment.user_id)"
              >
                删除
              </text>
            </view>
          </view>
        </view>
      </view>
      <view v-else class="comment-list__empty">
        <text class="comment-list__empty-text"
          >暂无评论，快来发表第一条评论吧</text
        >
      </view>
    </view>

    <!-- 评论输入框 -->
    <view class="comment-list__input-area">
      <input
        v-model="commentContent"
        class="comment-list__input"
        placeholder="写下你的评论..."
        @confirm="handleSubmit"
      />
      <button
        class="comment-list__submit"
        :disabled="!commentContent.trim()"
        @click="handleSubmit"
      >
        发送
      </button>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from "vue";
import { useUserStore } from "@/store/user";
import { addComment, deleteComment } from "@/apis/common";

const props = defineProps({
  resourceId: {
    type: [String, Number],
    required: true,
  },
  resourceType: {
    type: String,
    required: true,
  },
  comments: {
    type: Array,
    default: () => [],
  },
  onRefresh: {
    type: Function,
    default: () => {},
  },
});

const emit = defineEmits(["refresh"]);

const userStore = useUserStore();
const commentContent = ref("");

// 检查是否是评论作者
const isOwner = (userId) => {
  return userId === userStore.profile?.id;
};

// 格式化时间
const formatTime = (time) => {
  if (!time) return "";
  const date = new Date(time);
  return date.toLocaleString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
};

// 提交评论
const handleSubmit = async () => {
  if (!commentContent.value.trim()) return;

  try {
    await addComment({
      resource_id: props.resourceId,
      resource_type: props.resourceType,
      content: commentContent.value.trim(),
    });
    commentContent.value = "";
    emit("refresh");
    uni.showToast({ title: "评论成功", icon: "success" });
  } catch (error) {
    console.error("评论失败:", error);
    uni.showToast({ title: "评论失败", icon: "none" });
  }
};

// 删除评论
const handleDelete = async (commentId) => {
  uni.showModal({
    title: "提示",
    content: "确定删除这条评论吗？",
    success: async (res) => {
      if (res.confirm) {
        try {
          await deleteComment(commentId);
          emit("refresh");
          uni.showToast({ title: "删除成功", icon: "success" });
        } catch (error) {
          console.error("删除评论失败:", error);
          uni.showToast({ title: "删除失败", icon: "none" });
        }
      }
    },
  });
};
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.comment-list {
  background-color: $bg-white;
  border-radius: $border-radius-lg;
  overflow: hidden;
  box-shadow: $shadow-sm;

  &__header {
    padding: $spacing-24;
    border-bottom: $border-width solid $border-light;
  }

  &__title {
    font-size: $font-size-base;
    font-weight: $font-weight-bold;
    color: $text-primary;
  }

  &__content {
    padding: $spacing-24;
  }

  &__item {
    display: flex;
    margin-bottom: $spacing-24;

    &:last-child {
      margin-bottom: 0;
    }
  }

  &__avatar {
    width: 64rpx;
    height: 64rpx;
    border-radius: $border-radius-xl;
    margin-right: $spacing-16;
    border: 1px solid $border-light;
    background-color: $bg-page;
  }

  &__info {
    flex: 1;
  }

  &__header-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-8;
  }

  &__username {
    font-size: $font-size-sm;
    font-weight: $font-weight-medium;
    color: $text-primary;
  }

  &__time {
    font-size: $font-size-xs;
    color: $text-secondary;
  }

  &__content-text {
    font-size: $font-size-base;
    color: $text-primary;
    line-height: $line-height;
    margin-bottom: $spacing-8;
  }

  &__actions {
    display: flex;
    gap: $spacing-16;
  }

  &__action {
    font-size: $font-size-xs;
    color: $text-secondary;

    &:active {
      color: $primary;
    }
  }

  &__empty {
    padding: $spacing-32 0;
    text-align: center;
  }

  &__empty-text {
    font-size: $font-size-sm;
    color: $text-secondary;
  }

  &__input-area {
    display: flex;
    align-items: center;
    padding: $spacing-16 $spacing-24;
    border-top: $border-width solid $border-light;
    background-color: #EBF5FF;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }

  &__input {
    flex: 1;
    height: 44px;
    padding: 0 16px;
    background-color: $bg-white;
    border: 1px solid #E5E7EB;
    border-radius: 22px;
    font-size: 14px;
    color: $text-primary;
    margin-right: 12px;
    font-family: 'Inter', sans-serif;
    transition: all 0.3s ease;

    &::placeholder {
      color: #9CA3AF;
      font-weight: 400;
    }

    &:focus {
      border-color: #3B82F6;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
      outline: none;
    }
  }

  &__submit {
    width: 72px;
    height: 44px;
    background-color: #3B82F6;
    color: $text-white;
    border: none;
    border-radius: 22px;
    font-size: 14px;
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;

    &:hover {
      background-color: #2563EB;
    }

    &:disabled {
      background-color: #D1D5DB;
      cursor: not-allowed;
    }
  }
}
</style>
