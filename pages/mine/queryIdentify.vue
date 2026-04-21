<template>
  <view class="">
    <view class="">
      <!-- 成功图标 -->
      <image
        src="/static/icons/成功.png"
        class=""
      ></image>

      <view
        class=""
        >身份认证成功</view
      >

      <view
        class=""
      >
        恭喜你已完成身份验证，现已解锁全部校园专属服务
      </view>

      <!-- 信息展示卡片 -->
      <view
        class=""
      >
        <view
          class=""
          >你的认证信息</view
        >

        <view
          class=""
        >
          <text class="">学号</text>
          <text class="">{{
            userInfo.studentId || "未获取"
          }}</text>
        </view>

        <view
          class=""
        >
          <text class="">姓名</text>
          <text class="">{{
            userInfo.name || "未获取"
          }}</text>
        </view>

        <view
          class=""
        >
          <text class="">院系</text>
          <text class="">{{
            userInfo.department || "未获取"
          }}</text>
        </view>

        <view
          class=""
        >
          <text class="">专业</text>
          <text class="">{{
            userInfo.major || "未获取"
          }}</text>
        </view>
      </view>

      <!-- 底部按钮 -->
      <view
        class=""
        @click="goHome"
      >
        返回首页
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useUserStore } from "@/store/user";

const userStore = useUserStore();

const userInfo = computed(() => {
  return userStore.profile || {};
});

onMounted(async () => {
  try {
    await userStore.fetchProfile();
  } catch (error) {
    console.error("获取用户信息失败:", error);
  }
});

const goHome = () => {
  // 跳转到底部tab的首页
  uni.switchTab({ url: "/pages/mine/index" });
};
</script>

<style scoped>

@import "@/styles/variables.scss";

  min-height: 100vh;
  background-color: $bg-page;
  padding: $spacing-32;

  &__flex-center {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__success-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: $spacing-32;
    width: 100%;
  }

  &__success-icon {
    width: 160rpx;
    height: 160rpx;
  }

  &__text-title {
    font-size: $font-size-xl;
    font-weight: $font-weight-bold;
    color: $text-primary;
  }

  &__text-desc {
    font-size: $font-size-base;
    color: $text-secondary;
    text-align: center;
  }

  &__info-card {
    width: 100%;
    background: $bg-white;
    border-radius: $border-radius-lg;
    padding: $spacing-24;
    box-shadow: $shadow-sm;
  }

  &__info-item {
    padding-bottom: $spacing-16;
    border-bottom: $border-width solid $border-light;
  }

  &__text-tip {
    font-size: $font-size-sm;
    color: $text-secondary;
  }

  &__text-content {
    font-size: $font-size-sm;
    color: $text-primary;
  }

  &__btn {
    background-color: $primary;
    border-radius: $border-radius-lg;
    padding: $spacing-20;
    color: $text-white;
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    text-align: center;
    width: 100%;
    transition: opacity $transition-base;

    &:active {
      opacity: 0.9;
    }
  }

  &__mt-20 {
    margin-top: $spacing-20;
  }

  &__mt-30 {
    margin-top: $spacing-32;
  }

  &__mt-40 {
    margin-top: $spacing-40;
  }

  &__mb-20 {
    margin-bottom: $spacing-20;
  }

  &__flex-between {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
}

</style>
