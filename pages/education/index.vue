<template>
  <view class="min-h-screen bg-page">
    <!-- 顶部导航栏 -->
    <view
      class="flex border-b border-light bg-white shadow-sm sticky top-0 z-10"
    >
      <view
        class="flex-1 flex-center py-20 text-base text-regular relative transition min-w-25"
        :class="activeTab === 0 ? 'text-primary font-medium' : ''"
        @click="switchTab"
        :data-index="0"
      >
        课表查询
        <view
          v-if="activeTab === 0"
          class="absolute bottom-0 left-half transform translate-x-negative-half w-40 h-4 bg-primary rounded-full"
        ></view>
      </view>
      <view
        class="flex-1 flex-center py-20 text-base text-regular relative transition min-w-25"
        :class="activeTab === 1 ? 'text-primary font-medium' : ''"
        @click="switchTab"
        :data-index="1"
      >
        成绩查询
        <view
          v-if="activeTab === 1"
          class="absolute bottom-0 left-half transform translate-x-negative-half w-40 h-4 bg-primary rounded-full"
        ></view>
      </view>
      <view
        class="flex-1 flex-center py-20 text-base text-regular relative transition min-w-25"
        :class="activeTab === 2 ? 'text-primary font-medium' : ''"
        @click="switchTab"
        :data-index="2"
      >
        考试安排
        <view
          v-if="activeTab === 2"
          class="absolute bottom-0 left-half transform translate-x-negative-half w-40 h-4 bg-primary rounded-full"
        ></view>
      </view>
      <view
        class="flex-1 flex-center py-20 text-base text-regular relative transition min-w-25"
        :class="activeTab === 3 ? 'text-primary font-medium' : ''"
        @click="switchTab"
        :data-index="3"
      >
        教务公告
        <view
          v-if="activeTab === 3"
          class="absolute bottom-0 left-half transform translate-x-negative-half w-40 h-4 bg-primary rounded-full"
        ></view>
      </view>
    </view>

    <!-- 今日课表卡片 -->
    <view class="px-24 mt-12">
      <view class="today-class-card mb-24">
        <view class="card-header">
          <text class="title">今日课表</text>
          <text class="date-info"
            >{{ todayInfo.weekText }} · {{ todayInfo.weekNum }}</text
          >
        </view>

        <view class="card-body">
          <view class="current-course">
            <text class="course-label">正在上课</text>
            <view class="course-info">
              <text class="course-name">{{ currentCourse.name }}</text>
              <text class="course-room">{{ currentCourse.room }}</text>
            </view>
            <text class="course-time">{{ currentCourse.time }}</text>
          </view>

          <view class="next-course">
            <text class="course-label">下一节课</text>
            <view class="course-info">
              <text class="course-name">{{ nextCourse.name }}</text>
              <text class="course-room">{{ nextCourse.room }}</text>
            </view>
            <text class="course-time">{{ nextCourse.time }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 教务工具 -->
    <view class="px-12">
      <view class="bg-white rounded-xl p-32 shadow-sm flex flex-wrap gap-12">
        <view
          class="w-quarter flex-col-center mb-24"
          v-for="item in toolList"
          :key="item.id"
          @click="goPage(item.path)"
          :data-path="item.path"
        >
          <view class="w-96 h-96 rounded-lg shadow-sm flex-center bg-light">
            <image :src="item.icon" class="w-56 h-56" mode="aspectFit" />
          </view>
          <view class="text-sm mt-12 text-center text-secondary">{{
            item.name
          }}</view>
        </view>
      </view>
    </view>

    <!-- 常用功能 -->
    <view class="px-24 mt-24">
      <view class="bg-white rounded-xl shadow-sm transition h-240">
        <text class="text-xl font-bold text-primary px-24 py-20">常用功能</text>
        <view class="px-24">
          <view
            v-for="(item, index) in funcList"
            :key="index"
            class="notice-button"
            :class="item.type === 'main' ? 'main' : ''"
            @click="goPage(item.path)"
          >
            <view class="button-content">
              <text class="button-title">{{ item.title }}</text>
              <text class="button-desc">{{ item.desc }}</text>
            </view>
            <image
              src="/static/icons/arrow-right.png"
              class="button-arrow"
            ></image>
          </view>
        </view>
      </view>
    </view>

    <!-- 底部提示 -->
    <view class="text-xs text-secondary text-center mb-48">
      所有数据来自教务系统，线下核对为准
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";

const activeTab = ref(0);

const todayInfo = ref({
  weekText: "周三",
  weekNum: "第12周",
});

const currentCourse = ref({
  name: "高级软件工程",
  room: "第九教学楼 402",
  time: "08:30 - 10:05",
});

const nextCourse = ref({
  name: "专业英语听说",
  room: "第五教学楼 201",
  time: "10:25 - 12:00",
});

const toolList = ref([
  {
    name: "课表查询",
    icon: "/static/icons/functionIcon/课表查询.png",
    path: "/pages/timetable/index",
  },
  {
    name: "成绩查询",
    icon: "/static/icons/functionIcon/成绩查询.png",
    path: "/pages/score/index",
  },
  {
    name: "考试安排",
    icon: "/static/icons/functionIcon/考试安排.png",
    path: "/pages/examPlan/index",
  },
  {
    name: "教务公告",
    icon: "/static/icons/functionIcon/教务公告.png",
    path: "/pages/educateNotice/index",
  },
  {
    name: "班级主页",
    icon: "/static/icons/functionIcon/班级.png",
    path: "/pages/education/class",
  },
]);

const funcList = ref([
  {
    title: "成绩一键查",
    desc: "智能统计加权平均分",
    type: "main",
    icon: "",
    path: "/pages/otherFunction/queryScore",
  },
  {
    title: "选课助手",
    desc: "冲突检测与名额刷新",
    type: "default",
    icon: "",
    path: "/pages/otherFunction/courseHelp",
  },
]);

const routeMap = [
  "/pages/timetable/index", // 索引 0 -> 课表查询
  "/pages/score/index", // 索引 1 -> 成绩查询
  "/pages/examPlan/index", // 索引 2 -> 考试安排
  "/pages/educateNotice/index", // 索引 3 -> 教务公告
];

const getPageData = () => {
  console.log("页面数据加载完成");
};

const switchTab = (e) => {
  const index = e.currentTarget.dataset.index;
  activeTab.value = index;
  const targetUrl = routeMap[index];
  uni.navigateTo({
    url: targetUrl,
  });
};

const goPage = (url) => {
  if (url) {
    uni.navigateTo({ url });
  }
};

onMounted(() => {
  getPageData();
});
</script>

<style lang="scss">
/* 全局样式 */
</style>

<style scoped lang="scss">
@import "@/styles/variables.scss";

/* 今日课表样式 */
.today-class-card {
  background-color: $bg-white;
  border-radius: $radius-xl;
  box-shadow: $shadow-sm;
  transition: $transition-base;

  &:hover {
    box-shadow: $shadow-md;
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: $spacing-20;
    margin-bottom: $spacing-20;

    .title {
      font-size: $font-size-xl;
      font-weight: $font-weight-bold;
      color: $text-primary;
    }

    .date-info {
      font-size: $font-size-sm;
      color: $text-regular;
    }
  }

  .card-body {
    padding: 0 $spacing-24 $spacing-24;

    .current-course {
      padding: $spacing-20;
      background-color: $bg-light;
      border-radius: $radius-lg;
      margin-bottom: $spacing-32;

      .course-label {
        font-size: $font-size-base;
        font-weight: $font-weight-medium;
        color: $primary;
        margin-bottom: $spacing-12;
      }

      .course-info {
        display: flex;
        align-items: center;
        margin-bottom: $spacing-12;

        .course-name {
          font-size: $font-size-base;
          font-weight: $font-weight-bold;
          color: $text-primary;
          margin-right: $spacing-16;
        }

        .course-room {
          font-size: $font-size-sm;
          color: $text-regular;
        }
      }

      .course-time {
        font-size: $font-size-xs;
        color: $text-secondary;
      }
    }

    .next-course {
      padding: $spacing-20;
      background-color: rgba($accent-blue, 0.1);
      border-radius: $radius-lg;

      .course-label {
        font-size: $font-size-base;
        font-weight: $font-weight-medium;
        color: $primary;
        margin-bottom: $spacing-12;
      }

      .course-info {
        display: flex;
        align-items: center;
        margin-bottom: $spacing-12;

        .course-name {
          font-size: $font-size-base;
          font-weight: $font-weight-bold;
          color: $text-primary;
          margin-right: $spacing-16;
        }

        .course-room {
          font-size: $font-size-sm;
          color: $text-regular;
        }
      }

      .course-time {
        font-size: $font-size-xs;
        color: $text-secondary;
      }
    }
  }
}

/* 公告样式 */
.notice-button {
  background-color: $bg-white;
  border: 1rpx solid $border-light;
  color: $text-primary;
  transition: $transition-base;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $spacing-28;
  border-radius: $radius-xl;
  box-shadow: $shadow-sm;
  margin-bottom: $spacing-16;
  cursor: pointer;

  .button-content {
    flex: 1;
  }

  .button-title {
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    color: $text-primary;
    margin-bottom: $spacing-8;
    transition: $transition-base;
  }

  .button-desc {
    font-size: $font-size-sm;
    color: $text-regular;
    transition: $transition-base;
  }

  .button-arrow {
    width: 32rpx;
    height: 32rpx;
    margin-left: $spacing-16;
    transition: $transition-base;
  }

  &:hover,
  &:active {
    background-color: $bg-primary;
    border-color: $primary;

    .button-title {
      color: $text-white;
    }

    .button-desc {
      color: rgba(255, 255, 255, 0.85);
    }

    .button-arrow {
      filter: brightness(0) invert(1);
    }
  }
}

/* 主要公告样式 */
.notice-button.main {
  background-color: $bg-primary;
  border-color: $primary;

  .button-title {
    color: $text-white;
  }

  .button-desc {
    color: rgba(255, 255, 255, 0.85);
  }

  .button-arrow {
    filter: brightness(0) invert(1);
  }

  &:hover,
  &:active {
    background-color: darken($bg-primary, 10%);
    border-color: darken($primary, 10%);
  }
}
.h-240 {
  height: 280rpx;
}
</style>
