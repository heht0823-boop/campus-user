<template>
  <view class="">
    <!-- 保存操作栏 -->
    <view class="">
      <view
        class=""
        @click="saveSettings"
      >
        <text class="">保存</text>
      </view>
    </view>

    <!-- 内容区域 -->
    <view class="">
      <view v-if="isLoading" class="">
        <text>加载中...</text>
      </view>

      <view v-else class="">
        <!-- 评论通知 -->
        <view class="">
          <view class="">
            <text class=""
              >评论通知</text
            >
            <text class=""
              >当有新评论时通知我</text
            >
          </view>
          <view class="">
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
        <view class="">
          <view class="">
            <text class=""
              >点赞通知</text
            >
            <text class=""
              >当有新点赞时通知我</text
            >
          </view>
          <view class="">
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
        <view class="">
          <view class="">
            <text class=""
              >跑腿通知</text
            >
            <text class=""
              >当跑腿订单状态变化时通知我</text
            >
          </view>
          <view class="">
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
        <view class="">
          <view class="">
            <text class=""
              >二手交易通知</text
            >
            <text class=""
              >当二手交易有新消息时通知我</text
            >
          </view>
          <view class="">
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
        <view class="">
          <view class="">
            <text class=""
              >系统通知</text
            >
            <text class=""
              >接收系统重要通知</text
            >
          </view>
          <view class="">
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

// 从store获取数据
const { isLoading } = messageStore;
</script>

<style scoped>

@import "@/styles/variables.scss";

  min-height: 100vh;
  background-color: $bg-page;

  /* 保存操作栏 */
  &__action-bar {
    display: flex;
    justify-content: flex-end;
    padding: $spacing-16 $spacing-24;
    background-color: $bg-white;
    border-bottom: $border-width solid $border-light;
    position: sticky;
    top: 0;
    z-index: 10;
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
