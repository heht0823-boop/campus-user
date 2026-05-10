<template>
  <view class="page-container profile-page">
    <view class="page-header">
      <AppHeader title="个人中心" show-back>
        <template #right>
          <button class="profile-page__save" @tap="save">保存</button>
        </template>
      </AppHeader>
    </view>
    <view class="page-body profile-page__body">
      <view class="profile-page__avatar-wrap flex-col-center" @tap="chooseAvatar">
        <image v-if="form.avatar" class="profile-page__avatar" :src="form.avatar" mode="aspectFill" />
        <view v-else class="profile-page__avatar flex-center">
          <text>{{ avatarText }}</text>
        </view>
        <text>点击更改头像</text>
      </view>

      <view class="profile-page__field">
        <text>学号</text>
        <input :value="studentId" disabled placeholder="暂无学号" />
      </view>

      <view class="profile-page__field">
        <text>昵称</text>
        <input v-model="form.nickname" placeholder="请输入昵称" />
      </view>
      <view class="profile-page__field">
        <text>邮箱地址</text>
        <input :value="email" disabled placeholder="暂无邮箱" />
      </view>
      <view class="profile-page__field">
        <text>联系电话</text>
        <input v-model="form.phone" placeholder="请输入联系电话" />
      </view>
      <view class="profile-page__field">
        <text>性别</text>
        <view class="profile-page__gender flex-between">
          <button :class="{ 'profile-page__gender-active': form.gender === 1 }" @tap="form.gender = 1">男</button>
          <button :class="{ 'profile-page__gender-active': form.gender === 0 }" @tap="form.gender = 0">女</button>
        </view>
      </view>

      <view class="profile-page__security" @tap="goAuth">
        <IconBox class="profile-page__security-icon" src="/static/icons/safe.png" />
        <view>
          <text>账户安全</text>
          <text>修改密码与双重认证</text>
        </view>
        <image class="profile-page__security-arrow" src="/static/icons/arrow_right.png" mode="aspectFit" />
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted, reactive, watch } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import IconBox from "@/components/IconBox.vue";
import { useUserStore } from "@/store/user";

const userStore = useUserStore();
const form = reactive({
  avatar: "",
  nickname: "",
  phone: "",
  gender: 2,
});
const avatarText = computed(() => String(form.nickname || "我").slice(0, 1));
const studentId = computed(() => userStore.detail?.studentId || "");
const email = computed(() => userStore.detail?.email || "");

watch(
  () => userStore.detail,
  (detail) => {
    if (!detail) return;
    form.avatar = detail.avatar;
    form.nickname = detail.name;
    form.phone = detail.phone;
    form.gender = detail.gender;
  },
  { immediate: true }
);

function chooseAvatar() {
  uni.chooseImage({
    count: 1,
    sizeType: ["compressed"],
    sourceType: ["album", "camera"],
    success(res) {
      const [avatar] = res.tempFilePaths || [];
      if (avatar) form.avatar = avatar;
    },
  });
}

async function save() {
  try {
    await userStore.saveProfile({
      avatar: form.avatar,
      nickname: form.nickname,
      phone: form.phone,
      gender: form.gender,
    });
    uni.showToast({ title: "已保存", icon: "none" });
    uni.navigateBack({ delta: 1 });
  } catch (error) {}
}

function goAuth() {
  uni.navigateTo({ url: "/pages/user/auth" });
}

onMounted(() => {
  if (!userStore.detail) {
    userStore.fetchProfile(true);
  }
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.profile-page {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-56;
  }

  &__save {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 112rpx;
    height: 64rpx;
    padding: 0;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-sm-rpx;
    line-height: 64rpx;
  }

  &__avatar-wrap {
    margin: $spacing-24 0 $spacing-64;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__avatar {
    width: 176rpx;
    height: 176rpx;
    margin-bottom: $spacing-24;
    border-radius: $radius-full;
    background: $surface_container;
    box-shadow: inset 0 0 0 8rpx $tertiary_container;
    color: $primary;
    font-size: $font-size-2xl-rpx;
  }

  &__field input {
    height: 112rpx;
    padding: 0 $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_low;
  }

  &__field > text {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__field {
    margin-bottom: $spacing-32;
  }

  &__field > text {
    display: block;
    margin-bottom: $spacing-16;
  }

  &__field input {
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__gender button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 48%;
    height: 88rpx;
    padding: 0;
    border-radius: 44rpx;
    background: $surface_container_low;
    color: $text-secondary;
    font-size: $font-size-base-rpx;
    line-height: 88rpx;
  }

  &__gender-active {
    background: $primary !important;
    color: $on_primary !important;
  }

  &__security {
    display: flex;
    align-items: center;
    margin-top: $spacing-48;
    padding: $spacing-32;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__security-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 72rpx;
    height: 72rpx;
    margin-right: $spacing-24;
    align-self: center;
  }

  &__security-icon :deep(.icon-box__image) {
    display: block;
    width: 44rpx;
    height: 44rpx;
  }

  &__security view {
    flex: 1;
  }

  &__security view text:first-child {
    display: block;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__security view text:last-child {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__security-arrow {
    flex-shrink: 0;
    width: 28rpx;
    height: 28rpx;
    margin-left: $spacing-24;
  }
}
</style>
