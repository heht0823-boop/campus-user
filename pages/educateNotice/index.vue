<template>
  <view class="educate-notice-page">
    <!-- 顶部标签栏 -->
    <view class="educate-notice-page__tab-header">
      <view
        class="educate-notice-page__tab-item"
        :class="{ 'educate-notice-page__tab-item--active': activeTab === item.key }"
        v-for="item in tabs"
        :key="item.key"
        @click="switchTab(item.key)"
      >
        {{ item.label }}
        <view
          v-if="activeTab === item.key"
          class="educate-notice-page__tab-indicator"
        ></view>
      </view>
    </view>

    <!-- 加载状态 -->
    <view
      v-if="eduStore.isLoading"
      class="educate-notice-page__loading"
    >
      <text class="educate-notice-page__loading-text">加载中...</text>
    </view>

    <!-- 公告列表 -->
    <view v-else-if="activeTab === 'notice'" class="educate-notice-page__content">
      <view
        class="educate-notice-page__notice-item"
        v-for="(item, index) in eduStore.noticeList"
        :key="item.id || index"
        @click="toDetail(item.id)"
      >
        <view class="educate-notice-page__notice-content">
          <view class="educate-notice-page__notice-title">{{
            item.title
          }}</view>
          <view class="educate-notice-page__notice-time">{{
            item.created_at || item.date
          }}</view>
        </view>
        <view
          class="educate-notice-page__notice-badge"
          v-if="item.is_read === 0"
        >未读</view>
      </view>
      <empty
        v-if="(eduStore.noticeList || []).length === 0"
        content="暂无公告"
        class="educate-notice-page__empty"
      />
    </view>

    <!-- 选课 -->
    <view v-else-if="activeTab === 'course'" class="educate-notice-page__content">
      <view
        class="educate-notice-page__course-item"
        v-for="(item, index) in eduStore.courseList || []"
        :key="item.id || index"
      >
        <view class="educate-notice-page__course-content">
          <view class="educate-notice-page__course-name">{{
            item.course_name || item.name
          }}</view>
          <view class="educate-notice-page__course-info"
            >{{ item.teacher }}｜{{ item.course_time || item.time }}｜{{
              item.credit
            }}学分</view
          >
        </view>
        <view
          class="educate-notice-page__course-btn"
          :class="
            item.is_selected
              ? 'educate-notice-page__course-btn--selected'
              : 'educate-notice-page__course-btn--select'
          "
          @click="selectCourse(item.id)"
        >
          {{ item.is_selected ? "已选" : "选课" }}
        </view>
      </view>
      <empty
        v-if="(eduStore.courseList || []).length === 0"
        content="暂无课程"
        class="educate-notice-page__empty"
      />
    </view>

    <!-- 评教 -->
    <view v-else-if="activeTab === 'evaluate'" class="educate-notice-page__content">
      <view
        class="educate-notice-page__evaluate-item"
        v-for="(item, index) in evaluateList || []"
        :key="item.id || index"
      >
        <view class="educate-notice-page__evaluate-content">
          <view class="educate-notice-page__evaluate-course">{{
            item.course_name || item.courseName
          }}</view>
          <view class="educate-notice-page__evaluate-teacher">{{ item.teacher }}</view>
        </view>
        <view
          class="educate-notice-page__evaluate-btn"
          :class="
            item.is_evaluated
              ? 'educate-notice-page__evaluate-btn--evaluated'
              : 'educate-notice-page__evaluate-btn--evaluate'
          "
          @click="toEvaluate(item.id)"
        >
          {{ item.is_evaluated ? "已评教" : "去评教" }}
        </view>
      </view>
      <empty v-if="(evaluateList || []).length === 0" content="暂无评教任务" class="educate-notice-page__empty" />
    </view>

    <!-- 通知 -->
    <view v-else-if="activeTab === 'notify'" class="educate-notice-page__content">
      <view
        class="educate-notice-page__notify-item"
        v-for="(item, index) in notifyList || []"
        :key="item.id || index"
      >
        <view class="educate-notice-page__notify-title">{{ item.title }}</view>
        <view class="educate-notice-page__notify-time">{{
          item.created_at || item.date
        }}</view>
      </view>
      <empty v-if="(notifyList || []).length === 0" content="暂无通知" class="educate-notice-page__empty" />
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import empty from "@/components/empty.vue";
import { useEduStore } from "@/store/edu";

const tabs = ref([
  { key: "notice", label: "公告" },
  { key: "course", label: "选课" },
  { key: "evaluate", label: "评教" },
  { key: "notify", label: "通知" },
]);
const activeTab = ref("notice");

