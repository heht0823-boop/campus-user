<template>
  <view class="login-page">
    <view class="login-page__safe" :style="safeStyle"></view>

    <view class="login-page__orb login-page__orb--one"></view>
    <view class="login-page__orb login-page__orb--two"></view>

    <view class="login-page__hero">
      <view class="login-page__logo">
        <image src="/static/icons/login_deraction.png" mode="aspectFit" />
      </view>
      <text class="login-page__brand">校园一站式服务</text>
      <text class="login-page__title">欢迎回来</text>
      <text class="login-page__subtitle">使用学号或工号登录</text>
    </view>

    <view class="login-page__panel">
      <view class="login-page__field">
        <text class="login-page__label">学号 / 工号</text>
        <view class="login-page__control">
          <image class="login-page__field-icon" src="/static/icons/login_studen_id.png" mode="aspectFit" />
          <input
            v-model="studentId"
            class="login-page__input"
            placeholder="请输入学号或工号"
            placeholder-class="login-page__placeholder"
            confirm-type="next"
            :maxlength="32"
          />
        </view>
      </view>

      <view class="login-page__field">
        <text class="login-page__label">登录密码</text>
        <view class="login-page__control">
          <image class="login-page__field-icon" src="/static/icons/login_password_block.png" mode="aspectFit" />
          <input
            v-model="password"
            class="login-page__input"
            :password="!passwordVisible"
            placeholder="请输入登录密码"
            placeholder-class="login-page__placeholder"
            confirm-type="done"
            :maxlength="64"
            @confirm="submit"
          />
          <view class="login-page__eye" @tap.stop="passwordVisible = !passwordVisible">
            <image
              class="login-page__eye-icon"
              :class="{ 'login-page__eye-icon--active': !passwordVisible }"
              src="/static/icons/eyes_no.png"
              mode="aspectFit"
            />
            <image
              class="login-page__eye-icon"
              :class="{ 'login-page__eye-icon--active': passwordVisible }"
              src="/static/icons/eyes_yes.png"
              mode="aspectFit"
            />
          </view>
        </view>
      </view>

      <view class="login-page__agreement" @tap="agreed = !agreed">
        <view class="login-page__checkbox" :class="{ 'login-page__checkbox--checked': agreed }">
          <text v-if="agreed">✓</text>
        </view>
        <text class="login-page__agreement-text">
          我已阅读并同意
          <text class="login-page__link" @tap.stop="goProtocol">《用户协议》</text>
          与
          <text class="login-page__link" @tap.stop="goProtocol">《隐私政策》</text>
        </text>
      </view>

      <button
        class="login-page__submit"
        :class="{ 'login-page__submit--loading': authStore.isLoading }"
        :disabled="authStore.isLoading"
        @tap="submit"
      >
        <text>{{ authStore.isLoading ? "登录中" : "登录" }}</text>
      </button>

      <text class="login-page__help">忘记密码或账号异常，请联系学校管理员重置</text>
    </view>

    <view class="login-page__foot">
      <text>校园学习与生活服务</text>
    </view>
  </view>
</template>

