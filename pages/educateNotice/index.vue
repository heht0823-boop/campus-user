<template>
  <view class="page-container">
    <!-- 顶部标签栏 -->
    <view class="tab-header">
      <view
        class="tab-item"
        :class="activeTab === item.key ? 'active' : ''"
        v-for="item in tabs"
        :key="item.key"
        @click="switchTab(item.key)"
      >
        <text class="tab-text">{{ item.label }}</text>
        <view v-if="activeTab === item.key" class="tab-indicator"></view>
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="eduStore.isLoading" class="loading-wrap">
      <text class="loading-text">加载中...</text>
    </view>

    <!-- 公告列表 -->
    <view v-else-if="activeTab === 'notice'" class="content-wrap">
      <view
        class="notice-item"
        v-for="(item, index) in eduStore.noticeList"
        :key="item.id || index"
        @click="toDetail(item.id)"
      >
        <view class="notice-content">
          <text class="notice-title">{{ item.title }}</text>
          <text class="notice-time">{{ item.created_at || item.date }}</text>
        </view>
        <text class="notice-badge" v-if="item.is_read === 0">未读</text>
      </view>
      <empty
        v-if="(eduStore.noticeList || []).length === 0"
        content="暂无公告"
        class="empty-wrap"
      />
    </view>

    <!-- 选课 -->
    <view v-else-if="activeTab === 'course'" class="content-wrap">
      <view
        class="course-item"
        v-for="(item, index) in eduStore.courseList || []"
        :key="item.id || index"
      >
        <view class="course-content">
          <text class="course-name">{{ item.course_name || item.name }}</text>
          <text class="course-info"
            >{{ item.teacher }}｜{{ item.course_time || item.time }}｜{{
              item.credit
            }}学分</text
          >
        </view>
        <view
          class="course-btn"
          :class="item.is_selected ? 'btn-selected' : 'btn-select'"
          @click="selectCourse(item.id)"
        >
          {{ item.is_selected ? "已选" : "选课" }}
        </view>
      </view>
      <empty
        v-if="(eduStore.courseList || []).length === 0"
        content="暂无课程"
        class="empty-wrap"
      />
    </view>

    <!-- 评教 -->
    <view v-else-if="activeTab === 'evaluate'" class="content-wrap">
      <view
        class="evaluate-item"
        v-for="(item, index) in eduStore.evaluateList || []"
        :key="item.id || index"
      >
        <view class="evaluate-content">
          <text class="evaluate-course">{{
            item.course_name || item.courseName
          }}</text>
          <text class="evaluate-teacher">{{ item.teacher }}</text>
        </view>
        <view
          class="evaluate-btn"
          :class="item.is_evaluated ? 'btn-evaluated' : 'btn-evaluate'"
          @click="toEvaluate(item.id)"
        >
          {{ item.is_evaluated ? "已评教" : "去评教" }}
        </view>
      </view>
      <empty
        v-if="(eduStore.evaluateList || []).length === 0"
        content="暂无评教任务"
        class="empty-wrap"
      />
    </view>

    <!-- 通知 -->
    <view v-else-if="activeTab === 'notify'" class="content-wrap">
      <view
        class="notify-item"
        v-for="(item, index) in eduStore.notificationList || []"
        :key="item.id || index"
      >
        <text class="notify-title">{{ item.title }}</text>
        <text class="notify-time">{{ item.created_at || item.date }}</text>
      </view>
      <empty
        v-if="(eduStore.notificationList || []).length === 0"
        content="暂无通知"
        class="empty-wrap"
      />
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

const eduStore = useEduStore();

const switchTab = async (key) => {
  activeTab.value = key;
  if (key === "notice") {
    await eduStore.fetchNoticeList();
  } else if (key === "course") {
    await eduStore.fetchCourseList();
  } else if (key === "evaluate") {
    await eduStore.fetchEvaluateList();
  } else if (key === "notify") {
    await eduStore.fetchNotificationList();
  }
};

const toDetail = (id) => {
  uni.navigateTo({
    url: `/pages/educateNotice/noticeDetail?id=${id}`,
  });
};

