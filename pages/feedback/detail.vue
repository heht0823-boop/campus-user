<template>
  <view class="page-container feedback-detail">
    <view class="page-header">
      <AppHeader title="反馈详情" show-back />
    </view>

    <view class="page-body feedback-detail__body">
      <StateBlock
        v-if="(feedbackStore.isLoading && !detail) || feedbackStore.error || !detail"
        :loading="feedbackStore.isLoading"
        :error="feedbackStore.error"
        :empty="!feedbackStore.isLoading && !detail"
        empty-text="未找到反馈详情"
        @retry="loadDetail"
      />

      <template v-else>
        <view class="feedback-detail__card">
          <view class="feedback-detail__head flex-between">
            <text class="feedback-detail__title">{{ detail.title }}</text>
            <text class="feedback-detail__status" :class="{ 'feedback-detail__status--pending': !isReplied }">{{ statusText }}</text>
          </view>
          <view class="feedback-detail__time flex-start">
            <image src="/static/icons/timer.png" mode="aspectFit" />
            <text>{{ formatTime(detail.createTime) }}</text>
          </view>
          <text class="feedback-detail__content">{{ detail.content }}</text>
          <image v-if="firstImage" class="feedback-detail__image" :src="firstImage" mode="aspectFill" />
        </view>

        <view class="feedback-detail__section flex-start">
          <view></view>
          <text>官方回复</text>
        </view>

        <view v-if="detail.handleContent" class="feedback-detail__reply">
          <view class="feedback-detail__reply-head flex-start">
            <view class="feedback-detail__avatar flex-center">
              <image src="/static/icons/feedback_sure.png" mode="aspectFit" />
            </view>
            <view>
              <text>{{ detail.handleDepartment || "物业管理中心" }}</text>
              <text>CAMPUS INFRASTRUCTURE DEPT.</text>
            </view>
          </view>
          <text class="feedback-detail__reply-content">{{ detail.handleContent }}</text>
          <view class="feedback-detail__reply-footer flex-between">
            <text>回复时间：{{ formatTime(detail.handleTime) }}</text>
            <view class="flex-start">
              <image src="/static/icons/feedback_sure.png" mode="aspectFit" />
              <text>已核实</text>
            </view>
          </view>
        </view>

        <view v-if="canEvaluate || currentSatisfaction" class="feedback-detail__satisfaction">
          <text>您对本次处理满意吗?</text>
          <view class="feedback-detail__smiles flex-center">
            <button :disabled="Boolean(currentSatisfaction)" :class="{ 'feedback-detail__smile-active': currentSatisfaction === 5 }" @tap="submit(5)">
              <image src="/static/icons/smile_green.png" mode="aspectFit" />
            </button>
            <button :disabled="Boolean(currentSatisfaction)" :class="{ 'feedback-detail__smile-active': currentSatisfaction === 3 }" @tap="submit(3)">
              <image src="/static/icons/smile_blue.png" mode="aspectFit" />
            </button>
            <button :disabled="Boolean(currentSatisfaction)" :class="{ 'feedback-detail__smile-active': currentSatisfaction === 1 }" @tap="submit(1)">
              <image src="/static/icons/smile_red.png" mode="aspectFit" />
            </button>
          </view>
        </view>
      </template>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useFeedbackStore } from "@/store/feedback";

const feedbackStore = useFeedbackStore();
let id = "";
const detail = computed(() => feedbackStore.detail);
const firstImage = computed(() => (Array.isArray(detail.value?.imageList) ? detail.value.imageList[0] || "" : ""));
const isReplied = computed(() => [2, 3].includes(Number(detail.value?.status)) && Boolean(detail.value?.handleContent));
const canEvaluate = computed(() => isReplied.value && !detail.value?.satisfaction);
const statusText = computed(() => ({ 0: "待处理", 1: "处理中", 2: "已解决", 3: "已关闭" })[Number(detail.value?.status)] || "未知状态");
const currentSatisfaction = computed(() => Number(detail.value?.satisfaction || 0));
const isSubmitting = ref(false);