<script setup>
import { computed, nextTick, onMounted, ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import { useAuthStore } from "@/store/auth";
import { getStatusBarHeight } from "@/utils/system";
import { markPageStart, reportFirstScreen } from "@/utils/performance";

const authStore = useAuthStore();
const studentId = ref("");
const password = ref("");
const passwordVisible = ref(false);
const agreed = ref(
  uni.getStorageSync("login_agreed") === true || uni.getStorageSync("login_agreed") === "1",
);
const statusBarHeight = ref(24);
const safeStyle = computed(() => `height:${statusBarHeight.value}px;`);

onLoad(() => {
  markPageStart("login");
});

onMounted(async () => {
  try {
    statusBarHeight.value = getStatusBarHeight(statusBarHeight.value);
  } catch (error) {}
  await nextTick();
  reportFirstScreen("login", {
    status: "success",
    remark: "账号密码登录页渲染完成",
  });
});

function ensureAgreement() {
  if (agreed.value) return true;
  uni.showToast({ title: "请先同意用户协议", icon: "none" });
  return false;
}

async function submit() {
  if (authStore.isLoading || !ensureAgreement()) return;

  const normalizedStudentId = studentId.value.trim();
  const normalizedPassword = password.value;

  if (!normalizedStudentId) {
    uni.showToast({ title: "请输入学号或工号", icon: "none" });
    return;
  }
  if (normalizedStudentId.length < 3) {
    uni.showToast({ title: "学号或工号格式不正确", icon: "none" });
    return;
  }
  if (!normalizedPassword) {
    uni.showToast({ title: "请输入登录密码", icon: "none" });
    return;
  }

  try {
    const session = await authStore.fetchPasswordLogin({
      studentId: normalizedStudentId,
      password: normalizedPassword,
    });
    uni.setStorageSync("login_agreed", true);
    if (Number(session?.user?.role) === 3) {
      await authStore.logout();
      uni.showToast({ title: "管理员账号请使用运营管理平台登录", icon: "none" });
      return;
    }
    uni.switchTab({ url: "/pages/home/index" });
  } catch (error) {
    const message = error?.msg || error?.message;
    if (message) uni.showToast({ title: message, icon: "none" });
  }
}

function goProtocol() {
  uni.navigateTo({ url: "/pages/user/protocol" });
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.login-page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  padding: 0 $spacing-40 $spacing-48;
  background: #ffffff;

  &__safe {
    flex-shrink: 0;
  }

  &__orb {
    position: absolute;
    border-radius: 50%;
    pointer-events: none;
  }

  &__orb--one {
    top: -220rpx;
    right: -180rpx;
    width: 620rpx;
    height: 620rpx;
    background: radial-gradient(circle at 30% 30%, rgba(47, 107, 255, 0.2), rgba(47, 107, 255, 0) 68%);
  }

  &__orb--two {
    left: -240rpx;
    bottom: 80rpx;
    width: 560rpx;
    height: 560rpx;
    background: radial-gradient(circle at 60% 40%, rgba(124, 108, 245, 0.14), rgba(124, 108, 245, 0) 70%);
  }

  &__hero {
    position: relative;
    z-index: 1;
    padding: $spacing-64 0 $spacing-56;
  }

  &__logo {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 120rpx;
    height: 120rpx;
    margin-bottom: $spacing-40;
    border-radius: 32rpx;
    background: $gradient-primary;
    box-shadow: $shadow-primary;

    image {
      width: 62rpx;
      height: 62rpx;
      filter: brightness(0) invert(1);
    }
  }

  &__brand {
    display: block;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    letter-spacing: 2rpx;
  }

  &__title {
    display: block;
    margin-top: $spacing-16;
    color: $text-primary;
    font-size: 56rpx;
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -1rpx;
  }

  &__subtitle {
    display: block;
    margin-top: $spacing-16;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__panel {
    position: relative;
    z-index: 1;
    padding: $spacing-48 $spacing-40 $spacing-40;
    border-radius: 40rpx;
    background: rgba(255, 255, 255, 0.94);
    border: 1rpx solid rgba(255, 255, 255, 0.8);
    box-shadow: 0 30rpx 80rpx rgba(16, 42, 86, 0.1);
    backdrop-filter: blur(20rpx);
    -webkit-backdrop-filter: blur(20rpx);
  }

  &__field {
    margin-bottom: $spacing-32;
  }

  &__label {
    display: block;
    margin-bottom: $spacing-12;
    color: $text-primary;
    font-size: $font-size-xs-rpx;
    font-weight: $font-weight-medium;
    letter-spacing: 0.5rpx;
  }

  &__control {
    position: relative;
    display: flex;
    align-items: center;
    height: 100rpx;
    padding: 0 $spacing-24;
    border: 1rpx solid transparent;
    border-radius: $radius-xl;
    background: $surface_container_low;
    transition: border-color $duration-fast $ease-out, background $duration-fast $ease-out, box-shadow $duration-fast $ease-out;
  }

  &__field:focus-within &__control {
    border-color: rgba(47, 107, 255, 0.45);
    background: #ffffff;
    box-shadow: 0 0 0 4rpx rgba(47, 107, 255, 0.08);
  }

  &__field-icon {
    flex: none;
    width: 36rpx;
    height: 36rpx;
    margin-right: $spacing-16;
    opacity: 0.82;
  }

  &__input {
    flex: 1;
    min-width: 0;
    height: 100rpx;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__placeholder {
    color: $text-placeholder;
  }

  &__eye {
    position: relative;
    flex: none;
    width: 48rpx;
    height: 48rpx;
    margin-left: $spacing-12;
  }

  &__eye-icon {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 34rpx;
    height: 34rpx;
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.86);
    transition: opacity $duration-fast $ease-out, transform $duration-fast $ease-out;
  }

  &__eye-icon--active {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }

  &__agreement {
    display: flex;
    align-items: flex-start;
    margin: $spacing-8 0 $spacing-40;
    padding: $spacing-8 0;
  }

  &__checkbox {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 34rpx;
    height: 34rpx;
    margin-top: 2rpx;
    margin-right: $spacing-16;
    border: 2rpx solid $border-base;
    border-radius: 50%;
    background: #ffffff;
    color: #ffffff;
    font-size: 22rpx;
    line-height: 1;
    transition: background $duration-fast $ease-out, border-color $duration-fast $ease-out;
  }

  &__checkbox--checked {
    border-color: $primary;
    background: $primary;
    box-shadow: 0 4rpx 12rpx rgba(47, 107, 255, 0.24);
  }

  &__agreement-text {
    color: $text-secondary;
    font-size: 22rpx;
    line-height: 1.6;
  }

  &__link {
    color: $primary !important;
    font-weight: $font-weight-medium;
  }

  &__submit {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100rpx;
    border: 0;
    border-radius: $radius-xl;
    background: $gradient-primary;
    color: $on_primary;
    font-size: $font-size-base-rpx;
    font-weight: 600;
    letter-spacing: 2rpx;
    box-shadow: $shadow-primary;
    transition: transform $duration-fast $ease-out, opacity $duration-fast $ease-out;
  }

  &__submit:active {
    transform: scale(0.98);
  }

  &__submit[disabled] {
    opacity: 0.72;
    box-shadow: none;
  }

  &__submit--loading::before {
    content: "";
    width: 28rpx;
    height: 28rpx;
    margin-right: $spacing-12;
    border: 3rpx solid rgba(255, 255, 255, 0.5);
    border-top-color: #ffffff;
    border-radius: 50%;
    animation: login-spin 0.8s linear infinite;
  }

  &__help {
    display: block;
    margin-top: $spacing-24;
    color: $text-placeholder;
    font-size: 22rpx;
    line-height: 1.5;
    text-align: center;
  }

  &__foot {
    position: relative;
    z-index: 1;
    margin-top: $spacing-64;
    color: $text-placeholder;
    font-size: 20rpx;
    letter-spacing: 4rpx;
    text-align: center;
  }
}

@keyframes login-spin {
  to { transform: rotate(360deg); }
}

@media (prefers-reduced-motion: reduce) {
  .login-page__submit--loading::before { animation: none; }
}
</style>
