<template>
  <view class="class-page">
    <!-- 顶部导航栏 -->
    <view class="class-page__header">
      <view class="class-page__back" @click="goBack">
        <image
          src="/static/icons/arrow-left.png"
          class="class-page__back-icon"
        ></image>
      </view>
      <text class="class-page__title">班级主页</text>
      <view class="class-page__header-right" @click="showJoinClassDialog">
        <text class="class-page__join">加入班级</text>
      </view>
    </view>

    <!-- 班级信息 -->
    <view v-if="classInfo" class="class-page__class-info">
      <view class="class-page__class-header">
        <view class="class-page__class-avatar">
          <text class="class-page__class-avatar-text">{{
            classInfo.class_name?.charAt(0) || "班"
          }}</text>
        </view>
        <view class="class-page__class-details">
          <text class="class-page__class-name">{{
            classInfo.class_name || "未命名班级"
          }}</text>
          <text class="class-page__class-code"
            >班级码: {{ classInfo.class_code || "无" }}</text
          >
        </view>
      </view>
      <view class="class-page__class-stats">
        <view class="class-page__stat-item">
          <text class="class-page__stat-number">{{
            classInfo.member_count || 0
          }}</text>
          <text class="class-page__stat-label">成员</text>
        </view>
        <view class="class-page__stat-divider"></view>
        <view class="class-page__stat-item">
          <text class="class-page__stat-number">{{
            classInfo.announcement_count || 0
          }}</text>
          <text class="class-page__stat-label">公告</text>
        </view>
      </view>
    </view>

    <!-- 未加入班级 -->
    <view v-else class="class-page__no-class">
      <image
        src="/static/icons/class.png"
        class="class-page__no-class-icon"
      ></image>
      <text class="class-page__no-class-text">您还未加入班级</text>
      <view class="class-page__join-btn" @click="showJoinClassDialog">
        <text class="class-page__join-btn-text">立即加入</text>
      </view>
    </view>

    <!-- 班级公告 -->
    <view
      v-if="classInfo && announcements.length > 0"
      class="class-page__section"
    >
      <view class="class-page__section-header">
        <text class="class-page__section-title">班级公告</text>
      </view>
      <view class="class-page__announcement-list">
        <view
          v-for="(announcement, index) in announcements"
          :key="index"
          class="class-page__announcement-item"
        >
          <view class="class-page__announcement-header">
            <text class="class-page__announcement-title">{{
              announcement.title || "无标题"
            }}</text>
            <text class="class-page__announcement-time">{{
              formatTime(announcement.created_at)
            }}</text>
          </view>
          <text class="class-page__announcement-content">{{
            announcement.content || "无内容"
          }}</text>
        </view>
      </view>
    </view>

    <!-- 班级成员 -->
    <view v-if="classInfo && members.length > 0" class="class-page__section">
      <view class="class-page__section-header">
        <text class="class-page__section-title">班级成员</text>
      </view>
      <view class="class-page__member-list">
        <view
          v-for="(member, index) in members"
          :key="index"
          class="class-page__member-item"
        >
          <view class="class-page__member-avatar">
            <image
              :src="member.avatar || '/static/icons/avatar.png'"
              class="class-page__member-avatar-img"
            ></image>
          </view>
          <view class="class-page__member-info">
            <text class="class-page__member-name">{{
              member.name || "未命名"
            }}</text>
            <text class="class-page__member-role">{{
              member.role === "teacher" ? "教师" : "学生"
            }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 加入班级弹窗 -->
    <view
      v-if="joinClassDialog.visible"
      class="class-page__dialog-overlay"
      @click="joinClassDialog.visible = false"
    >
      <view class="class-page__dialog" @click.stop>
        <text class="class-page__dialog-title">加入班级</text>
        <view class="class-page__dialog-content">
          <text class="class-page__dialog-label">请输入班级码</text>
          <input
            class="class-page__dialog-input"
            v-model="joinClassDialog.classCode"
            placeholder="请输入6位班级码"
            maxlength="6"
          />
        </view>
        <view class="class-page__dialog-actions">
          <view
            class="class-page__dialog-btn class-page__dialog-btn--cancel"
            @click="joinClassDialog.visible = false"
          >
            <text class="class-page__dialog-btn-text">取消</text>
          </view>
          <view
            class="class-page__dialog-btn class-page__dialog-btn--confirm"
            @click="joinClass"
          >
            <text
              class="class-page__dialog-btn-text class-page__dialog-btn-text--confirm"
              >确定</text
            >
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useUserStore } from "@/store/user";

