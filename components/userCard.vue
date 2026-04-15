<template>
  <view class="user-card">
    <view class="user-card__content">
      <image
        class="user-card__avatar"
        :src="userInfo?.avatar || '/static/icons/avatar.png'"
        mode="aspectFill"
      ></image>
      <view class="user-card__info">
        <text class="user-card__name">{{
          userInfo?.nickname || "用户"
        }}</text>
        <text class="user-card__details">{{
          `学号：${userInfo?.stuId || "暂未信息"} | 学院：${userInfo?.college || "暂未信息"}`
        }}</text>
        <text
          class="user-card__auth"
          :class="{ 'user-card__auth--verified': userInfo?.is_verified }"
          @click="handleAuthClick"
        >
          {{ userInfo?.is_verified ? "已实名" : "未实名" }}
        </text>
      </view>
    </view>
  </view>
</template>

<script setup>
const props = defineProps({
  userInfo: {
    type: Object,
    default: () => ({}),
  },
});

const emit = defineEmits(["authClick"]);

const handleAuthClick = () => {
  emit("authClick");
};
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.user-card {
  background: $bg-white;
  border-radius: $border-radius-xl;
  padding: $spacing-32;
  box-shadow: $shadow-sm;
  transition: $transition-base;

  &__content {
    display: flex;
    align-items: center;
  }

  &__avatar {
    width: 112rpx;
    height: 112rpx;
    border-radius: $border-radius-full;
    box-shadow: $shadow-md;
    margin-right: $spacing-28;
    transition: $transition-base;

    &:active {
      transform: scale(1.05);
    }
  }

  &__info {
    flex: 1;
    margin-left: $spacing-12;
    text-align: center;
  }

  &__name {
    font-size: $font-size-xl;
    font-weight: $font-weight-bold;
    color: $text-primary;
    margin-bottom: $spacing-12;
  }

  &__details {
    font-size: $font-size-sm;
    color: $text-regular;
    margin-bottom: $spacing-12;
  }

  &__auth {
    font-size: $font-size-xs;
    padding: $spacing-8 $spacing-16;
    border-radius: $border-radius-md;
    background: $bg-light;
    color: $text-primary;
    font-weight: $font-weight-medium;
    transition: $transition-base;

    &:active {
      transform: scale(0.98);
    }

    &--verified {
      background: $bg-success;
      color: $text-success;
    }
  }
}
</style>
