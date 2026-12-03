<template>
  <view class="page-container class-page">
    <view class="page-header">
      <AppHeader :title="educationStore.classInfo ? '班级主页' : '班级管理'" show-back>
      </AppHeader>
    </view>

    <view class="page-body class-page__body">
      <StateBlock
        v-if="educationStore.isLoading || educationStore.error"
        :loading="educationStore.isLoading"
        :error="educationStore.error"
        @retry="loadClass"
      />

      <template v-else-if="!educationStore.classInfo">
        <view class="class-page__empty-image">
          <image class="class-page__empty-art" src="/static/images/class.png" mode="aspectFill" />
        </view>
        <text class="class-page__empty-title">暂未加入班级</text>
        <text class="class-page__empty-desc">开启你的学术之旅，请先与你的班级组织建立联系。</text>
        <view class="class-page__join flex-start">
          <image class="class-page__key" src="/static/icons/class_key.png" mode="aspectFit" />
          <input v-model="inviteCode" class="class-page__input" placeholder="请输入班级邀请码" />
        </view>
        <button class="class-page__join-btn" @tap="joinClass">
          <text>立即加入班级</text>
          <image class="class-page__join-arrow" src="/static/icons/class_right.png" mode="aspectFit" />
        </button>
        <view class="class-page__links flex-center">
          <view class="class-page__invite-link flex-center" @tap="showInviteHelp">
            <image class="class-page__invite-icon" src="/static/icons/class_invite.png" mode="aspectFit" />
            <text>如何获取邀请码?</text>
          </view>
        </view>
      </template>

      <template v-else>
        <view class="class-page__hero">
          <image v-if="educationStore.classInfo.avatar" class="class-page__hero-image" :src="educationStore.classInfo.avatar" mode="aspectFill" />
          <image v-else class="class-page__hero-image" src="/static/images/class.png" mode="aspectFill" />
          <view class="class-page__hero-content">
            <text class="class-page__hero-tag">{{ educationStore.classInfo.semester || "学期未设置" }}</text>
            <text class="class-page__hero-title ellipsis">{{ educationStore.classInfo.name }}</text>
            <text class="class-page__hero-desc">{{ educationStore.classInfo.major || educationStore.classInfo.college }}</text>
          </view>
        </view>

        <view class="class-page__stats flex-between">
          <view class="class-page__stat">
            <view class="class-page__stat-top flex-between">
              <image class="class-page__stat-icon" src="/static/icons/class-notice.png" mode="aspectFit" />
              <text class="class-page__stat-num">{{ educationStore.classInfo.noticeCount }}</text>
            </view>
            <text class="class-page__stat-label">通知公告</text>
          </view>
          <view class="class-page__stat">
            <view class="class-page__stat-top flex-between">
              <image class="class-page__stat-icon" src="/static/icons/class-number.png" mode="aspectFit" />
              <text class="class-page__stat-num class-page__stat-num--green">{{ educationStore.classInfo.studentCount }}</text>
            </view>
            <text class="class-page__stat-label">成员人数</text>
          </view>
        </view>

        <view class="class-page__section flex-between">
          <text class="class-page__section-title">最新公告</text>
          <text v-if="educationStore.classNotices.length > 2" class="class-page__link" @tap="showAllNotices = !showAllNotices">{{ showAllNotices ? "收起" : "查看全部" }}</text>
        </view>
        <view
          v-for="(notice, index) in visibleNotices"
          :key="notice.id"
          class="class-page__notice"
          @tap="openNotice(notice)"
        >
          <view class="class-page__notice-icon flex-center" :class="{ 'class-page__notice-icon--green': index % 2 === 1 }">
            <image class="class-page__notice-img" :src="index % 2 === 1 ? '/static/icons/class-number.png' : '/static/icons/class-notice.png'" mode="aspectFit" />
          </view>
          <view class="class-page__notice-content">
            <text class="class-page__notice-title ellipsis">{{ notice.title }}</text>
            <text class="class-page__notice-desc ellipsis-2">{{ notice.content }}</text>
          </view>
          <text class="class-page__notice-time">{{ formatTime(notice.createTime) }}</text>
        </view>

        <view class="class-page__section class-page__member-section flex-between">
          <text class="class-page__section-title">班级成员</text>
          <text class="class-page__link">共 {{ educationStore.classInfo.studentCount || educationStore.classStudents.length }} 人</text>
        </view>
        <view v-for="student in educationStore.classStudents.slice(0, 3)" :key="student.id" class="class-page__member">
          <image v-if="student.avatar" class="class-page__member-avatar" :src="student.avatar" mode="aspectFill" />
          <view v-else class="class-page__member-avatar flex-center">
            <text>{{ studentInitial(student) }}</text>
          </view>
          <view class="class-page__member-content">
            <text class="class-page__member-name">{{ student.name }}</text>
            <text class="class-page__member-desc">{{ roleText(student) }}</text>
          </view>
          <button v-if="student.id" class="class-page__member-action flex-center" @tap="openChat(student)">
            <image class="class-page__member-action-icon" src="/static/icons/fallback_chat.png" mode="aspectFit" />
          </button>
        </view>
      </template>
    </view>
    <TabShell active="/pages/education/index" />
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useEducationStore } from "@/store/education";

