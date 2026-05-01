<template>
  <view class="page-container campus-login">
    <view class="page-header">
      <AppHeader title="校园统一身份认证" show-back />
    </view>

    <view class="page-body campus-login__body">
      <view class="campus-login__hero">
        <view class="campus-login__logo flex-center">
          <image src="/static/icons/login_studen_id.png" mode="aspectFit" />
        </view>
        <text>学工号登录</text>
        <text>使用学校统一认证账号进入校园服务</text>
      </view>

      <view class="campus-login__panel">
        <view class="campus-login__field">
          <text>学号 / 工号</text>
          <input v-model="studentId" placeholder="请输入学号或工号" />
        </view>
        <view class="campus-login__field">
          <text>登录密码</text>
          <view class="campus-login__password-control">
            <input
              v-model="password"
              :password="!passwordVisible"
              placeholder="请输入登录密码"
              @confirm="submit"
            />
            <view
              class="campus-login__eye"
              role="button"
              :aria-label="passwordVisible ? '隐藏密码' : '显示密码'"
              @tap.stop="passwordVisible = !passwordVisible"
            >
              <image
                class="campus-login__eye-icon"
                :class="{ 'campus-login__eye-icon--active': passwordVisible }"
                src="/static/icons/eyes_yes.png"
                mode="aspectFit"
              />
              <image
                class="campus-login__eye-icon"
                :class="{ 'campus-login__eye-icon--active': !passwordVisible }"
                src="/static/icons/eyes_no.png"
                mode="aspectFit"
              />
            </view>
          </view>
        </view>

        <view class="campus-login__agreement flex-start" @tap="agreed = !agreed">
          <image :src="agreed ? '/static/icons/login_choice.png' : '/static/icons/login_no_choice.png'" mode="aspectFit" />
          <text>
            我已阅读并同意
            <text class="campus-login__link" @tap.stop="goProtocol">《用户协议》</text>
            与
            <text class="campus-login__link" @tap.stop="goProtocol">《隐私政策》</text>
          </text>
        </view>

        <button class="campus-login__button" :disabled="authStore.isLoading" @tap="submit">
          <image src="/static/icons/login_password_block.png" mode="aspectFit" />
          <text>{{ authStore.isLoading ? "登录中..." : "确认登录" }}</text>
        </button>
      </view>

      <image class="campus-login__photo" src="/static/images/login_photo.png" mode="aspectFill" />
    </view>
  </view>
</template>

<script setup>
import { ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import { useAuthStore } from "@/store/auth";

const authStore = useAuthStore();
const studentId = ref("");
const password = ref("");
const passwordVisible = ref(false);
const agreed = ref(false);

function ensureAgreement() {
  if (agreed.value) return true;
  uni.showToast({ title: "请先同意用户协议", icon: "none" });
  return false;
}

async function submit() {
  if (!ensureAgreement()) return;
  const normalizedStudentId = studentId.value.trim();
  const normalizedPassword = password.value.trim();
  if (!normalizedStudentId) {
    uni.showToast({ title: "请输入学号或工号", icon: "none" });
    return;
  }
  if (!normalizedPassword) {
    uni.showToast({ title: "请输入登录密码", icon: "none" });
    return;
  }
  if (normalizedStudentId.length < 3) {
    uni.showToast({ title: "学号或工号格式不正确", icon: "none" });
    return;
  }
  try {
    await authStore.fetchPasswordLogin({
      studentId: normalizedStudentId,
      password: normalizedPassword,
    });
    uni.switchTab({ url: "/pages/home/index" });
  } catch (error) {
    if (error?.message) {
      uni.showToast({ title: error.message, icon: "none" });
    }
  }
}

function goProtocol() {
  uni.navigateTo({ url: "/pages/user/protocol" });
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.campus-login {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-48 $spacing-56;
  }

  &__hero {
    padding: $spacing-32 0 $spacing-48;
    text-align: center;
  }

  &__logo {
    width: 132rpx;
    height: 132rpx;
    margin: 0 auto $spacing-32;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 18rpx 44rpx rgba(42, 78, 148, 0.08);
  }

  &__logo image {
    width: 64rpx;
    height: 64rpx;
  }

  &__hero > text {
    display: block;
  }

  &__hero > text:nth-child(2) {
    color: $text-primary;
    font-size: $font-size-2xl-rpx;
    font-weight: $font-weight-medium;
  }

  &__hero > text:last-child {
    margin-top: $spacing-16;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__panel {
    padding: $spacing-48 $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 18rpx 44rpx rgba(42, 78, 148, 0.08);
  }

  &__field {
    margin-bottom: $spacing-32;
  }

  &__field text {
    display: block;
    margin-bottom: $spacing-14;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__field input {
    height: 96rpx;
    padding: 0 $spacing-28;
    border-radius: $radius-xl;
    background: $surface_container_low;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__password-control {
    position: relative;
    display: flex;
    align-items: center;
    height: 96rpx;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__password-control input {
    flex: 1;
    min-width: 0;
    height: 96rpx;
    padding: 0 96rpx 0 $spacing-28;
    background: transparent;
  }

  &__eye {
    position: absolute;
    top: 50%;
    right: $spacing-24;
    width: 48rpx;
    height: 48rpx;
    transform: translateY(-50%);
  }

  &__eye-icon {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 36rpx;
    height: 36rpx;
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.86);
    transition: opacity 0.22s ease, transform 0.22s ease;
  }

  &__eye-icon--active {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }

  &__agreement {
    align-items: flex-start;
    margin: $spacing-12 0 $spacing-40;
  }

  &__agreement image {
    flex-shrink: 0;
    width: 32rpx;
    height: 32rpx;
    margin-top: $spacing-4;
    margin-right: $spacing-16;
  }

  &__agreement text {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    line-height: 1.7;
  }

  &__link {
    color: $primary !important;
  }

  &__button {
    height: 104rpx;
    border-radius: 52rpx;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-base-rpx;
    box-shadow: 0 18rpx 40rpx rgba(0, 103, 182, 0.22);
  }

  &__button image {
    width: 34rpx;
    height: 34rpx;
    margin-right: $spacing-16;
    filter: brightness(0) invert(1);
  }

  &__button[disabled] {
    opacity: 0.72;
  }

  &__photo {
    width: 100%;
    height: 260rpx;
    margin-top: $spacing-48;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }
}
</style>
