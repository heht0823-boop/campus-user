<template>
  <view
    class="card"
    :class="{ 'card--active': isPressed }"
    @click="handleClick"
    @touchstart="isPressed = true"
    @touchend="isPressed = false"
    :data-id="item.data.id"
    :data-source-type="item.source_type"
  >
    <view class="card__header">
      <view class="card__header-content">
        <view
          class="card__tag"
          :class="{
            'card__tag--lost': item.source_type === 'lost_found',
            'card__tag--errand': item.source_type === 'errand',
            'card__tag--secondhand': item.source_type === 'secondhand',
            'card__tag--other':
              item.source_type !== 'lost_found' &&
              item.source_type !== 'errand' &&
              item.source_type !== 'secondhand',
          }"
          >{{
            item.source_type === "lost_found"
              ? "失物招领"
              : item.source_type === "errand"
                ? "跑腿代办"
                : item.source_type === "secondhand"
                  ? "二手交易"
                  : "其他"
          }}</view
        >
        <view class="card__time">{{
          item.data.time || item.data.create_time?.substring(0, 10) || "刚刚"
        }}</view>
      </view>
    </view>
    <view class="card__body">
      <view class="card__content">
        <view class="card__title">{{ item.data.title || item.data.name }}</view>
        <view
          class="card__desc"
          v-if="item.data.desc_content || item.data.content"
          >{{ item.data.desc_content || item.data.content }}</view
        >
      </view>
      <view
        class="card__image"
        v-if="item.data.images && item.data.images.length > 0"
      >
        <image
          :src="item.data.images[0]"
          class="card__image-img"
          mode="aspectFill"
        />
      </view>
      <view class="card__image" v-else-if="item.data.cover">
        <image
          :src="item.data.cover"
          class="card__image-img"
          mode="aspectFill"
        />
      </view>
    </view>
    <view class="card__footer">
      <view class="card__stats">
        <view class="card__stat-item">
          <image
            class="card__stat-icon"
            src="/static/icons/eye.png"
            mode="aspectFit"
          />
          <text class="card__stat-text">{{ item.data.view_count || 0 }}</text>
        </view>
        <template v-if="item.source_type !== 'errand'">
          <view class="card__stat-item">
            <image
              class="card__stat-icon"
              src="/static/icons/comment.png"
              mode="aspectFit"
            />
            <text class="card__stat-text">{{
              item.data.comment_count || 0
            }}</text>
          </view>
          <view class="card__stat-item">
            <image
              class="card__stat-icon"
              src="/static/icons/like.png"
              mode="aspectFit"
            />
            <text class="card__stat-text">{{ item.data.like_count || 0 }}</text>
          </view>
        </template>
        <view v-else class="card__price">
          <text class="card__price-text">¥{{ item.data.price || 0 }}</text>
        </view>
      </view>

      <!-- 管理操作按钮 -->
      <view v-if="item.isMine" class="card__actions">
        <view class="card__action-item" @click.stop="handleEdit">
          <text class="card__action-text">编辑</text>
        </view>
        <view
          class="card__action-item card__action-item--danger"
          @click.stop="handleOffShelf"
        >
          <text class="card__action-text card__action-text--danger">下架</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from "vue";

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["click", "edit", "offShelf"]);
const isPressed = ref(false);

const handleClick = (e) => {
  emit("click", e);
};

const handleEdit = () => {
  emit("edit", {
    id: item.data.id,
    sourceType: item.source_type,
  });
};

const handleOffShelf = () => {
  emit("offShelf", {
    id: item.data.id,
    sourceType: item.source_type,
  });
};
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.card {
  background: $bg-white;
  border-radius: $border-radius-lg;
  margin: $spacing-20;
  box-shadow: $shadow-sm;
  transition: $transition-base;
  position: relative;
  overflow: hidden;

  &--active {
    box-shadow: $shadow-md;
    transform: scale(0.98);
    transition: $transition-fast;
  }

  &__header {
    padding: $spacing-20 $spacing-20 $spacing-16;

    &-content {
      display: flex;
      align-items: center;
    }
  }

  &__tag {
    border-radius: $border-radius-sm;
    margin-right: $spacing-20;
    padding: $spacing-4 $spacing-12;
    font-size: $font-size-xs;
    font-weight: $font-weight-medium;

    &--lost {
      background: $bg-info;
      color: $text-info;
    }

    &--errand {
      background: $bg-success;
      color: $text-success;
    }

    &--secondhand {
      background: $bg-warning;
      color: $text-warning;
    }

    &--other {
      background: $bg-error;
      color: $text-error;
    }
  }

  &__time {
    color: $text-secondary;
    font-size: $font-size-sm;
  }

  &__body {
    display: flex;
    padding: 0 $spacing-20 $spacing-20;

    &-content {
      flex: 1;
      margin-right: $spacing-20;
    }
  }

  &__title {
    font-size: $font-size-base;
    color: $text-primary;
    margin-bottom: $spacing-8;
  }

  &__desc {
    color: $text-secondary;
    font-size: $font-size-sm;
  }

  &__image {
    width: $spacing-160;
    height: $spacing-160;
    border-radius: $border-radius-md;
    overflow: hidden;

    &-img {
      width: 100%;
      height: 100%;
    }
  }

  &__footer {
    padding: $spacing-16 $spacing-20;
    border-top: $border-width solid $border-color;
  }

  &__stats {
    display: flex;
    align-items: center;
  }

  &__stat-item {
    display: flex;
    align-items: center;
    margin-right: $spacing-32;

    &:last-child {
      margin-right: 0;
    }
  }

  &__stat-icon {
    width: 32rpx;
    height: 32rpx;
    margin-right: $spacing-12;
  }

  &__stat-text {
    color: $text-secondary;
    font-size: $font-size-sm;
  }

  &__price {
    margin-left: auto;

    &-text {
      color: $text-primary;
      font-weight: $font-weight-bold;
      font-size: $font-size-lg;
    }
  }

  &__actions {
    display: flex;
    gap: $spacing-16;
    margin-top: $spacing-16;
  }

  &__action-item {
    padding: $spacing-8 $spacing-16;
    border-radius: $border-radius-sm;
    font-size: $font-size-sm;
    transition: $transition-base;

    &:active {
      opacity: 0.8;
    }

    &--danger {
      background-color: $bg-error;
    }
  }

  &__action-text {
    color: $primary;

    &--danger {
      color: $text-white;
    }
  }
}
</style>