const userStore = useUserStore();

// 班级信息
const classInfo = ref(null);
const members = ref([]);
const announcements = ref([]);

// 加入班级弹窗
const joinClassDialog = ref({
  visible: false,
  classCode: "",
});

// 页面加载时获取班级信息
onMounted(async () => {
  await fetchClassInfo();
});

// 获取班级信息
const fetchClassInfo = async () => {
  uni.showLoading({ title: "加载中..." });
  try {
    const info = await userStore.getUserClassInfo();
    if (info) {
      classInfo.value = info;
      // 模拟数据
      members.value = [
        {
          id: 1,
          name: "张老师",
          avatar: "/static/icons/avatar.png",
          role: "teacher",
        },
        {
          id: 2,
          name: "李同学",
          avatar: "/static/icons/avatar.png",
          role: "student",
        },
        {
          id: 3,
          name: "王同学",
          avatar: "/static/icons/avatar.png",
          role: "student",
        },
        {
          id: 4,
          name: "赵同学",
          avatar: "/static/icons/avatar.png",
          role: "student",
        },
      ];
      announcements.value = [
        {
          id: 1,
          title: "关于期中考试",
          content: "期中考试将在下周进行，请同学们做好准备。",
          created_at: new Date().toISOString(),
        },
        {
          id: 2,
          title: "班级活动通知",
          content:
            "本周末将组织班级户外拓展活动，请有意参加的同学在班长处报名。",
          created_at: new Date(Date.now() - 86400000).toISOString(),
        },
      ];
    }
  } catch (error) {
    console.error("获取班级信息失败:", error);
    uni.showToast({ title: "获取班级信息失败", icon: "none" });
  } finally {
    uni.hideLoading();
  }
};

