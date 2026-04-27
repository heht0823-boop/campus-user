<template>
  <view class="page-container eval-detail">
    <view class="page-header">
      <AppHeader title="评教详情" show-back>
        <template #right>
          <text class="eval-detail__more">...</text>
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
              <image v-if="detail.teacherAvatar" :src="detail.teacherAvatar" mode="aspectFill" />
              <view v-else class="eval-detail__teacher-avatar flex-center">{{ detail.teacherName.slice(0, 1) || "师" }}</view>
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
          <view class="eval-detail__answers flex-wrap">
            <text
              v-for="item in scoreOptions"
              :key="item.value"
              :class="{ 'eval-detail__answer--active': formScore === item.value }"
              @tap="formScore = item.value"
            >
              {{ item.text }}
            </text>
          </view>
        </view>

        <view class="eval-detail__question">
          <text class="eval-detail__num">02</text>
          <text class="eval-detail__question-title">您对本课程的评价反馈</text>
          <textarea
            class="eval-detail__textarea"
            v-model="formContent"
            :disabled="detail.evaluationStatus === 1"
            placeholder="暂无评价内容"
          />
        </view>

        <button class="eval-detail__submit" :disabled="detail.evaluationStatus === 1" @tap="submitEvaluation">
          {{ detail.evaluationStatus === 1 ? "已完成评价" : "提交评价" }}
        </button>
      </template>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useEducationStore } from "@/store/education";

const educationStore = useEducationStore();
let courseId = "";
const detail = computed(() => educationStore.evaluationDetail);
const formScore = ref(5);
const formContent = ref("");
const scoreOptions = [
  { text: "极好", value: 5 },
  { text: "良好", value: 4 },
  { text: "一般", value: 3 },
  { text: "不足", value: 2 },
];

async function loadDetail() {
  try {
    if (!educationStore.setEvaluationDetail(courseId)) {
      await educationStore.fetchEvaluations({ filterType: "all", page: 1, pageSize: 50 });
      educationStore.setEvaluationDetail(courseId);
    }
    formScore.value = Number(detail.value?.evaluationScore || 5);
    formContent.value = detail.value?.evaluationContent || "";
  } catch (error) {}
}

async function submitEvaluation() {
  try {
    await educationStore.submitEvaluation(courseId, { score: formScore.value, content: formContent.value });
    uni.showToast({ title: "提交成功", icon: "none" });
    uni.navigateBack({ delta: 1 });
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
    padding: $spacing-16 $spacing-32 $spacing-56;
  }

  &__more {
    color: $text-secondary;
    font-size: $font-size-lg-rpx;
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

  &__teacher image,
  &__teacher-avatar {
    width: 56rpx;
    height: 56rpx;
    margin-right: $spacing-16;
    border-radius: $radius-lg;
    background: $surface_container_lowest;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__score {
    width: 96rpx;
    height: 128rpx;
    border-radius: $radius-xl;
    background: $surface_container_low;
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
    color: $surface_container;
    font-size: $font-size-3xl-rpx;
    margin-right: $spacing-20;
  }

  &__question-title {
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    line-height: 1.4;
  }

  &__answers {
    margin-top: $spacing-24;
  }

  &__answers text {
    width: 140rpx;
    height: 72rpx;
    margin-right: $spacing-16;
    margin-bottom: $spacing-16;
    border-radius: $radius-lg;
    background: $surface_container;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 72rpx;
    text-align: center;
  }

  &__answer--active {
    background: $primary !important;
    color: $on_primary !important;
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
