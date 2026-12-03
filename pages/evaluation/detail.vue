<template>
  <view class="page-container eval-detail">
    <view class="page-header">
      <AppHeader title="评教详情" show-back>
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
          <view class="eval-detail__course">
            <text class="eval-detail__term">评价学期：{{ detail.semester || "-" }}</text>
            <text class="eval-detail__title ellipsis-2">{{ detail.courseName }}</text>
            <view class="eval-detail__teacher flex-start">
              <image v-if="detail.teacherAvatar" class="eval-detail__teacher-avatar" :src="detail.teacherAvatar" mode="aspectFill" />
              <view v-else class="eval-detail__teacher-avatar flex-center">
                <text>{{ teacherInitial }}</text>
              </view>
              <view class="eval-detail__teacher-copy">
                <text class="eval-detail__teacher-name ellipsis">{{ detail.teacherName || "任课教师" }}</text>
                <text class="eval-detail__teacher-role">{{ teacherRole }}</text>
              </view>
            </view>
          </view>
          <view class="eval-detail__score flex-col-center">
            <text class="eval-detail__score-value">{{ detail.evaluationScore || "-" }}</text>
            <text class="eval-detail__score-label">均分</text>
          </view>
        </view>

        <view class="eval-detail__question">
          <view class="eval-detail__question-head flex-start">
            <text class="eval-detail__num">01</text>
            <text class="eval-detail__question-title">课程目标和学习成果在开始时是否清晰传达?</text>
          </view>
          <view class="eval-detail__answers">
            <view
              v-for="item in scoreOptions"
              :key="`q1-${item.value}`"
              class="eval-detail__answer"
              :class="{ 'eval-detail__answer--active': formScore === item.value }"
              @tap="selectScore('goal', item.value)"
            >
              {{ item.text }}
            </view>
          </view>
        </view>

        <view class="eval-detail__question">
          <view class="eval-detail__question-head flex-start">
            <text class="eval-detail__num">02</text>
            <text class="eval-detail__question-title">讲师展示了深厚的学科知识和对材料的热情?</text>
          </view>
          <view class="eval-detail__answers">
            <view
              v-for="item in scoreOptions"
              :key="`q2-${item.value}`"
              class="eval-detail__answer"
              :class="{ 'eval-detail__answer--active': enthusiasmScore === item.value }"
              @tap="selectScore('enthusiasm', item.value)"
            >
              {{ item.text }}
            </view>
          </view>
        </view>

        <view class="eval-detail__question">
          <view class="eval-detail__question-head flex-start">
            <text class="eval-detail__num">03</text>
            <text class="eval-detail__question-title">为了改善学习体验，您会提供哪些具体的反馈?</text>
          </view>
          <textarea
            class="eval-detail__textarea"
            v-model="formContent"
            :disabled="isReadonly"
            placeholder="在此分享您的想法..."
            placeholder-class="eval-detail__placeholder"
          />
        </view>

        <button class="eval-detail__submit" :class="{ 'eval-detail__submit--disabled': isReadonly }" :disabled="isReadonly" @tap="submitEvaluation">
          {{ isReadonly ? "已完成评价" : "提交评价" }}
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
let semester = "";
const detail = computed(() => educationStore.evaluationDetail);
const formScore = ref(5);
const enthusiasmScore = ref(5);
const formContent = ref("");
const isReadonly = computed(() => detail.value?.evaluationStatus === 1);
const teacherInitial = computed(() => String(detail.value?.teacherName || "师").slice(0, 1));
const teacherRole = computed(() => "任课教师");
const scoreOptions = [
  { text: "极好", value: 5 },
  { text: "良好", value: 4 },
  { text: "一般", value: 3 },
  { text: "不足", value: 2 },
  { text: "很差", value: 1 },
];

async function loadDetail() {
  try {
    if (!educationStore.setEvaluationDetail(courseId, semester)) {
      await educationStore.fetchEvaluations({ filterType: "all", semester, page: 1, pageSize: 50 });
      educationStore.setEvaluationDetail(courseId, semester);
    }
    formScore.value = Number(detail.value?.teachingScore ?? detail.value?.evaluationScore ?? 5);
    enthusiasmScore.value = Number(detail.value?.attitudeScore ?? detail.value?.evaluationScore ?? 5);
    formContent.value = detail.value?.evaluationContent || "";
  } catch (error) {}
}

async function submitEvaluation() {
  try {
    await educationStore.submitEvaluation(courseId, {
      evaluationId: detail.value?.evaluationId,
      semester: detail.value?.semester || semester,
      teachingScore: formScore.value,
      attitudeScore: enthusiasmScore.value,
      content: formContent.value,
    });
    uni.showToast({ title: "提交成功", icon: "none" });
    uni.navigateBack({ delta: 1 });
  } catch (error) {}
}