// 格式化时间
const formatTime = (time) => {
  if (!time) return "";
  const date = new Date(time);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

// 显示加入班级弹窗
const showJoinClassDialog = () => {
  joinClassDialog.value.visible = true;
};

// 加入班级
const joinClass = async () => {
  if (!joinClassDialog.value.classCode) {
    uni.showToast({ title: "请输入班级码", icon: "none" });
    return;
  }

  uni.showLoading({ title: "加入中..." });
  try {
    await userStore.userJoinClass({
      class_code: joinClassDialog.value.classCode,
    });
    uni.showToast({ title: "加入成功", icon: "success" });
    joinClassDialog.value.visible = false;
    // 刷新班级信息
    await fetchClassInfo();
  } catch (error) {
    console.error("加入班级失败:", error);
    uni.showToast({ title: "加入失败", icon: "none" });
  } finally {
    uni.hideLoading();
  }
};

// 返回上一页
const goBack = () => {
  uni.navigateBack();
};
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.class-page {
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

  &__join {
    font-size: $font-size-base;
    color: $primary;
    font-weight: $font-weight-medium;
  }

  /* 班级信息 */
  &__class-info {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    margin: $spacing-24;
    box-shadow: $shadow-sm;
    overflow: hidden;
  }

  &__class-header {
    display: flex;
    align-items: center;
    padding: $spacing-32;
    background-color: $primary;
    color: $text-white;
  }

  &__class-avatar {
    width: 120rpx;
    height: 120rpx;
    border-radius: $border-radius-full;
    background-color: rgba(255, 255, 255, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: $spacing-24;
  }

  &__class-avatar-text {
    font-size: $font-size-xl;
    font-weight: $font-weight-bold;
    color: $text-white;
  }

  &__class-details {
    flex: 1;
  }

  &__class-name {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    margin-bottom: $spacing-8;
  }

  &__class-code {
    font-size: $font-size-sm;
    opacity: 0.9;
  }

  &__class-stats {
    display: flex;
    align-items: center;
    padding: $spacing-24;
    border-top: $border-width solid $border-light;
  }

  &__stat-item {
    flex: 1;
    text-align: center;
  }

  &__stat-number {
    font-size: $font-size-xl;
    font-weight: $font-weight-bold;
    color: $text-primary;
    display: block;
  }

  &__stat-label {
    font-size: $font-size-sm;
    color: $text-secondary;
    margin-top: $spacing-4;
    display: block;
  }

  &__stat-divider {
    width: $border-width;
    height: $spacing-48;
    background-color: $border-light;
  }

  /* 未加入班级 */
  &__no-class {
    padding: $spacing-96 $spacing-24;
    text-align: center;
  }

  &__no-class-icon {
    width: 160rpx;
    height: 160rpx;
    margin-bottom: $spacing-32;
    opacity: 0.5;
  }

  &__no-class-text {
    font-size: $font-size-base;
    color: $text-secondary;
    margin-bottom: $spacing-32;
  }

  &__join-btn {
    background-color: $primary;
    border-radius: $border-radius-lg;
    padding: $spacing-20 $spacing-48;
    display: inline-block;
  }

  &__join-btn-text {
    font-size: $font-size-base;
    color: $text-white;
    font-weight: $font-weight-medium;
  }

  /* 区块 */
  &__section {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    margin: $spacing-24;
    box-shadow: $shadow-sm;
    overflow: hidden;
  }

  &__section-header {
    padding: $spacing-24;
    border-bottom: $border-width solid $border-light;
  }

  &__section-title {
    font-size: $font-size-base;
    font-weight: $font-weight-bold;
    color: $text-primary;
  }

  /* 公告列表 */
  &__announcement-list {
    padding: $spacing-16;
  }

  &__announcement-item {
    padding: $spacing-20;
    border-bottom: $border-width solid $border-light;

    &:last-child {
      border-bottom: none;
    }
  }

  &__announcement-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-12;
  }

  &__announcement-title {
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    color: $text-primary;
    flex: 1;
  }

  &__announcement-time {
    font-size: $font-size-xs;
    color: $text-placeholder;
    margin-left: $spacing-16;
  }

  &__announcement-content {
    font-size: $font-size-sm;
    color: $text-secondary;
    line-height: $line-height;
  }

  /* 成员列表 */
  &__member-list {
    padding: $spacing-16;
  }

  &__member-item {
    display: flex;
    align-items: center;
    padding: $spacing-20;
    border-bottom: $border-width solid $border-light;

    &:last-child {
      border-bottom: none;
    }
  }

  &__member-avatar {
    width: 80rpx;
    height: 80rpx;
    border-radius: $border-radius-full;
    overflow: hidden;
    margin-right: $spacing-20;
  }

  &__member-avatar-img {
    width: 100%;
    height: 100%;
  }

  &__member-info {
    flex: 1;
  }

  &__member-name {
    font-size: $font-size-base;
    color: $text-primary;
    margin-bottom: $spacing-4;
  }

  &__member-role {
    font-size: $font-size-xs;
    color: $text-placeholder;
  }

  /* 加入班级弹窗 */
  &__dialog-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
  }

  &__dialog {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    width: 80%;
    max-width: 500rpx;
    padding: $spacing-32;
  }

  &__dialog-title {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
    text-align: center;
    margin-bottom: $spacing-32;
  }

  &__dialog-content {
    margin-bottom: $spacing-32;
  }

  &__dialog-label {
    font-size: $font-size-base;
    color: $text-secondary;
    display: block;
    margin-bottom: $spacing-16;
  }

  &__dialog-input {
    width: 100%;
    padding: $spacing-16;
    border: $border-width solid $border-light;
    border-radius: $border-radius-md;
    font-size: $font-size-base;
    color: $text-primary;
    box-sizing: border-box;
  }

  &__dialog-actions {
    display: flex;
    gap: $spacing-16;
  }

  &__dialog-btn {
    flex: 1;
    padding: $spacing-16;
    border-radius: $border-radius-md;
    text-align: center;
    transition: $transition-base;

    &--cancel {
      background-color: $bg-light;
    }

    &--confirm {
      background-color: $primary;
    }
  }

  &__dialog-btn-text {
    font-size: $font-size-base;
    color: $text-primary;

    &--confirm {
      color: $text-white;
    }
  }
}
</style>
