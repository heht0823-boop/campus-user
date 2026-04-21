<template>
  <view class="">
    <!-- 公告标题 -->
    <view class="">
      <text class="">{{ detail.title }}</text>
      <view class="">
        <text class=""
          >发布时间：{{ detail.time }}</text
        >
      </view>
    </view>

    <!-- 公告内容 -->
    <view class="">
      <text class="">{{
        detail.content
      }}</text>
    </view>

    <!-- 附件（如果有） -->
    <view
      class=""
      v-if="detail.attachments?.length > 0"
    >
      <text class="">附件</text>
      <view class=""></view>
      <view
        v-for="(item, index) in detail.attachments"
        :key="index"
        class=""
      >
        <image
          src="/static/icons/file.png"
          class=""
        ></image>
        <text class="">{{
          item.name
        }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import { useEduStore } from "@/store/edu";

const eduStore = useEduStore();

// 页面加载时获取参数
onLoad((options) => {
  const { id } = options;
  if (id) {
    fetchDetail(id);
  }
});

// 计算属性获取详情数据
const detail = computed(() => {
  const data = eduStore.noticeDetail;
  if (!data) {
    return {
      id: "",
      title: "加载中...",
      content: "",
      time: "",
      attachments: [],
    };
  }
  return {
    id: data.id || "",
    title: data.title || "加载中...",
    content: data.content || "",
    time: data.date || "",
    attachments: [],
  };
});

// 获取公告详情
const fetchDetail = async (id) => {
  try {
    await eduStore.fetchNoticeDetail(id);
  } catch (error) {
    console.error("获取公告详情失败:", error);
    uni.showToast({
      title: "获取公告详情失败",
      icon: "none",
    });
  }
};
</script>

<style scoped>

@import "@/styles/variables.scss";

  min-height: 100vh;
  background-color: $bg-page;
  padding: $spacing-20;

  &__card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    padding: $spacing-32;
    margin-bottom: $spacing-20;

    &:last-child {
      margin-bottom: 0;
    }
  }

  &__title {
    font-size: $font-size-xl;
    font-weight: $font-weight-bold;
    color: $text-primary;
    display: block;
  }

  &__time {
    margin-top: $spacing-20;
  }

  &__time-text {
    font-size: $font-size-sm;
    color: $text-secondary;
  }

  &__content {
    font-size: $font-size-base;
    color: $text-primary;
    line-height: 1.8;
    display: block;
  }

  &__section-title {
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    color: $text-primary;
    display: block;
  }

  &__divider {
    height: $border-width;
    background-color: $border-light;
    margin: $spacing-20 0;
  }

  &__attachment-item {
    display: flex;
    align-items: center;
    padding: $spacing-20;
    background-color: $bg-light;
    border-radius: $border-radius-md;
    margin-top: $spacing-20;
  }

  &__file-icon {
    width: 40rpx;
    height: 40rpx;
    flex-shrink: 0;
  }

  &__file-name {
    font-size: $font-size-base;
    color: $text-secondary;
    margin-left: $spacing-20;
    flex: 1;
  }
}

</style>
