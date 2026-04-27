<template>
  <view class="page-container eval-detail">
    <view class="page-header">
      <AppHeader title="评教详情" show-back>
        <template #right>
          <image class="eval-detail__avatar" src="http://default.png" mode="aspectFill" />
        </template>
      </AppHeader>
    </view>

    <view class="page-body eval-detail__body">
      <StateBlock
        v-if="educationStore.isLoading || educationStore.error || !detail"
        :loading="educationStore.isLoading"
        :error="educationStore.error"
        :empty="!educationStore.isLoading && !detail"
        empty-text="未找到评教课程"
        @retry="loadDetail"
      />

      <template v-else>
        <view class="eval-detail__hero flex-between">
          <view>
            <text class="eval-detail__term">评价学期：{{ detail.semester }}</text>
            <text class="eval-detail__title">{{ detail.name }}</text>
            <view class="eval-detail__teacher flex-start">
              <image :src="detail.teacherAvatar" mode="aspectFill" />
              <text>{{ detail.teacherName }}</text>
            </view>
          </view>
          <view class="eval-detail__score flex-col-center">
            <text>{{ detail.evaluationScore || "-" }}</text>
            <text>均分</text>
          </view>
        </view>

        <view class="eval-detail__question">
          <text class="eval-detail__num">01</text>
          <text class="eval-detail__question-title">课程目标和学习成果在开始时是否清晰传达？</text>
          <text class="eval-detail__answer">{{ scoreText }}</text>
        </view>

        <view class="eval-detail__question">
          <text class="eval-detail__num">02</text>
          <text class="eval-detail__question-title">您对本课程的评价反馈</text>
          <textarea
            class="eval-detail__textarea"
            :value="detail.evaluationContent"
            disabled
            placeholder="暂无评价内容"
          />
        </view>

        <button class="eval-detail__submit" disabled>提交评价</button>
      </template>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useEducationStore } from "@/store/education";

const educationStore = useEducationStore();
let courseId = "";
const detail = computed(() => educationStore.evaluationDetail);
const scoreText = computed(() => {
  const score = Number(detail.value?.evaluationScore || 0);
  if (!score) return "暂无评分";
  if (score >= 5) return "极好";
  if (score >= 4) return "良好";
  if (score >= 3) return "一般";
  return "不足";
});

async function loadDetail() {
  try {
    if (!educationStore.setEvaluationDetail(courseId)) {
      await educationStore.fetchEvaluations({ filterType: "all", page: 1, pageSize: 50 });
      educationStore.setEvaluationDetail(courseId);
    }
  } catch (error) {}
}

onLoad((options) => {
  courseId = options?.id || "";
});

onMounted(loadDetail);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.eval-detail {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-32 $spacing-40;
  }

  &__avatar {
    width: 64rpx;
    height: 64rpx;
    border-radius: $radius-full;
  }

  &__hero {
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
  }

  &__term {
    display: block;
    opacity: 0.72;
    font-size: $font-size-xs-rpx;
  }

  &__title {
    display: block;
    margin-top: $spacing-16;
    font-size: $font-size-xl-rpx;
  }

  &__teacher {
    margin-top: $spacing-20;
  }

  &__teacher image {
    width: 56rpx;
    height: 56rpx;
    margin-right: $spacing-16;
    border-radius: $radius-lg;
  }

  &__score {
    width: 96rpx;
    height: 128rpx;
    border-radius: $radius-xl;
    background: rgba(255, 255, 255, 0.18);
  }

  &__score text:first-child {
    font-size: $font-size-2xl-rpx;
  }

  &__score text:last-child {
    font-size: $font-size-xs-rpx;
    opacity: 0.7;
  }

  &__question {
    margin-top: $spacing-48;
  }

  &__num {
    color: rgba(0, 93, 167, 0.18);
    font-size: $font-size-3xl-rpx;
    margin-right: $spacing-20;
  }

  &__question-title {
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    line-height: 1.4;
  }

  &__answer {
    display: block;
    width: 140rpx;
    height: 72rpx;
    margin-top: $spacing-24;
    border-radius: $radius-lg;
    background: $primary;
    color: $on_primary;
    font-size: $font-size-sm-rpx;
    line-height: 72rpx;
    text-align: center;
  }

  &__textarea {
    width: 100%;
    min-height: 220rpx;
    margin-top: $spacing-24;
    padding: $spacing-32;
    border-radius: $radius-xl;
    background: $surface_container_low;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__submit {
    height: 104rpx;
    margin-top: $spacing-96;
    border-radius: 52rpx;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-base-rpx;
    opacity: 0.65;
  }
}
</style>
