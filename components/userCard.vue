<template>
  <view class="user-card">
    <view class="user-card__content">
      <image
        class="user-card__avatar"
        :src="userInfo?.avatar || '/static/icons/avatar.png'"
        mode="aspectFill"
      ></image>
      <view class="user-card__info">
        <text class="user-card__name">{{ userInfo?.nickname || "用户" }}</text>
        <text class="user-card__detail"
          >学号：{{ userInfo?.student_id || "加载中" }} |
          {{ userInfo?.college || "加载中" }}</text
        >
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
@import "@/styles/common.scss";
@import "@/styles/variables.scss";

.user-card {
  background: $bg-white;
  border-radius: $border-radius-lg;
  padding: $spacing-24;
  margin-bottom: $spacing-16;
  box-shadow: $shadow-sm;
  transition: all 0.3s ease;
}

.user-card--hover {
  box-shadow: $shadow-md;
  transform: translateY(-2rpx);
}

.user-card__content {
  display: flex;
  align-items: center;
}

.user-card__avatar {
  width: 96rpx;
  height: 96rpx;
  border-radius: $border-radius-full;
  box-shadow: $shadow-sm;
  transition: all 0.3s ease;
  margin-right: $spacing-24;
}

.user-card__avatar--hover {
  transform: scale(1.05);
  box-shadow: $shadow-md;
}

.user-card__info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.user-card__name {
  font-size: $font-title;
  font-weight: $font-weight-bold;
  color: $text-title;
  margin-bottom: $spacing-8;
}

.user-card__detail {
  font-size: $font-desc;
  color: $text-desc;
  margin-bottom: $spacing-8;
}

.user-card__auth {
  font-size: $font-tip;
  padding: 4rpx 12rpx;
  border-radius: 8rpx;
  background: $bg-light;
  color: $main-color;
  display: inline-block;
  transition: all 0.3s ease;
  cursor: pointer;
  width: fit-content;

  &:hover {
    background: $bg-main;
    color: $text-white;
  }

  &--verified {
    background: $bg-success;
    color: $success-color;

    &:hover {
      background: $success-color;
      color: $text-white;
    }
  }
}
</style>
