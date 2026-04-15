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
          <text class="course-info">{{ item.teacher }}｜{{ item.course_time || item.time }}｜{{ item.credit }}学分</text>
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
        v-for="(item, index) in evaluateList || []"
        :key="item.id || index"
      >
        <view class="evaluate-content">
          <text class="evaluate-course">{{ item.course_name || item.courseName }}</text>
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
      <empty v-if="(evaluateList || []).length === 0" content="暂无评教任务" class="empty-wrap" />
    </view>

    <!-- 通知 -->
    <view v-else-if="activeTab === 'notify'" class="content-wrap">
      <view
        class="notify-item"
        v-for="(item, index) in notifyList || []"
        :key="item.id || index"
      >
        <text class="notify-title">{{ item.title }}</text>
        <text class="notify-time">{{ item.created_at || item.date }}</text>
      </view>
      <empty v-if="(notifyList || []).length === 0" content="暂无通知" class="empty-wrap" />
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

const evaluateList = ref([]);
const notifyList = ref([]);

const switchTab = async (key) => {
  activeTab.value = key;
  if (key === "notice") {
    await eduStore.fetchNoticeList();
  } else if (key === "course") {
    await eduStore.fetchCourseList();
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

<style scoped>
.page-container {
  min-height: 100vh;
  background-color: #f8fafc;
  padding-bottom: 96rpx;
}

.tab-header {
  display: flex;
  background-color: #fff;
  border-bottom: 1rpx solid #f0f9ff;
  position: sticky;
  top: 0;
  z-index: 10;
}

.tab-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20rpx 0;
  position: relative;
  min-width: 25%;
}

.tab-item.active {
  color: #333;
  font-weight: 500;
}

.tab-text {
  font-size: 28rpx;
  color: #666;
}

.tab-item.active .tab-text {
  color: #64b5f6;
  font-weight: 500;
}

.tab-indicator {
  width: 40rpx;
  height: 6rpx;
  background-color: #64b5f6;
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
  color: #999;
  opacity: 0.8;
}

.loading-text {
  font-size: 28rpx;
}

.content-wrap {
  padding: 20rpx 24rpx;
}

.notice-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24rpx;
  border-bottom: 1rpx solid #f0f9ff;
}

.notice-item:active {
  opacity: 0.7;
}

.notice-content {
  flex: 1;
}

.notice-title {
  font-size: 28rpx;
  font-weight: 500;
  color: #64b5f6;
  display: block;
  margin-bottom: 12rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.notice-time {
  font-size: 24rpx;
  color: #999;
  display: block;
}

.notice-badge {
  padding: 8rpx 16rpx;
  background-color: rgba(100, 181, 246, 0.1);
  color: #64b5f6;
  font-size: 24rpx;
  border-radius: 32rpx;
}

.course-item {
  background-color: #fff;
  border-radius: 16rpx;
  box-shadow: 0 2rpx 8rpx rgba(100, 181, 246, 0.1);
  padding: 24rpx;
  margin-bottom: 16rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.course-content {
  flex: 1;
}

.course-name {
  font-size: 28rpx;
  font-weight: 500;
  color: #64b5f6;
  display: block;
  margin-bottom: 12rpx;
}

.course-info {
  font-size: 24rpx;
  color: #999;
  display: block;
}

.course-btn {
  padding: 12rpx 20rpx;
  border-radius: 12rpx;
  font-size: 24rpx;
  font-weight: 500;
}

.course-btn:active {
  opacity: 0.8;
}

.btn-selected {
  background-color: #f5f5f5;
  color: #666;
}

.btn-select {
  background-color: #64b5f6;
  color: #fff;
}

.evaluate-item {
  background-color: #fff;
  border-radius: 16rpx;
  box-shadow: 0 2rpx 8rpx rgba(100, 181, 246, 0.1);
  padding: 24rpx;
  margin-bottom: 16rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.evaluate-content {
  flex: 1;
}

.evaluate-course {
  font-size: 28rpx;
  font-weight: 500;
  color: #64b5f6;
  display: block;
  margin-bottom: 12rpx;
}

.evaluate-teacher {
  font-size: 24rpx;
  color: #999;
  display: block;
}

.evaluate-btn {
  padding: 12rpx 20rpx;
  border-radius: 12rpx;
  font-size: 24rpx;
  font-weight: 500;
}

.evaluate-btn:active {
  opacity: 0.8;
}

.btn-evaluated {
  background-color: #f5f5f5;
  color: #666;
}

.btn-evaluate {
  background-color: #64b5f6;
  color: #fff;
}

.notify-item {
  padding: 24rpx;
  border-bottom: 1rpx solid #f0f9ff;
}

.notify-item:active {
  opacity: 0.7;
}

.notify-title {
  font-size: 28rpx;
  font-weight: 500;
  color: #64b5f6;
  display: block;
  margin-bottom: 12rpx;
}

.notify-time {
  font-size: 24rpx;
  color: #999;
  display: block;
}

.empty-wrap {
  padding: 60rpx;
}
</style>