const educationStore = useEducationStore();
const inviteCode = ref("");
const showAllNotices = ref(false);
const visibleNotices = computed(() => showAllNotices.value ? educationStore.classNotices : educationStore.classNotices.slice(0, 2));

async function loadClass() {
  try {
    await educationStore.fetchClassHome({ page: 1, pageSize: 20 });
  } catch (error) {}
}

async function joinClass() {
  if (!inviteCode.value.trim()) {
    uni.showToast({ title: "请输入邀请码", icon: "none" });
    return;
  }
  try {
    await educationStore.joinByInviteCode(inviteCode.value.trim());
    uni.showToast({ title: "加入成功", icon: "none" });
  } catch (error) {}
}

function openNotice(notice) {
  educationStore.noticeDetail = notice;
  uni.navigateTo({ url: `/pages/notice/detail?id=${notice.id}` });
}

function formatTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const minutes = Math.max(0, Math.floor((Date.now() - date.getTime()) / 60000));
  if (minutes < 1) return "刚刚";
  if (minutes < 60) return `${minutes}分钟前`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)}小时前`;
  if (minutes < 2880) return "昨天";
  return String(value).slice(0, 10);
}

function showInviteHelp() {
  uni.showModal({ title: "班级邀请码", content: "请向班主任或班级管理员获取当前有效的邀请码。每个邀请码都有使用次数限制。", showCancel: false });
}

function openChat(student) {
  uni.navigateTo({ url: `/pages/chat/index?targetUserId=${student.id}&targetName=${encodeURIComponent(student.name || "同学")}` });
}

function roleText(student = {}) {
  if (student.roleName) return student.roleName;
  if (String(student.name || "").toLowerCase().includes("prof")) return "主讲教授";
  if (student.studentId) return "学生";
  return "班级代表";
}

function studentInitial(student = {}) {
  return String(student.name || "同").slice(0, 1);
}

onMounted(loadClass);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.class-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: 34rpx 44rpx 56rpx;
  }

  &__avatar-small {
    width: 64rpx;
    height: 64rpx;
    border-radius: $radius-full;
    background: $primary-tint;
    color: $primary;
    font-size: 24rpx;
  }

  &__bell {
    width: 42rpx;
    height: 42rpx;
  }

  &__empty-image {
    width: 590rpx;
    height: 590rpx;
    margin: 0 auto 72rpx;
    padding: 56rpx;
    box-sizing: border-box;
    border-radius: 56rpx;
    background: #ffffff;
    box-shadow: 0 20rpx 60rpx rgba(16, 42, 86, 0.08);
    overflow: hidden;
  }

  &__empty-art {
    width: 100%;
    height: 100%;
    display: block;
  }

  &__empty-title,
  &__empty-desc {
    display: block;
    text-align: center;
  }

  &__empty-title {
    color: $text-primary;
    font-size: 60rpx;
    font-weight: $font-weight-medium;
  }

  &__empty-desc {
    width: 480rpx;
    margin: 24rpx auto 56rpx;
    color: $text-secondary;
    font-size: 28rpx;
    line-height: 1.6;
  }

  &__join {
    height: 112rpx;
    padding: 0 32rpx;
    border-radius: 56rpx;
    background: $primary-tint;
  }

  &__key {
    width: 34rpx;
    height: 34rpx;
    margin-right: 20rpx;
  }

  &__input {
    flex: 1;
    height: 112rpx;
    color: $text-primary;
    font-size: 28rpx;
  }

  &__join-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 112rpx;
    margin-top: 32rpx;
    padding: 0;
    border-radius: 56rpx;
    background: $gradient-primary;
    color: #ffffff;
    font-size: 36rpx;
    box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
  }

  &__join-arrow {
    width: 28rpx;
    height: 28rpx;
    margin-left: 12rpx;
  }

  &__links {
    margin-top: 40rpx;
    color: $text-secondary;
    font-size: 24rpx;
  }

  &__invite-link {
    color: $primary;
  }

  &__invite-icon {
    width: 24rpx;
    height: 24rpx;
    margin-right: 8rpx;
  }

  &__dot {
    margin: 0 28rpx;
    color: $text-secondary;
  }

  &__create-link {
    color: $text-secondary;
  }

  &__hero {
    display: flex;
    align-items: center;
    min-height: 208rpx;
    padding: 42rpx;
    border-radius: 34rpx;
    background: linear-gradient(135deg, $primary, $primary_container);
    box-shadow: 0 18rpx 52rpx rgba(0, 105, 183, 0.18);
  }

  &__hero-image {
    flex-shrink: 0;
    width: 124rpx;
    height: 124rpx;
    margin-right: 42rpx;
    border-radius: 18rpx;
    background: #ffffff;
  }

  &__hero-content {
    flex: 1;
    min-width: 0;
  }

  &__hero-tag {
    height: 34rpx;
    padding: 0 18rpx;
    border-radius: 17rpx;
    background: rgba(255, 255, 255, 0.18);
    color: #ffffff;
    font-size: 20rpx;
    line-height: 34rpx;
  }

  &__hero-title {
    display: block;
    margin-top: 12rpx;
    color: #ffffff;
    font-size: 38rpx;
    line-height: 1.2;
  }

  &__hero-desc {
    display: block;
    margin-top: 12rpx;
    color: rgba(255, 255, 255, 0.86);
    font-size: 28rpx;
  }

  &__stats {
    margin-top: 56rpx;
  }

  &__stat {
    width: 47%;
    padding: 36rpx;
    border-radius: 28rpx;
    background: #ffffff;
    box-shadow: 0 16rpx 44rpx rgba(52, 76, 136, 0.06);
    box-sizing: border-box;
  }

  &__stat-icon {
    width: 36rpx;
    height: 36rpx;
  }

  &__stat-num {
    color: $primary;
    font-size: 34rpx;
  }

  &__stat-num--green {
    color: $success-color;
  }

  &__stat-label {
    display: block;
    margin-top: 26rpx;
    color: $text-secondary;
    font-size: 24rpx;
  }

  &__section {
    margin: 64rpx 0 26rpx;
  }

  &__section-title {
    color: $text-primary;
    font-size: 34rpx;
  }

  &__link {
    color: $primary;
    font-size: 24rpx;
  }

  &__notice {
    display: flex;
    align-items: center;
    min-height: 122rpx;
    margin-bottom: 26rpx;
    padding: 28rpx;
    border-radius: 24rpx;
    background: $primary-tint;
  }

  &__notice-icon {
    flex-shrink: 0;
    width: 72rpx;
    height: 72rpx;
    margin-right: 28rpx;
    border-radius: 18rpx;
    background: #ffffff;
  }

  &__notice-icon--green {
    background: #ffffff;
  }

  &__notice-img {
    width: 38rpx;
    height: 38rpx;
  }

  &__notice-content {
    flex: 1;
    min-width: 0;
  }

  &__notice-title {
    display: block;
    color: $text-primary;
    font-size: 28rpx;
  }

  &__notice-desc {
    display: block;
    margin-top: 10rpx;
    color: $text-secondary;
    font-size: 24rpx;
    line-height: 1.5;
  }

  &__notice-time {
    flex-shrink: 0;
    margin-left: 18rpx;
    color: $text-secondary;
    font-size: 22rpx;
  }

  &__member-section {
    align-items: center;
  }

  &__member-bubbles {
    flex-shrink: 0;
  }

  &__bubble {
    width: 46rpx;
    height: 46rpx;
    margin-left: -10rpx;
    border-radius: $radius-full;
    background: $primary-tint;
  }

  &__bubble--mid {
    background: $primary-tint;
  }

  &__bubble--count {
    background: $primary;
    color: #ffffff;
    font-size: 18rpx;
  }

  &__member {
    display: flex;
    align-items: center;
    margin-bottom: 26rpx;
    padding: 24rpx;
    border-radius: 24rpx;
    background: #ffffff;
    box-shadow: 0 12rpx 34rpx rgba(52, 76, 136, 0.06);
  }

  &__member-avatar {
    flex-shrink: 0;
    width: 76rpx;
    height: 76rpx;
    margin-right: 28rpx;
    border-radius: 16rpx;
    background: $primary-tint;
    color: $primary;
    font-size: 26rpx;
  }

  &__member-content {
    flex: 1;
    min-width: 0;
  }

  &__member-name {
    display: block;
    color: $text-primary;
    font-size: 28rpx;
  }

  &__member-desc {
    display: block;
    margin-top: 8rpx;
    color: $success-color;
    font-size: 22rpx;
  }

  &__member-action {
    width: 64rpx;
    height: 64rpx;
    margin: 0;
    padding: 0;
    border-radius: $radius-full;
    background: #eef3ff;
  }

  &__member-action-icon {
    width: 30rpx;
    height: 30rpx;
  }
}
</style>
