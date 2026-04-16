<template>
  <view class="course-help-page">
    <!-- 冲突检测卡片 -->
    <view class="course-help-page__card">
      <view class="course-help-page__card-title">冲突检测</view>
      <view class="course-help-page__card-text">当前已选课程无时间冲突</view>
    </view>

    <!-- 名额刷新卡片 -->
    <view class="course-help-page__card">
      <view class="course-help-page__card-title">名额刷新</view>
      <view class="course-help-page__card-text">待抢课程</view>
      <view class="course-help-page__course-list">
        <view
          class="course-help-page__course-item"
          v-for="item in waitList"
          :key="item.id"
        >
          <view class="course-help-page__course-row">
            <view class="course-help-page__course-info">
              <view class="course-help-page__course-name">{{ item.name }}</view>
              <view class="course-help-page__course-quota"
                >剩余名额 {{ item.quota }}</view
              >
            </view>
            <view
              class="course-help-page__refresh-btn"
              @click="refreshCourse(item.id)"
              >刷新</view
            >
          </view>
        </view>
      </view>
    </view>

    <empty v-if="!waitList.length" content="暂无待抢课程" />
  </view>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import empty from "@/components/empty.vue";
import { useEduStore } from "@/store/edu";

const eduStore = useEduStore();
const isLoading = ref(false);

const waitList = computed(() => {
  return eduStore.waitList || [];
});

onMounted(async () => {
  isLoading.value = true;
  try {
    await eduStore.fetchWaitList();
  } catch (error) {
    console.error("获取待抢课程列表失败:", error);
  } finally {
    isLoading.value = false;
  }
});

const refreshCourse = async (courseId) => {
  try {
    await eduStore.refreshCourseQuota(courseId);
    uni.showToast({ title: "刷新成功", icon: "success" });
  } catch (error) {
    console.error("刷新课程名额失败:", error);
    uni.showToast({ title: "刷新失败", icon: "none" });
  }
};
</script>

<style scoped lang="scss">
@import "@/styles/variables.scss";

.course-help-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding: $spacing-24 $spacing-24 $spacing-16;

  &__card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    padding: $spacing-24;
    margin-bottom: $spacing-16;
  }

  &__card-title {
    font-size: $font-size-xl;
    font-weight: $font-weight-bold;
    color: $primary;
    margin-bottom: $spacing-32;
  }

  &__card-text {
    font-size: $font-size-base;
    color: $text-primary;
  }

  &__course-list {
    margin-top: $spacing-20;
  }

  &__course-item {
    border-bottom: $border-width solid $border-light;
    padding-bottom: $spacing-20;
    margin-bottom: $spacing-20;

    &:last-child {
      margin-bottom: 0;
      border-bottom: none;
    }
  }

  &__course-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__course-info {
    flex: 1;
  }

  &__course-name {
    font-size: $font-size-base;
    color: $text-primary;
  }

  &__course-quota {
    font-size: $font-size-sm;
    color: $text-secondary;
    margin-top: $spacing-20;
  }

  &__refresh-btn {
    padding: $spacing-12 $spacing-20;
    background-color: $primary;
    color: $text-white;
    border-radius: $border-radius-lg;
    font-size: $font-size-sm;
    font-weight: $font-weight-medium;
    transition: opacity $transition-base;

    &:active {
      opacity: 0.9;
    }
  }
}
</style>
