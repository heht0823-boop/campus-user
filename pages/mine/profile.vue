<template>
  <view class="profile-page">
    <!-- 顶部导航栏 -->
    <view class="profile-page__header">
      <view class="profile-page__back" @click="goBack">
        <image
          src="/static/icons/arrow-left.png"
          class="profile-page__back-icon"
        ></image>
      </view>
      <text class="profile-page__title">个人资料</text>
      <view class="profile-page__header-right" @click="saveProfile">
        <text class="profile-page__save">保存</text>
      </view>
    </view>

    <!-- 内容区域 -->
    <view class="profile-page__content">
      <!-- 头像 -->
      <view class="profile-page__section">
        <text class="profile-page__section-title">头像</text>
        <view class="profile-page__avatar-container">
          <image
            :src="form.avatar || '/static/icons/avatar.png'"
            class="profile-page__avatar"
          ></image>
          <view class="profile-page__avatar-edit" @click="chooseAvatar">
            <image
              src="/static/icons/edit.png"
              class="profile-page__edit-icon"
            ></image>
          </view>
        </view>
      </view>

      <!-- 基本信息 -->
      <view class="profile-page__section">
        <text class="profile-page__section-title">基本信息</text>

        <!-- 昵称 -->
        <view class="profile-page__form-item">
          <text class="profile-page__form-label">昵称</text>
          <input
            class="profile-page__form-input"
            v-model="form.nickname"
            placeholder="请输入昵称"
            maxlength="20"
          />
        </view>

        <!-- 性别 -->
        <view class="profile-page__form-item">
          <text class="profile-page__form-label">性别</text>
          <view class="profile-page__gender-select">
            <view
              class="profile-page__gender-item"
              :class="{
                'profile-page__gender-item--active': form.gender === 'male',
              }"
              @click="form.gender = 'male'"
            >
              <text class="profile-page__gender-text">男</text>
            </view>
            <view
              class="profile-page__gender-item"
              :class="{
                'profile-page__gender-item--active': form.gender === 'female',
              }"
              @click="form.gender = 'female'"
            >
              <text class="profile-page__gender-text">女</text>
            </view>
            <view
              class="profile-page__gender-item"
              :class="{
                'profile-page__gender-item--active': form.gender === 'other',
              }"
              @click="form.gender = 'other'"
            >
              <text class="profile-page__gender-text">其他</text>
            </view>
          </view>
        </view>

        <!-- 学号 -->
        <view class="profile-page__form-item profile-page__form-item--disabled">
          <text class="profile-page__form-label">学号</text>
          <text class="profile-page__form-value">{{
            userStore.profile?.student_id || "未设置"
          }}</text>
        </view>

        <!-- 邮箱 -->
        <view class="profile-page__form-item">
          <text class="profile-page__form-label">邮箱</text>
          <input
            class="profile-page__form-input"
            v-model="form.email"
            placeholder="请输入邮箱"
            type="email"
          />
        </view>

        <!-- 电话 -->
        <view class="profile-page__form-item">
          <text class="profile-page__form-label">电话</text>
          <input
            class="profile-page__form-input"
            v-model="form.phone"
            placeholder="请输入手机号码"
            type="number"
            maxlength="11"
          />
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useUserStore } from "@/store/user";
import { uploadImage } from "@/apis/upload";

const userStore = useUserStore();

// 表单数据
const form = ref({
  nickname: "",
  avatar: "",
  gender: "other",
  email: "",
  phone: "",
});

// 页面加载时初始化表单数据
onMounted(() => {
  const profile = userStore.profile;
  if (profile) {
    form.value.nickname = profile.nickname || "";
    form.value.avatar = profile.avatar || "";
    form.value.gender = profile.gender || "other";
    form.value.email = profile.email || "";
    form.value.phone = profile.phone || "";
  }
});

// 返回上一页
const goBack = () => {
  uni.navigateBack();
};

// 选择头像
const chooseAvatar = () => {
  uni.chooseImage({
    count: 1,
    sizeType: ["compressed"],
    sourceType: ["album", "camera"],
    success: async (res) => {
      uni.showLoading({ title: "上传中..." });
      try {
        const tempFilePaths = res.tempFilePaths;
        // 上传图片
        const uploadRes = await uploadImage(tempFilePaths[0]);
        if (uploadRes && uploadRes.url) {
          form.value.avatar = uploadRes.url;
          uni.showToast({ title: "上传成功", icon: "success" });
        }
      } catch (error) {
        console.error("上传失败:", error);
        uni.showToast({ title: "上传失败", icon: "none" });
      } finally {
        uni.hideLoading();
      }
    },
  });
};

// 保存个人资料
const saveProfile = async () => {
  if (!form.value.nickname) {
    uni.showToast({ title: "请输入昵称", icon: "none" });
    return;
  }

  uni.showLoading({ title: "保存中..." });
  try {
    await userStore.updateProfile({
      nickname: form.value.nickname,
      avatar: form.value.avatar,
      gender: form.value.gender,
      email: form.value.email,
      phone: form.value.phone,
    });
    uni.showToast({ title: "保存成功", icon: "success" });
    // 延迟返回，让用户看到成功提示
    setTimeout(() => {
      uni.navigateBack();
    }, 1000);
  } catch (error) {
    console.error("保存失败:", error);
    uni.showToast({ title: "保存失败", icon: "none" });
  } finally {
    uni.hideLoading();
  }
};
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.profile-page {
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
    width: 80rpx;
    text-align: right;
  }

  &__save {
    font-size: $font-size-base;
    color: $primary;
    font-weight: $font-weight-medium;
  }

  /* 内容区域 */
  &__content {
    padding: $spacing-32 $spacing-24;
  }

  /* 区块 */
  &__section {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    padding: $spacing-24;
    margin-bottom: $spacing-24;
    box-shadow: $shadow-sm;
  }

  &__section-title {
    font-size: $font-size-base;
    font-weight: $font-weight-bold;
    color: $text-primary;
    margin-bottom: $spacing-24;
    display: block;
  }

  /* 头像 */
  &__avatar-container {
    display: flex;
    align-items: center;
  }

  &__avatar {
    width: 160rpx;
    height: 160rpx;
    border-radius: $border-radius-full;
    margin-right: $spacing-24;
  }

  &__avatar-edit {
    width: 48rpx;
    height: 48rpx;
    border-radius: $border-radius-full;
    background-color: $primary;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__edit-icon {
    width: 28rpx;
    height: 28rpx;
  }

  /* 表单 */
  &__form-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: $spacing-16 0;
    border-bottom: $border-width solid $border-light;

    &:last-child {
      border-bottom: none;
    }

    &--disabled {
      opacity: 0.6;
    }
  }

  &__form-label {
    font-size: $font-size-base;
    color: $text-secondary;
    flex: 0 0 100rpx;
  }

  &__form-input {
    flex: 1;
    text-align: right;
    font-size: $font-size-base;
    color: $text-primary;
    padding: $spacing-8 0;
  }

  &__form-value {
    flex: 1;
    text-align: right;
    font-size: $font-size-base;
    color: $text-primary;
  }

  /* 性别选择 */
  &__gender-select {
    display: flex;
    gap: $spacing-16;
  }

  &__gender-item {
    padding: $spacing-8 $spacing-24;
    border: $border-width solid $border-light;
    border-radius: $border-radius-full;
    font-size: $font-size-sm;
    color: $text-secondary;

    &--active {
      background-color: $primary;
      border-color: $primary;
    }
  }

  &__gender-text {
    &--active {
      color: $text-white;
    }
  }
}
</style>
