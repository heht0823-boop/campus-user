<template>
  <view class="notification-settings-page">
    <!-- 顶部导航栏 -->
    <view class="notification-settings-page__header">
      <view class="notification-settings-page__back" @click="goBack">
        <image
          src="/static/icons/arrow-left.png"
          class="notification-settings-page__back-icon"
        ></image>
      </view>
      <text class="notification-settings-page__title">消息通知设置</text>
      <view
        class="notification-settings-page__header-right"
        @click="saveSettings"
      >
        <text class="notification-settings-page__save">保存</text>
      </view>
    </view>

    <!-- 内容区域 -->
    <view class="notification-settings-page__content">
      <view v-if="isLoading" class="notification-settings-page__loading">
        <text>加载中...</text>
      </view>

      <view v-else class="notification-settings-page__settings">
        <!-- 评论通知 -->
        <view class="notification-settings-page__setting-item">
          <view class="notification-settings-page__setting-info">
            <text class="notification-settings-page__setting-title"
              >评论通知</text
            >
            <text class="notification-settings-page__setting-desc"
              >当有新评论时通知我</text
            >
          </view>
          <view class="notification-settings-page__setting-switch">
            <switch
              :checked="settings.comment"
              active-color="$primary"
              @change="
                (e) => {
                  settings.comment = e.detail.value;
                  handleChange();
                }
              "
            />
          </view>
        </view>

        <!-- 点赞通知 -->
        <view class="notification-settings-page__setting-item">
          <view class="notification-settings-page__setting-info">
            <text class="notification-settings-page__setting-title"
              >点赞通知</text
            >
            <text class="notification-settings-page__setting-desc"
              >当有新点赞时通知我</text
            >
          </view>
          <view class="notification-settings-page__setting-switch">
            <switch
              :checked="settings.like"
              active-color="$primary"
              @change="
                (e) => {
                  settings.like = e.detail.value;
                  handleChange();
                }
              "
            />
          </view>
        </view>

        <!-- 跑腿通知 -->
        <view class="notification-settings-page__setting-item">
          <view class="notification-settings-page__setting-info">
            <text class="notification-settings-page__setting-title"
              >跑腿通知</text
            >
            <text class="notification-settings-page__setting-desc"
              >当跑腿订单状态变化时通知我</text
            >
          </view>
          <view class="notification-settings-page__setting-switch">
            <switch
              :checked="settings.errand"
              active-color="$primary"
              @change="
                (e) => {
                  settings.errand = e.detail.value;
                  handleChange();
                }
              "
            />
          </view>
        </view>

        <!-- 二手交易通知 -->
        <view class="notification-settings-page__setting-item">
          <view class="notification-settings-page__setting-info">
            <text class="notification-settings-page__setting-title"
              >二手交易通知</text
            >
            <text class="notification-settings-page__setting-desc"
              >当二手交易有新消息时通知我</text
            >
          </view>
          <view class="notification-settings-page__setting-switch">
            <switch
              :checked="settings.secondhand"
              active-color="$primary"
              @change="
                (e) => {
                  settings.secondhand = e.detail.value;
                  handleChange();
                }
              "
            />
          </view>
        </view>

        <!-- 系统通知 -->
        <view class="notification-settings-page__setting-item">
          <view class="notification-settings-page__setting-info">
            <text class="notification-settings-page__setting-title"
              >系统通知</text
            >
            <text class="notification-settings-page__setting-desc"
              >接收系统重要通知</text
            >
          </view>
          <view class="notification-settings-page__setting-switch">
            <switch
              :checked="settings.system"
              active-color="$primary"
              @change="
                (e) => {
                  settings.system = e.detail.value;
                  handleChange();
                }
              "
            />
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, reactive } from "vue";
import { useMessageStore } from "@/store/message";

const messageStore = useMessageStore();

// 本地设置数据
const settings = reactive({
  comment: true,
  like: true,
  errand: true,
  secondhand: true,
  system: true,
});

// 页面加载时获取通知设置
onMounted(async () => {
  await fetchSettings();
});

// 获取通知设置
const fetchSettings = async () => {
  try {
    await messageStore.fetchNotificationSettings();
    if (messageStore.notificationSettings) {
      Object.assign(settings, messageStore.notificationSettings);
    }
  } catch (error) {
    console.error("获取通知设置失败:", error);
  }
};

// 处理设置变更
const handleChange = () => {
  // 可以在这里添加实时保存逻辑
};

// 保存设置
const saveSettings = async () => {
  uni.showLoading({ title: "保存中..." });
  try {
    await messageStore.updateSettings(settings);
    uni.showToast({
      title: "保存成功",
      icon: "success",
    });
  } catch (error) {
    uni.showToast({
      title: "保存失败",
      icon: "none",
    });
  } finally {
    uni.hideLoading();
  }
};

// 返回上一页
const goBack = () => {
  uni.navigateBack();
};

// 从store获取数据
const { isLoading } = messageStore;
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.notification-settings-page {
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
    padding: $spacing-16;
  }

  /* 加载中 */
  &__loading {
    padding: $spacing-64 0;
    text-align: center;
    color: $text-secondary;
  }

  /* 设置列表 */
  &__settings {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    overflow: hidden;
    box-shadow: $shadow-sm;
  }

  /* 设置项 */
  &__setting-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: $spacing-24;
    border-bottom: $border-width solid $border-light;

    &:last-child {
      border-bottom: none;
    }
  }

  &__setting-info {
    flex: 1;
    margin-right: $spacing-24;
  }

  &__setting-title {
    font-size: $font-size-base;
    color: $text-primary;
    margin-bottom: $spacing-4;
  }

  &__setting-desc {
    font-size: $font-size-sm;
    color: $text-secondary;
  }

  &__setting-switch {
    display: flex;
    align-items: center;
  }
}
</style>
