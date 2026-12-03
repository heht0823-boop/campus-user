<template>
  <view class="page-container auth-page">
    <view class="page-header">
      <AppHeader title="实名认证" show-back />
    </view>
    <view class="page-body auth-page__body">
      <view class="auth-page__hero flex-col-center">
        <view class="auth-page__logo flex-center">
          <image src="/static/icons/identify_safe.png" mode="aspectFit" />
        </view>
        <text class="auth-page__title">实名认证</text>
        <text class="auth-page__desc">请填写您的真实信息以开启更多校园服务</text>
      </view>

      <view class="auth-page__card">
        <view class="auth-page__field">
          <text>真实姓名</text>
          <input v-model="form.realName" placeholder="请输入姓名" />
        </view>
        <view class="auth-page__field">
          <text>学号</text>
          <input v-model="form.studentId" placeholder="请输入您的学号" />
        </view>
        <view class="auth-page__field">
          <text>身份证号</text>
          <input v-model="form.idCard" placeholder="请输入您的身份证号" />
        </view>
      </view>

      <view class="auth-page__card">
        <view class="auth-page__field">
          <text>所在院系</text>
          <input v-model="form.department" placeholder="请输入院系" />
        </view>
        <view class="auth-page__field">
          <text>专业</text>
          <input v-model="form.major" placeholder="请输入专业" />
        </view>
      </view>

      <text class="auth-page__privacy">您的信息仅用于实名校验，我们将严格保护您的隐私。提交即代表您同意《校园服务用户协议》。</text>
      <button class="auth-page__button" @tap="submit">提交认证</button>
    </view>
  </view>
</template>

<script setup>
import { reactive } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import { useUserStore } from "@/store/user";

const userStore = useUserStore();
const form = reactive({
  realName: "",
  studentId: "",
  idCard: "",
  department: "",
  major: "",
});

async function submit() {
  if (!form.realName || !form.studentId || !form.idCard || !form.department || !form.major) {
    uni.showToast({ title: "请完整填写认证信息", icon: "none" });
    return;
  }
  try {
    await userStore.submitAuth(form);
    uni.redirectTo({ url: "/pages/user/auth-result" });
  } catch (error) {}
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.auth-page {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 calc(144rpx + env(safe-area-inset-bottom, 0px));
  }

  &__hero {
    margin-bottom: $spacing-56;
  }

  &__logo {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 128rpx;
    height: 128rpx;
    border-radius: $radius-2xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    box-shadow: $shadow-ambient;
  }

  &__logo image {
    width: 72rpx;
    height: 72rpx;
  }

  &__title {
    margin-top: $spacing-40;
    color: $text-primary;
    font-size: $font-size-3xl-rpx;
  }

  &__desc {
    margin-top: $spacing-16;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__card {
    margin-bottom: $spacing-32;
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__field {
    margin-bottom: $spacing-28;
  }

  &__field:last-child {
    margin-bottom: 0;
  }

  &__field text {
    display: block;
    margin-bottom: $spacing-16;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__field input {
    height: 96rpx;
    padding: 0 $spacing-28;
    border-radius: $radius-lg;
    background: $surface_container_low;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__privacy {
    display: block;
    margin: $spacing-40 0;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    line-height: 1.6;
  }

  &__button {
    position: fixed;
    z-index: 5;
    right: $spacing-32;
    bottom: calc($spacing-16 + env(safe-area-inset-bottom, 0px));
    left: $spacing-32;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 88rpx;
    padding: 0;
    border-radius: $radius-2xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-base-rpx;
    line-height: 1.35;
  }
}
</style>
