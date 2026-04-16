<template>
  <view class="course-detail-page">
    <!-- 加载状态 -->
    <view v-if="eduStore.isLoading" class="loading-wrap">
      <text class="loading-text">加载中...</text>
    </view>

    <view v-else-if="eduStore.courseDetail">
      <view class="course-detail-page__card">
        <view class="course-detail-page__title">{{
          eduStore.courseDetail.course_name
        }}</view>
        <view class="course-detail-page__subtitle"
          >{{ eduStore.courseDetail.teacher }}｜{{
            eduStore.courseDetail.college
          }}</view
        >
      </view>

      <view class="course-detail-page__card course-detail-page__card--info">
        <view class="course-detail-page__info-item"
          >课程时间：{{ eduStore.courseDetail.course_time }}</view
        >
        <view class="course-detail-page__info-item"
          >学分：{{ eduStore.courseDetail.credit }}</view
        >
        <view class="course-detail-page__info-item"
          >地点：{{ eduStore.courseDetail.address }}</view
        >
        <view class="course-detail-page__info-item"
          >容量：{{ eduStore.courseDetail.capacity }}人</view
        >
      </view>

      <view class="course-detail-page__action">
        <view
          class="course-detail-page__btn"
          :class="{
            'course-detail-page__btn--selected':
              eduStore.courseDetail.is_selected,
          }"
          @click="handleSelectCourse"
        >
          {{ eduStore.courseDetail.is_selected ? "已选该课程" : "确认选课" }}
        </view>
      </view>
    </view>

    <!-- 错误状态 -->
    <view v-else class="error-wrap">
      <text class="error-text">课程信息加载失败</text>
    </view>
  </view>
</template>

<script setup>
import { ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import { useEduStore } from "@/store/edu";

const eduStore = useEduStore();
const courseId = ref("");

// 获取路由参数并加载课程详情
onLoad(async (options) => {
  const id = options.id;
  if (id) {
    courseId.value = id;
    try {
      await eduStore.fetchCourseDetail(id);
    } catch (error) {
      console.error("获取课程详情失败:", error);
      uni.showToast({ title: "加载失败", icon: "none" });
    }
  }
});

// 处理选课
const handleSelectCourse = async () => {
  if (!courseId.value) return;

  try {
    await eduStore.selectCourse(courseId.value);
    uni.showToast({ title: "选课成功", icon: "success" });
    // 重新加载课程详情以更新状态
    await eduStore.fetchCourseDetail(courseId.value);
  } catch (error) {
    console.error("选课失败:", error);
    uni.showToast({ title: "选课失败", icon: "none" });
  }
};
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.course-detail-page {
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

    &--info {
      .course-detail-page__info-item {
        margin-bottom: $spacing-20;

        &:last-child {
          margin-bottom: 0;
        }
      }
    }
  }

  &__title {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
    margin-bottom: $spacing-20;
  }

  &__subtitle {
    font-size: $font-size-base;
    color: $text-secondary;
  }

  &__info-item {
    font-size: $font-size-base;
    color: $text-primary;
  }

  &__action {
    padding: $spacing-32;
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

    &--selected {
      background-color: $bg-gray;
      color: $text-regular;
    }
  }
}

.loading-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 400rpx;
  color: $text-secondary;
  opacity: 0.8;
}

.loading-text {
  font-size: $font-size-base;
}

.error-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 400rpx;
  color: $text-error;
}

.error-text {
  font-size: $font-size-base;
}
</style>
