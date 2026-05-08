<template>
  <view class="page-container course-detail">
    <view class="page-header">
      <AppHeader title="课程详情" show-back>
        <template #right>
          <text class="course-detail__more">...</text>
        </template>
      </AppHeader>
    </view>

    <view class="page-body course-detail__body">
      <StateBlock
        v-if="educationStore.isLoading || educationStore.error || !detail"
        :loading="educationStore.isLoading"
        :error="educationStore.error"
        :empty="!educationStore.isLoading && !detail"
        empty-text="未找到课程详情"
        @retry="loadDetail"
      />

      <template v-else>
        <view class="course-detail__cover course-detail__cover--empty flex-center">
          <text>{{ detail.college || "课程" }}</text>
        </view>
        <text class="course-detail__college">{{ detail.college }}</text>
        <text class="course-detail__title">{{ detail.name }}</text>

        <view class="course-detail__teacher flex-start">
          <IconBox src="/static/icons/fallback_course.png" />
          <view>
            <text>{{ detail.teacherName }}</text>
            <text>任课教师</text>
          </view>
          <text class="course-detail__status">{{ courseTypeLabel(detail.type) }}</text>
        </view>

        <view class="course-detail__metrics flex-between">
          <view>
            <text>学分</text>
            <text>{{ detail.credit }}</text>
          </view>
          <view>
            <text>名额</text>
            <text>{{ detail.currentCount || 0 }} / {{ detail.maxStudent || "-" }}</text>
          </view>
        </view>

        <text class="course-detail__section">课程概要</text>
        <text class="course-detail__desc">{{ detail.description }}</text>

        <view class="course-detail__tags flex-wrap">
          <text v-for="tag in detail.tags" :key="tag">{{ tag }}</text>
        </view>

        <button class="course-detail__button" :disabled="detail.isSelected" @tap="selectThisCourse">
          {{ detail.isSelected ? "已选修" : "确认选修" }}
        </button>
      </template>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import IconBox from "@/components/IconBox.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useEducationStore } from "@/store/education";

const educationStore = useEducationStore();
let courseId = "";
const detail = computed(() => educationStore.courseDetail);

async function loadDetail() {
  try {
    await educationStore.fetchCourseDetail(courseId);
  } catch (error) {}
}

async function selectThisCourse() {
  try {
    await educationStore.selectElective(courseId);
    uni.showToast({ title: "选课成功", icon: "none" });
  } catch (error) {}
}

onLoad((options) => {
  courseId = options?.id || "";
});

onMounted(loadDetail);

function courseTypeLabel(type) {
  if (Number(type) === 2) return "选修课";
  if (Number(type) === 1) return "必修课";
  return "课程";
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.course-detail {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-48;
  }

  &__more {
    color: $text-secondary;
    font-size: $font-size-lg-rpx;
  }

  &__cover {
    width: 100%;
    height: 480rpx;
    background: $surface_container;
  }

  &__cover--empty {
    color: $primary;
    font-size: $font-size-lg-rpx;
    letter-spacing: 4rpx;
  }

  &__college {
    display: block;
    margin-top: $spacing-24;
    color: $primary;
    font-size: $font-size-sm-rpx;
  }

  &__title {
    display: block;
    margin-top: $spacing-12;
    color: $text-primary;
    font-size: $font-size-3xl-rpx;
  }

  &__teacher {
    margin-top: $spacing-32;
  }

  &__teacher :deep(.icon-box) {
    margin-right: $spacing-24;
  }

  &__teacher view {
    flex: 1;
  }

  &__teacher text:first-child {
    display: block;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__teacher text:last-child {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__status {
    padding: $spacing-8 $spacing-24;
    border-radius: $radius-xl;
    background: $bg-success;
    color: $tertiary;
    font-size: $font-size-xs-rpx;
  }

  &__metrics {
    margin-top: $spacing-40;
  }

  &__metrics view {
    width: 47%;
    padding: $spacing-40;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__metrics text:first-child {
    display: block;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__metrics text:last-child {
    display: block;
    margin-top: $spacing-16;
    color: $text-primary;
    font-size: $font-size-2xl-rpx;
  }

  &__section {
    display: block;
    margin-top: $spacing-48;
    color: $text-primary;
    font-size: $font-size-base-rpx;
    font-weight: $font-weight-medium;
  }

  &__desc {
    display: block;
    margin-top: $spacing-24;
    color: $text-secondary;
    font-size: $font-size-base-rpx;
    line-height: 1.7;
  }

  &__tags {
    margin-top: $spacing-24;
  }

  &__tags text {
    margin-right: $spacing-16;
    margin-bottom: $spacing-16;
    padding: $spacing-8 $spacing-20;
    border-radius: $radius-xl;
    background: $surface_container_low;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__button {
    height: 104rpx;
    margin-top: $spacing-64;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-base-rpx;
    box-shadow: $shadow-md;
  }
}
</style>