async function loadDetail() {
  if (!id) return;
  try {
    await feedbackStore.fetchDetail(id);
  } catch (error) {}
}

async function submit(value) {
  if (isSubmitting.value) return;
  isSubmitting.value = true;
  try {
    await feedbackStore.submitSatisfaction(id, value);
    uni.showToast({ title: "感谢评价", icon: "none" });
  } catch (error) {
    uni.showToast({ title: "评价失败，请稍后重试", icon: "none" });
  } finally {
    isSubmitting.value = false;
  }
}

function formatTime(value) {
  return value ? String(value).replace("T", " ").slice(0, 16) : "";
}

onLoad((options) => {
  id = options?.id || "";
});

onMounted(loadDetail);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.feedback-detail {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-32 $spacing-32 $spacing-64;
  }

  &__card,
  &__reply,
  &__satisfaction {
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 18rpx 48rpx rgba(16, 42, 86, 0.08);
  }

  &__title {
    flex: 1;
    min-width: 0;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    line-height: 1.45;
  }

  &__status {
    flex-shrink: 0;
    margin-left: $spacing-20;
    padding: $spacing-8 $spacing-20;
    border-radius: $radius-xl;
    background: #7bf151;
    color: $tertiary;
    font-size: $font-size-xs-rpx;
  }

  &__status--pending {
    background: #d9e2ff;
    color: $text-secondary;
  }

  &__time {
    margin-top: $spacing-16;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__time image {
    width: 28rpx;
    height: 28rpx;
    margin-right: $spacing-10;
  }

  &__content {
    display: block;
    margin-top: $spacing-28;
    padding: $spacing-28;
    border-radius: $radius-lg;
    background: $surface_container_low;
    color: $text-secondary;
    font-size: $font-size-base-rpx;
    line-height: 1.8;
  }

  &__image {
    width: 100%;
    height: 260rpx;
    margin-top: $spacing-28;
    border-radius: $radius-lg;
    background: $surface_container;
  }

  &__section {
    margin: $spacing-48 0 $spacing-24;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__section view {
    width: 68rpx;
    height: 2rpx;
    margin-right: $spacing-24;
    background: $primary;
  }

  &__reply {
    border-left: 6rpx solid $tertiary;
  }

  &__avatar {
    width: 76rpx;
    height: 76rpx;
    margin-right: $spacing-20;
    border-radius: $radius-full;
    background: $surface_container_low;
  }

  &__avatar image {
    width: 42rpx;
    height: 42rpx;
  }

  &__reply-head text:first-child {
    display: block;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__reply-head text:last-child {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__reply-content {
    display: block;
    margin-top: $spacing-32;
    color: $text-secondary;
    font-size: $font-size-base-rpx;
    line-height: 1.8;
  }

  &__reply-footer {
    margin-top: $spacing-32;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__reply-footer image {
    width: 26rpx;
    height: 26rpx;
    margin-right: $spacing-8;
  }

  &__reply-footer view {
    color: $tertiary;
  }

  &__satisfaction {
    margin-top: $spacing-48;
    background: $surface_container_low;
    text-align: center;
  }

  &__satisfaction > text {
    color: $primary;
    font-size: $font-size-base-rpx;
  }

  &__smiles {
    margin-top: $spacing-28;
  }

  &__smiles button {
    width: 72rpx;
    height: 72rpx;
    margin: 0 $spacing-16;
    border-radius: $radius-full;
    background: $surface_container_lowest;
    box-shadow: $shadow-sm;
  }

  &__smiles image {
    width: 42rpx;
    height: 42rpx;
  }

  &__smile-active {
    box-shadow: 0 0 0 4rpx rgba(47, 107, 255, 0.16), $shadow-sm !important;
  }
}
</style>
