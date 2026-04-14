<template>
  <view class="min-h-screen bg-page">
    <!-- 顶部标签栏 -->
    <view class="flex border-b border-light bg-white sticky top-0 z-10">
      <view
        class="flex-1 flex-center py-20 text-base text-regular relative transition min-w-25"
        :class="activeTab === item.key ? 'text-primary font-medium' : ''"
        v-for="item in tabs"
        :key="item.key"
        @click="switchTab(item.key)"
      >
        {{ item.label }}
        <view
          v-if="activeTab === item.key"
          class="absolute bottom-0 left-half transform translate-x-negative-half w-40 h-4 bg-primary rounded-full"
        ></view>
      </view>
    </view>

    <!-- 加载状态 -->
    <view
      v-if="eduStore.isLoading"
      class="flex-center h-200 text-secondary pulse"
    >
      <text>加载中...</text>
    </view>

    <!-- 公告列表 -->
    <view v-else-if="activeTab === 'notice'" class="mt-20 px-24">
      <view
        class="p-24 border-b border-light hover-scale"
        v-for="(item, index) in eduStore.noticeList"
        :key="item.id || index"
        @click="toDetail(item.id)"
      >
        <view class="flex-between">
          <view>
            <view class="text-base font-medium text-main">{{
              item.title
            }}</view>
            <view class="text-sm text-secondary mt-12">{{
              item.created_at || item.date
            }}</view>
          </view>
          <view
            class="px-16 py-8 bg-primary/10 text-primary text-sm rounded-full"
            v-if="item.is_read === 0"
            >未读</view
          >
        </view>
      </view>
      <empty
        v-if="(eduStore.noticeList || []).length === 0"
        content="暂无公告"
      />
    </view>

    <!-- 选课 -->
    <view v-else-if="activeTab === 'course'" class="mt-20 px-24">
      <view
        class="bg-white rounded-lg shadow-sm p-24 mb-16 hover-shadow"
        v-for="(item, index) in eduStore.courseList || []"
        :key="item.id || index"
      >
        <view class="flex-between">
          <view>
            <view class="text-base font-medium text-main">{{
              item.course_name || item.name
            }}</view>
            <view class="text-sm text-secondary mt-12"
              >{{ item.teacher }}｜{{ item.course_time || item.time }}｜{{
                item.credit
              }}学分</view
            >
          </view>
          <view
            class="px-20 py-12 rounded-lg text-sm font-medium"
            :class="
              item.is_selected
                ? 'bg-gray text-regular'
                : 'bg-primary text-white'
            "
            @click="selectCourse(item.id)"
          >
            {{ item.is_selected ? "已选" : "选课" }}
          </view>
        </view>
      </view>
      <empty
        v-if="(eduStore.courseList || []).length === 0"
        content="暂无课程"
      />
    </view>

    <!-- 评教 -->
    <view v-else-if="activeTab === 'evaluate'" class="mt-20 px-24">
      <view
        class="bg-white rounded-lg shadow-sm p-24 mb-16 hover-shadow"
        v-for="(item, index) in evaluateList || []"
        :key="item.id || index"
      >
        <view class="flex-between">
          <view>
            <view class="text-base font-medium text-main">{{
              item.course_name || item.courseName
            }}</view>
            <view class="text-sm text-secondary mt-12">{{ item.teacher }}</view>
          </view>
          <view
            class="px-20 py-12 rounded-lg text-sm font-medium"
            :class="
              item.is_evaluated
                ? 'bg-gray text-regular'
                : 'bg-primary text-white'
            "
            @click="toEvaluate(item.id)"
          >
            {{ item.is_evaluated ? "已评教" : "去评教" }}
          </view>
        </view>
      </view>
      <empty v-if="(evaluateList || []).length === 0" content="暂无评教任务" />
    </view>

    <!-- 通知 -->
    <view v-else-if="activeTab === 'notify'" class="mt-20 px-24">
      <view
        class="p-24 border-b border-light hover-scale"
        v-for="(item, index) in notifyList || []"
        :key="item.id || index"
      >
        <view class="text-base font-medium text-main">{{ item.title }}</view>
        <view class="text-sm text-secondary mt-12">{{
          item.created_at || item.date
        }}</view>
      </view>
      <empty v-if="(notifyList || []).length === 0" content="暂无通知" />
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

<style lang="scss">
/* 全局样式 */
</style>

<style scoped lang="scss">
@import "@/styles/variables.scss";

/* 页面个性化样式 */
.min-h-screen {
  min-height: 100vh;
}

.border-b {
  border-bottom: $border-width solid $border-light;
}

.border-light {
  border-color: $border-light;
}

.bg-white {
  background-color: $bg-white;
}

.sticky {
  position: sticky;
}

.top-0 {
  top: 0;
}

.z-10 {
  z-index: 10;
}

.flex {
  display: flex;
}

.flex-1 {
  flex: 1;
}

.flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

.py-20 {
  padding-top: $spacing-20;
  padding-bottom: $spacing-20;
}

.text-base {
  font-size: $font-size-base;
}

.text-regular {
  color: $text-regular;
}

.relative {
  position: relative;
}

.min-w-25 {
  min-width: 25%;
}

.text-primary {
  color: $text-primary;
}

.font-medium {
  font-weight: $font-weight-medium;
}

.absolute {
  position: absolute;
}

.bottom-0 {
  bottom: 0;
}

.left-half {
  left: 50%;
}

.transform {
  transform: translateX(-50%);
}

.translate-x-negative-half {
  transform: translateX(-50%);
}

.w-40 {
  width: 40rpx;
}

.h-4 {
  height: 4rpx;
}

.bg-primary {
  background-color: $primary;
}

.rounded-full {
  border-radius: 50%;
}

.h-200 {
  height: $spacing-160;
}

.text-secondary {
  color: $text-secondary;
}

.mt-20 {
  margin-top: $spacing-20;
}

.px-24 {
  padding-left: $spacing-24;
  padding-right: $spacing-24;
}

.p-24 {
  padding: $spacing-24;
}

.border-b {
  border-bottom: $border-width solid $border-light;
}

.flex-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.text-main {
  color: $primary;
}

.mt-12 {
  margin-top: $spacing-12;
}

.px-16 {
  padding-left: $spacing-16;
  padding-right: $spacing-16;
}

.py-8 {
  padding-top: $spacing-8;
  padding-bottom: $spacing-8;
}

.text-sm {
  font-size: $font-size-sm;
}

.rounded-lg {
  border-radius: $border-radius-lg;
}

.shadow-sm {
  box-shadow: $shadow-sm;
}

.mb-16 {
  margin-bottom: $spacing-16;
}

.px-20 {
  padding-left: $spacing-20;
  padding-right: $spacing-20;
}

.py-12 {
  padding-top: $spacing-12;
  padding-bottom: $spacing-12;
}

.text-white {
  color: $text-white;
}

.bg-gray {
  background-color: $bg-gray;
}

/* 动画 */
.pulse {
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0% {
    opacity: 0.6;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0.6;
  }
}
</style>
