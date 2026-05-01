<template>
  <view class="page-container class-page">
    <view class="page-header">
      <AppHeader :title="educationStore.classInfo ? '班级主页' : '班级管理'" show-back>
        <template #right>
          <view v-if="educationStore.classInfo" class="class-page__avatar flex-center">
            <text>{{ educationStore.classInfo.name.slice(0, 1) }}</text>
          </view>
          <image v-else class="class-page__bell" src="/static/icons/class_notice.png" mode="aspectFit" />
        </template>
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
          <image src="/static/icons/class_right.png" mode="aspectFit" />
        </button>
        <view class="class-page__links flex-center">
          <view class="class-page__invite-link flex-center">
            <image src="/static/icons/class_invite.png" mode="aspectFit" />
            <text>如何获取邀请码?</text>
          </view>
          <text class="class-page__dot">·</text>
          <text class="class-page__create-link">创建我的班级</text>
        </view>
      </template>

      <template v-else>
        <view class="class-page__hero">
          <view class="class-page__hero-image flex-center">
            <text>{{ educationStore.classInfo.college.slice(0, 2) || "班级" }}</text>
          </view>
          <view class="class-page__hero-content">
            <text class="class-page__hero-tag">{{ educationStore.classInfo.semester }}</text>
            <text class="class-page__hero-title ellipsis">{{ educationStore.classInfo.name }}</text>
            <text class="class-page__hero-desc">{{ educationStore.classInfo.major }}</text>
          </view>
        </view>

        <view class="class-page__stats flex-between">
          <view class="class-page__stat">
            <text class="class-page__stat-num">{{ educationStore.classInfo.noticeCount }}</text>
            <text class="class-page__stat-label">通知公告</text>
          </view>
          <view class="class-page__stat">
            <text class="class-page__stat-num class-page__stat-num--green">{{ educationStore.classInfo.studentCount }}</text>
            <text class="class-page__stat-label">成员人数</text>
          </view>
        </view>

        <view class="class-page__section flex-between">
          <text>最新公告</text>
          <text class="class-page__link">查看全部</text>
        </view>
        <view
          v-for="notice in educationStore.classNotices"
          :key="notice.id"
          class="class-page__notice"
          @tap="openNotice(notice)"
        >
          <IconBox class="class-page__notice-icon" glyph="!" />
          <view class="class-page__notice-content">
            <text class="class-page__notice-title ellipsis">{{ notice.title }}</text>
            <text class="class-page__notice-desc ellipsis-2">{{ notice.content }}</text>
          </view>
          <text class="class-page__notice-time">{{ formatTime(notice.createTime) }}</text>
        </view>

        <view class="class-page__section">
          <text>工作室成员</text>
        </view>
        <view v-for="student in educationStore.classStudents" :key="student.id" class="class-page__member">
          <image v-if="student.avatar" class="class-page__member-avatar" :src="student.avatar" mode="aspectFill" />
          <view v-else class="class-page__member-avatar flex-center">
            <text>{{ student.name?.slice(0, 1) || "同" }}</text>
          </view>
          <view class="class-page__member-content">
            <text class="class-page__member-name">{{ student.name }}</text>
            <text class="class-page__member-desc">{{ student.studentId }}</text>
          </view>
          <text class="class-page__member-action">□</text>
        </view>
      </template>
    </view>
    <TabShell active="/pages/education/index" />
  </view>
</template>

<script setup>
import { onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import IconBox from "@/components/IconBox.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useEducationStore } from "@/store/education";

const educationStore = useEducationStore();
const inviteCode = ref("");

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
  return value ? String(value).slice(0, 10) : "";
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
    padding: $spacing-24 $spacing-32 $spacing-48;
  }

  &__avatar {
    width: 64rpx;
    height: 64rpx;
    border-radius: $radius-full;
    background: $surface_container_low;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__bell {
    width: 42rpx;
    height: 42rpx;
  }

  &__empty-image {
    width: 590rpx;
    height: 590rpx;
    margin: 0 auto $spacing-72;
    padding: $spacing-56;
    box-sizing: border-box;
    border-radius: 56rpx;
    background: $surface_container_lowest;
    box-shadow: 0 20rpx 60rpx rgba(42, 78, 148, 0.08);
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
    font-size: $font-size-3xl-rpx;
    font-weight: $font-weight-medium;
  }

  &__empty-desc {
    width: 480rpx;
    margin: $spacing-24 auto $spacing-56;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.6;
  }

  &__join {
    height: 112rpx;
    padding: 0 $spacing-32;
    border-radius: 56rpx;
    background: #dfe8ff;
  }

  &__key {
    width: 34rpx;
    height: 34rpx;
    margin-right: $spacing-20;
  }

  &__input {
    flex: 1;
    height: 112rpx;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__join-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 112rpx;
    margin-top: $spacing-32;
    padding: 0;
    border-radius: 56rpx;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-lg-rpx;
    box-shadow: $shadow-md;
  }

  &__join-btn image {
    width: 28rpx;
    height: 28rpx;
    margin-left: $spacing-12;
  }

  &__links {
    margin-top: $spacing-40;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__invite-link {
    color: $primary;
  }

  &__invite-link image {
    width: 24rpx;
    height: 24rpx;
    margin-right: $spacing-8;
  }

  &__dot {
    margin: 0 $spacing-28;
    color: $text-secondary;
  }

  &__create-link {
    color: $text-secondary;
  }

  &__hero {
    position: relative;
    display: flex;
    align-items: center;
    min-height: 232rpx;
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    box-shadow: $shadow-md;
  }

  &__hero-image {
    width: 140rpx;
    height: 140rpx;
    margin-right: $spacing-40;
    border-radius: $radius-lg;
    background: $surface_container_lowest;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__hero-content {
    flex: 1;
    min-width: 0;
  }

  &__hero-tag {
    padding: $spacing-4 $spacing-20;
    border-radius: $radius-xl;
    background: $surface_container_high;
    color: $on_primary;
    font-size: $font-size-xs-rpx;
  }

  &__hero-title {
    display: block;
    margin-top: $spacing-12;
    color: $on_primary;
    font-size: $font-size-xl-rpx;
    font-weight: $font-weight-bold;
  }

  &__hero-desc {
    display: block;
    margin-top: $spacing-8;
    color: $on_primary;
    font-size: $font-size-sm-rpx;
    opacity: 0.86;
  }

  &__stats {
    margin-top: $spacing-48;
  }

  &__stat {
    width: 47%;
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__stat-num {
    display: block;
    color: $primary;
    font-size: $font-size-lg-rpx;
    text-align: right;
  }

  &__stat-num--green {
    color: $tertiary;
  }

  &__stat-label {
    display: block;
    margin-top: $spacing-24;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__section {
    margin: $spacing-56 0 $spacing-24;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    font-weight: $font-weight-medium;
  }

  &__link {
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__notice,
  &__member {
    display: flex;
    align-items: center;
    margin-bottom: $spacing-24;
    padding: $spacing-24;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__notice-icon,
  &__member-avatar {
    width: 80rpx;
    height: 80rpx;
    margin-right: $spacing-24;
    border-radius: $radius-lg;
    background: $surface_container_lowest;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__notice-content,
  &__member-content {
    flex: 1;
    min-width: 0;
  }

  &__notice-title,
  &__member-name {
    display: block;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__notice-desc,
  &__member-desc {
    display: block;
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__notice-time,
  &__member-action {
    margin-left: $spacing-16;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }
}
</style>
