<template>
  <view class="page-container publish-feedback">
    <view class="page-header">
      <AppHeader title="发布反馈" show-back />
    </view>

    <view class="page-body publish-feedback__body">
      <text class="publish-feedback__title">发布反馈</text>
      <text class="publish-feedback__desc">您的建议是校园不断进化的原动力。请告诉我们您的想法。</text>

      <view class="publish-feedback__field">
        <text>反馈标题</text>
        <input v-model="form.title" placeholder="简明扼要地描述问题..." />
      </view>

      <view class="publish-feedback__field">
        <text>反馈内容</text>
        <textarea v-model="form.content" placeholder="请详细描述您遇到的情况或建议..." />
      </view>

      <view class="publish-feedback__photos-head flex-between">
        <text>图片补充（最多3张）</text>
        <text>{{ imagePaths.length }}/3</text>
      </view>
      <view class="publish-feedback__photos">
        <view v-for="index in 3" :key="index" class="publish-feedback__photo" @tap="chooseImages">
          <image v-if="imagePaths[index - 1]" class="publish-feedback__photo-preview" :src="imagePaths[index - 1]" mode="aspectFill" />
          <template v-else-if="index === imagePaths.length + 1">
            <image src="/static/icons/camera.png" mode="aspectFit" />
            <text>添加照片</text>
          </template>
        </view>
      </view>

      <text class="publish-feedback__category-title">反馈类别</text>
      <view class="publish-feedback__categories">
        <text
          v-for="item in categories"
          :key="item"
          :class="{ 'publish-feedback__cat-active': form.feedbackType === item }"
          @tap="form.feedbackType = item"
        >
          {{ item }}
        </text>
      </view>

      <button class="publish-feedback__button" :disabled="isSubmitting" @tap="submit">
        <text>{{ isSubmitting ? "提交中..." : "立即提交反馈" }}</text>
        <image src="/static/icons/export_timetable_right.png" mode="aspectFit" />
      </button>
    </view>
  </view>
</template>

<script setup>
import { reactive, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import { useFeedbackStore } from "@/store/feedback";

const feedbackStore = useFeedbackStore();
const categories = ["设施报修", "校园生活", "教学建议", "其他"];
const imagePaths = ref([]);
const isSubmitting = ref(false);
const form = reactive({
  title: "",
  content: "",
  feedbackType: "设施报修",
});

function chooseImages() {
  const count = 3 - imagePaths.value.length;
  if (count <= 0) {
    uni.showToast({ title: "最多上传 3 张图片", icon: "none" });
    return;
  }
  uni.chooseImage({
    count,
    sizeType: ["compressed"],
    sourceType: ["album", "camera"],
    success(res) {
      imagePaths.value = imagePaths.value.concat(res.tempFilePaths || []).slice(0, 3);
    },
  });
}

async function submit() {
  if (isSubmitting.value) return;
  if (!form.title.trim() || !form.content.trim()) {
    uni.showToast({ title: "请填写反馈标题和内容", icon: "none" });
    return;
  }
  isSubmitting.value = true;
  try {
    await feedbackStore.publish({
      title: form.title.trim(),
      content: form.content.trim(),
      feedbackType: form.feedbackType,
      imageList: imagePaths.value.slice(0, 3),
    });
    uni.showToast({ title: "提交成功", icon: "none" });
    uni.navigateBack({ delta: 1 });
  } catch (error) {
    uni.showToast({ title: "提交失败，请稍后重试", icon: "none" });
  } finally {
    isSubmitting.value = false;
  }
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.publish-feedback {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-32 $spacing-32 $spacing-64;
  }

  &__title {
    display: block;
    color: $text-primary;
    font-size: $font-size-4xl-rpx;
  }

  &__desc {
    display: block;
    margin: $spacing-16 0 $spacing-56;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.7;
  }

  &__field {
    margin-bottom: $spacing-40;
  }

  &__field text,
  &__category-title,
  &__photos-head {
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__field text,
  &__category-title {
    display: block;
    margin-bottom: $spacing-16;
  }

  &__field input,
  &__field textarea {
    width: 100%;
    border-radius: $radius-xl;
    background: #dce7ff;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
    box-sizing: border-box;
  }

  &__field input {
    height: 96rpx;
    padding: 0 $spacing-32;
  }

  &__field textarea {
    height: 300rpx;
    padding: $spacing-32;
    line-height: 1.6;
  }

  &__photos-head {
    margin: $spacing-40 0 $spacing-16;
  }

  &__photos-head text:last-child {
    padding: $spacing-6 $spacing-16;
    border-radius: $radius-xl;
    background: #dfe8ff;
    color: $text-secondary;
  }

  &__photos {
    display: flex;
    gap: $spacing-8;
    margin-bottom: $spacing-48;
  }

  &__photo {
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 168rpx;
    border: 2rpx dashed #b5c8ee;
    border-radius: $radius-lg;
    background: #dce7ff;
    color: $primary;
    font-size: $font-size-xs-rpx;
    overflow: hidden;
  }

  &__photo image {
    width: 42rpx;
    height: 42rpx;
    margin-bottom: $spacing-8;
  }

  &__photo-preview {
    width: 100% !important;
    height: 100% !important;
    margin-bottom: 0 !important;
  }

  &__categories {
    display: flex;
    gap: $spacing-20;
    flex-wrap: wrap;
  }

  &__categories text {
    min-width: 112rpx;
    padding: $spacing-16 $spacing-24;
    border-radius: $radius-xl;
    background: #dfe8ff;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    text-align: center;
  }

  &__cat-active {
    background: $primary !important;
    color: $on_primary !important;
    box-shadow: 0 14rpx 28rpx rgba(0, 103, 182, 0.18);
  }

  &__button {
    height: 104rpx;
    margin-top: $spacing-80;
    border-radius: 52rpx;
    background: linear-gradient(135deg, #0870b7, #63aefe);
    color: $on_primary;
    font-size: $font-size-lg-rpx;
    box-shadow: 0 18rpx 40rpx rgba(0, 103, 182, 0.22);
  }

  &__button image {
    width: 32rpx;
    height: 32rpx;
    margin-left: $spacing-12;
    filter: brightness(0) invert(1);
  }
}
</style>