// 教育 store
const eduStore = useEduStore();

// 评教和通知列表（暂时使用模拟数据，后续可添加对应接口）
const evaluateList = ref([]);
const notifyList = ref([]);

// 切换标签
const switchTab = async (key) => {
  activeTab.value = key;
  if (key === "notice") {
    await eduStore.fetchNoticeList();
  } else if (key === "course") {
    await eduStore.fetchCourseList();
  }
};

// 跳转公告详情
const toDetail = (id) => {
  uni.navigateTo({
    url: `/pages/educateNotice/noticeDetail?id=${id}`,
  });
};

// 跳转课程详情
const selectCourse = (id) => {
  uni.navigateTo({
    url: `/pages/educateNotice/courseDetail?id=${id}`,
  });
};

// 跳转评教页面
const toEvaluate = (id) => {
  uni.navigateTo({
    url: `/pages/educateNotice/evaluate?id=${id}`,
  });
};

// 页面加载时获取数据
onMounted(async () => {
  try {
    await eduStore.fetchNoticeList();
  } catch (error) {
    console.error("获取公告列表失败:", error);
  }
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.educate-notice-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding-bottom: 96rpx;

  &__tab-header {
    display: flex;
    background-color: $bg-white;
    border-bottom: $border-width solid $border-light;
    position: sticky;
    top: 0;
    z-index: 10;
  }

  &__tab-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: $spacing-20 0;
    position: relative;
    min-width: 25%;
    transition: $transition-base;

    &--active {
      color: $text-primary;
      font-weight: $font-weight-medium;
    }
  }

  &__tab-indicator {
    width: 40rpx;
    height: 4rpx;
    background-color: $primary;
    border-radius: 2rpx;
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
  }

  &__loading {
    display: flex;
    align-items: center;
    justify-content: center;
    height: $spacing-160;
    color: $text-secondary;
    opacity: 0.8;
  }

  &__loading-text {
    font-size: $font-size-base;
  }

  &__content {
    padding: $spacing-20 $spacing-24;
  }

  &__notice-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: $spacing-24;
    border-bottom: $border-width solid $border-light;
    transition: $transition-base;

    &:active {
      opacity: 0.7;
    }
  }

  &__notice-content {
    flex: 1;
  }

  &__notice-title {
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    color: $primary;
    margin-bottom: $spacing-12;
  }

  &__notice-time {
    font-size: $font-size-sm;
    color: $text-secondary;
  }

  &__notice-badge {
    padding: $spacing-8 $spacing-16;
    background-color: rgba($primary, 0.1);
    color: $primary;
    font-size: $font-size-sm;
    border-radius: $border-radius-full;
  }

  &__course-item {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    padding: $spacing-24;
    margin-bottom: $spacing-16;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__course-content {
    flex: 1;
  }

  &__course-name {
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    color: $primary;
    margin-bottom: $spacing-12;
  }

  &__course-info {
    font-size: $font-size-sm;
    color: $text-secondary;
  }

  &__course-btn {
    padding: $spacing-12 $spacing-20;
    border-radius: $border-radius-lg;
    font-size: $font-size-sm;
    font-weight: $font-weight-medium;
    transition: $transition-base;

    &:active {
      opacity: 0.8;
    }

    &--selected {
      background-color: $bg-gray;
      color: $text-regular;
    }

    &--select {
      background-color: $primary;
      color: $text-white;
    }
  }

  &__evaluate-item {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    padding: $spacing-24;
    margin-bottom: $spacing-16;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__evaluate-content {
    flex: 1;
  }

  &__evaluate-course {
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    color: $primary;
    margin-bottom: $spacing-12;
  }

  &__evaluate-teacher {
    font-size: $font-size-sm;
    color: $text-secondary;
  }

  &__evaluate-btn {
    padding: $spacing-12 $spacing-20;
    border-radius: $border-radius-lg;
    font-size: $font-size-sm;
    font-weight: $font-weight-medium;
    transition: $transition-base;

    &:active {
      opacity: 0.8;
    }

    &--evaluated {
      background-color: $bg-gray;
      color: $text-regular;
    }

    &--evaluate {
      background-color: $primary;
      color: $text-white;
    }
  }

  &__notify-item {
    padding: $spacing-24;
    border-bottom: $border-width solid $border-light;
    transition: $transition-base;

    &:active {
      opacity: 0.7;
    }
  }

  &__notify-title {
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    color: $primary;
    margin-bottom: $spacing-12;
  }

  &__notify-time {
    font-size: $font-size-sm;
    color: $text-secondary;
  }

  &__empty {
    padding: $spacing-40;
  }
}
</style>
