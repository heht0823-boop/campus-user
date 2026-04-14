<template>
  <view class="user-card hover-shadow">
    <view class="user-card__content">
      <image
        class="user-card__avatar hover-scale"
        :src="userInfo?.avatar || '/static/icons/avatar.png'"
        mode="aspectFill"
      ></image>
      <view class="user-card__info">
        <text class="user-card__name">{{ userInfo?.nickname || "用户" }}</text>
        <text class="user-card__detail"
          >学号：{{ userInfo?.stuId || "加载中" }} |
          {{ userInfo?.college || "加载中" }}</text
        >
        <text
          class="user-card__auth hover-scale"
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
@import "@/styles/index.scss";

.user-card {
  background: $bg-white;
  border-radius: $border-radius-xl;
  padding: $spacing-32;
  box-shadow: $shadow-sm;
  transition: all $transition-base;
}

.user-card__content {
  display: flex;
  align-items: center;
}

.user-card__avatar {
  width: 112rpx;
  height: 112rpx;
  border-radius: $border-radius-full;
  box-shadow: $shadow-md;
  margin-right: $spacing-28;
}

.user-card__info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.user-card__name {
  font-size: $font-xl;
  font-weight: $font-weight-bold;
  color: $text-primary;
  margin-bottom: $spacing-12;
}

.user-card__detail {
  font-size: $font-desc;
  color: $text-regular;
  margin-bottom: $spacing-12;
  line-height: 1.4;
}

.user-card__auth {
  font-size: $font-tip;
  padding: 6rpx 16rpx;
  border-radius: $border-radius-md;
  background: $bg-light;
  color: $primary;
  display: inline-block;
  cursor: pointer;
  width: fit-content;
  font-weight: $font-weight-medium;

  &--verified {
    background: $bg-success;
    color: $success-color;
  }
}
</style>
