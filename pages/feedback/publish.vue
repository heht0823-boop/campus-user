<template>
  <view class="feedback-publish-page">
    <!-- 标题卡片 -->
    <view class="feedback-publish-page__card">
      <text class="feedback-publish-page__label">反馈标题</text>
      <input
        v-model="form.title"
        class="feedback-publish-page__input"
        placeholder="请输入反馈标题（1-20字）"
      />
    </view>

    <!-- 内容卡片 -->
    <view class="feedback-publish-page__card">
      <text class="feedback-publish-page__label">反馈内容</text>
      <textarea
        v-model="form.content"
        class="feedback-publish-page__textarea"
        placeholder="请详细描述问题或建议，我们会尽快处理"
      ></textarea>
    </view>

    <!-- 图片上传 -->
    <view class="feedback-publish-page__card">
      <text class="feedback-publish-page__label">上传图片（选填）</text>
      <view class="feedback-publish-page__upload-area">
        <!-- 已上传的图片 -->
        <view
          v-for="(img, index) in form.images"
          :key="index"
          class="feedback-publish-page__image-item"
        >
          <image :src="img" class="feedback-publish-page__uploaded-img"></image>
          <view
            class="feedback-publish-page__delete-btn"
            @click="removeImage(index)"
            >×</view
          >
        </view>
        <!-- 上传按钮 -->
        <view
          v-if="form.images.length < 3"
          class="feedback-publish-page__upload-btn"
          @click="chooseImage"
        >
          <image
            class="feedback-publish-page__upload-icon"
            src="/static/icons/addDark.png"
            mode="aspectFit"
          ></image>
        </view>
      </view>
      <text class="feedback-publish-page__upload-hint"
        >最多上传3张，支持jpg/png格式</text
      >
    </view>

    <!-- 提交按钮 -->
    <view class="feedback-publish-page__action">
      <view
        class="feedback-publish-page__btn"
        @click="submitFeedback"
        :disabled="feedbackStore.isLoading"
      >
        {{ feedbackStore.isLoading ? "提交中..." : "确认提交" }}
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from "vue";
import { useFeedbackStore } from "@/store/feedback";

// 表单数据
const form = ref({
  title: "",
  content: "",
  images: [], // 图片数组
});

// 反馈 store
const feedbackStore = useFeedbackStore();

// 选择图片
const chooseImage = () => {
  uni.chooseImage({
    count: 3 - form.value.images.length,
    success: async (res) => {
      uni.showLoading({ title: "上传中..." });
      try {
        // 模拟图片上传，实际项目中应该调用 uploadImages 函数
        // const urls = await uploadImages(res.tempFilePaths);
        // 暂时使用本地路径作为示例
        form.value.images.push(...res.tempFilePaths);
      } catch (e) {
        uni.showToast({ title: "上传失败", icon: "none" });
      } finally {
        uni.hideLoading();
      }
    },
  });
};

// 删除图片
const removeImage = (index) => {
  form.value.images.splice(index, 1);
};

// 提交反馈
const submitFeedback = async () => {
  if (!form.value.title.trim()) {
    return uni.showToast({ title: "请输入反馈标题", icon: "none" });
  }
  if (!form.value.content.trim()) {
    return uni.showToast({ title: "请输入反馈内容", icon: "none" });
  }

  try {
    await feedbackStore.create({
      title: form.value.title,
      content: form.value.content,
      images: form.value.images,
    });
    uni.showToast({ title: "提交成功" });
    uni.navigateBack();
  } catch (error) {
    console.error("提交反馈失败:", error);
    uni.showToast({ title: "提交失败", icon: "none" });
  }
};
</script>

<style scoped lang="scss">
@import "@/styles/variables.scss";

.feedback-publish-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding: $spacing-24;
  padding-bottom: 96rpx;

  &__card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    padding: $spacing-24;
    margin-bottom: $spacing-20;
  }

  &__label {
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    color: $text-primary;
    margin-bottom: $spacing-20;
    display: block;
  }

  &__input {
    width: 100%;
    padding: $spacing-16;
    border: $border-width solid $border-light;
    border-radius: $border-radius-md;
    font-size: $font-size-base;
    color: $text-primary;
    background-color: $bg-white;
    height: 80rpx;
    line-height: 48rpx;
    box-sizing: border-box;

    &::placeholder {
      color: $text-placeholder;
    }
  }

  &__textarea {
    width: 100%;
    min-height: 300rpx;
    padding: $spacing-16;
    border: $border-width solid $border-light;
    border-radius: $border-radius-md;
    font-size: $font-size-base;
    color: $text-primary;
    background-color: $bg-white;
    resize: none;
    line-height: $line-height;
    box-sizing: border-box;

    &::placeholder {
      color: $text-placeholder;
    }
  }

  &__upload-area {
    display: flex;
    flex-wrap: wrap;
    gap: $spacing-16;
    margin-top: $spacing-20;
  }

  &__upload-btn {
    width: 120rpx;
    height: 120rpx;
    border: $border-width dashed $border-light;
    border-radius: $border-radius-md;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: $bg-gray;

    &:active {
      opacity: 0.8;
    }
  }

  &__upload-icon {
    width: 48rpx;
    height: 48rpx;
  }

  &__image-item {
    position: relative;
    width: 120rpx;
    height: 120rpx;
    border-radius: $border-radius-md;
    overflow: hidden;
  }

  &__uploaded-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__delete-btn {
    position: absolute;
    top: 4rpx;
    right: 4rpx;
    width: 32rpx;
    height: 32rpx;
    background-color: rgba(0, 0, 0, 0.6);
    color: $text-white;
    border-radius: $border-radius-xl;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24rpx;
    font-weight: bold;

    &:active {
      background-color: rgba(0, 0, 0, 0.8);
    }
  }

  &__upload-hint {
    font-size: $font-size-xs;
    color: $text-tip;
    margin-top: $spacing-20;
    display: block;
  }

  &__action {
    padding: $spacing-32 0;
  }

  &__btn {
    background-color: $primary;
    color: $text-white;
    border-radius: $border-radius-lg;
    padding: $spacing-20;
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    text-align: center;
    transition: $transition-base;

    &:active {
      opacity: 0.9;
    }

    &:disabled {
      opacity: 0.6;
    }
  }
}
</style>