const selectCourse = (id) => {
  uni.navigateTo({
    url: `/pages/educateNotice/courseDetail?id=${id}`,
  });
};

const toEvaluate = (id) => {
  uni.navigateTo({
    url: `/pages/educateNotice/evaluate?id=${id}`,
  });
};

onMounted(async () => {
  try {
    await eduStore.fetchNoticeList();
  } catch (error) {
    console.error("获取公告列表失败:", error);
  }
});
</script>

<style scoped lang="scss">
@import "@/styles/variables.scss";

.page-container {
  min-height: 100vh;
  background-color: $bg-page;
  padding-bottom: $spacing-96;
}

.tab-header {
  display: flex;
  background-color: $bg-white;
  border-bottom: $border-width solid $border-light;
  position: sticky;
  top: 0;
  z-index: 10;
}

.tab-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: $spacing-20 0;
  position: relative;
  min-width: 25%;
}

.tab-item.active {
  color: $text-primary;
  font-weight: $font-weight-medium;
}

.tab-text {
  font-size: $font-size-base;
  color: $text-regular;
}

.tab-item.active .tab-text {
  color: $primary;
  font-weight: $font-weight-medium;
}

.tab-indicator {
  width: 40rpx;
  height: 6rpx;
  background-color: $primary;
  border-radius: 3rpx;
  position: absolute;
  bottom: 0;
  left: 50%;
  margin-left: -20rpx;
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

.content-wrap {
  padding: $spacing-20 $spacing-24;
}

.notice-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: $spacing-24;
  border-bottom: $border-width solid $border-light;
}

.notice-item:active {
  opacity: 0.7;
}

.notice-content {
  flex: 1;
}

.notice-title {
  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  color: $primary;
  display: block;
  margin-bottom: $spacing-12;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.notice-time {
  font-size: $font-size-sm;
  color: $text-secondary;
  display: block;
}

.notice-badge {
  padding: $spacing-8 $spacing-16;
  background-color: rgba($primary, 0.1);
  color: $primary;
  font-size: $font-size-sm;
  border-radius: 32rpx;
}

.course-item {
  background-color: $bg-white;
  border-radius: $border-radius-md;
  box-shadow: $shadow-sm;
  padding: $spacing-24;
  margin-bottom: $spacing-16;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.course-content {
  flex: 1;
}

.course-name {
  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  color: $primary;
  display: block;
  margin-bottom: $spacing-12;
}

.course-info {
  font-size: $font-size-sm;
  color: $text-secondary;
  display: block;
}

.course-btn {
  padding: $spacing-12 $spacing-20;
  border-radius: $border-radius-sm;
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;
}

.course-btn:active {
  opacity: 0.8;
}

.btn-selected {
  background-color: $bg-gray;
  color: $text-regular;
}

.btn-select {
  background-color: $primary;
  color: $text-white;
}

.evaluate-item {
  background-color: $bg-white;
  border-radius: $border-radius-md;
  box-shadow: $shadow-sm;
  padding: $spacing-24;
  margin-bottom: $spacing-16;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.evaluate-content {
  flex: 1;
}

.evaluate-course {
  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  color: $primary;
  display: block;
  margin-bottom: $spacing-12;
}

.evaluate-teacher {
  font-size: $font-size-sm;
  color: $text-secondary;
  display: block;
}

.evaluate-btn {
  padding: $spacing-12 $spacing-20;
  border-radius: $border-radius-sm;
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;
}

.evaluate-btn:active {
  opacity: 0.8;
}

.btn-evaluated {
  background-color: $bg-gray;
  color: $text-regular;
}

.btn-evaluate {
  background-color: $primary;
  color: $text-white;
}

.notify-item {
  padding: $spacing-24;
  border-bottom: $border-width solid $border-light;
}

.notify-item:active {
  opacity: 0.7;
}

.notify-title {
  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  color: $primary;
  display: block;
  margin-bottom: $spacing-12;
}

.notify-time {
  font-size: $font-size-sm;
  color: $text-secondary;
  display: block;
}

.empty-wrap {
  padding: $spacing-64;
}
</style>