function selectScore(type, value) {
  if (isReadonly.value) return;
  if (type === "enthusiasm") {
    enthusiasmScore.value = value;
    return;
  }
  formScore.value = value;
}

onLoad((options) => {
  courseId = options?.id || "";
  semester = decodeURIComponent(options?.semester || "");
});

onMounted(loadDetail);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.eval-detail {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: 22rpx 40rpx 56rpx;
  }

  &__more {
    color: $text-secondary;
    font-size: 32rpx;
  }

  &__hero {
    align-items: stretch;
    min-height: 182rpx;
    padding: 28rpx 30rpx;
    border-radius: 28rpx;
    background: $gradient-primary;
    color: #ffffff;
    box-shadow: 0 18rpx 42rpx rgba(0, 105, 183, 0.16);
    box-sizing: border-box;
  }

  &__course {
    flex: 1;
    min-width: 0;
    margin-right: 18rpx;
  }

  &__term {
    display: block;
    color: rgba(255, 255, 255, 0.8);
    font-size: 20rpx;
    line-height: 1.2;
  }

  &__title {
    display: block;
    margin-top: 10rpx;
    font-size: 34rpx;
    font-weight: 600;
    line-height: 1.25;
  }

  &__teacher {
    min-width: 0;
    margin-top: 18rpx;
  }

  &__teacher-avatar {
    flex-shrink: 0;
    width: 46rpx;
    height: 46rpx;
    margin-right: 12rpx;
    border-radius: 12rpx;
    background: #ffffff;
    color: $primary;
    font-size: 20rpx;
  }

  &__teacher-copy {
    flex: 1;
    min-width: 0;
  }

  &__teacher-name,
  &__teacher-role {
    display: block;
  }

  &__teacher-name {
    font-size: 22rpx;
    line-height: 1.15;
  }

  &__teacher-role {
    margin-top: 4rpx;
    color: rgba(255, 255, 255, 0.78);
    font-size: 19rpx;
    line-height: 1.15;
  }

  &__score {
    flex-shrink: 0;
    width: 82rpx;
    min-height: 88rpx;
    border-radius: 18rpx;
    background: rgba(255, 255, 255, 0.16);
  }

  &__score-value {
    font-size: 34rpx;
    font-weight: 600;
    line-height: 1;
  }

  &__score-label {
    margin-top: 8rpx;
    font-size: 18rpx;
    opacity: 0.72;
  }

  &__question {
    margin-top: 48rpx;
  }

  &__question-head {
    align-items: flex-start;
  }

  &__num {
    flex-shrink: 0;
    width: 66rpx;
    color: #c7e4fa;
    font-size: 48rpx;
    font-weight: 600;
    line-height: 1;
  }

  &__question-title {
    flex: 1;
    min-width: 0;
    color: $on_surface;
    font-size: 30rpx;
    font-weight: 600;
    line-height: 1.38;
  }

  &__answers {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 28rpx;
    padding-left: 66rpx;
  }

  &__answer {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 118rpx;
    height: 72rpx;
    min-width: 0;
    border-radius: 16rpx;
    background: #dfe8ff;
    color: $text-secondary;
    font-size: 24rpx;
    font-weight: 500;
    line-height: 1;
    text-align: center;
    box-sizing: border-box;
  }

  &__answer--active {
    background: $primary;
    color: #ffffff;
  }

  &__textarea {
    width: 100%;
    height: 218rpx;
    margin-top: 28rpx;
    padding: 28rpx;
    border-radius: 16rpx;
    background: #d7e2ff;
    color: $text-secondary;
    font-size: 24rpx;
    line-height: 1.4;
    box-sizing: border-box;
  }

  &__placeholder {
    color: $text-placeholder;
  }

  &__submit {
    width: 100%;
    height: 80rpx;
    margin: 92rpx 0 0;
    padding: 0;
    border-radius: 40rpx;
    background: $gradient-primary;
    color: #ffffff;
    font-size: 28rpx;
    font-weight: 500;
    line-height: 80rpx;
    box-shadow: 0 18rpx 40rpx rgba(0, 105, 183, 0.18);
  }

  &__submit::after {
    border: none;
  }

  &__submit--disabled {
    color: rgba(255, 255, 255, 0.78);
    background: linear-gradient(135deg, $primary-tint 0%, $primary_container 100%);
    box-shadow: none;
  }
}
</style>
