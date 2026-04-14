<template>
  <view class="page-container bg-page">
    <!-- 顶部导航栏 -->
    <view class="top-tabs bg-white shadow-sm">
      <view
        class="top-tab flex-center"
        :class="activeTab === 0 ? 'active' : ''"
        @click="switchTab"
        :data-index="0"
      >
        课表查询
      </view>
      <view
        class="top-tab flex-center"
        :class="activeTab === 1 ? 'active' : ''"
        @click="switchTab"
        :data-index="1"
      >
        成绩查询
      </view>
      <view
        class="top-tab flex-center"
        :class="activeTab === 2 ? 'active' : ''"
        @click="switchTab"
        :data-index="2"
      >
        考试安排
      </view>
      <view
        class="top-tab flex-center"
        :class="activeTab === 3 ? 'active' : ''"
        @click="switchTab"
        :data-index="3"
      >
        教务公告
      </view>
    </view>

    <!-- 今日课表卡片 -->
    <view class="px-24 py-16">
      <view class="card rounded-xl shadow-sm hover-shadow mb-24">
        <view class="flex-between items-center mb-20 px-24 py-20">
          <text class="text-xl font-bold text-primary">今日课表</text>
          <text class="text-sm text-regular"
            >{{ todayInfo.weekText }} · {{ todayInfo.weekNum }}</text
          >
        </view>

        <view class="px-24 pb-24">
          <view class="mb-32 p-20 rounded-lg bg-light">
            <text class="text-main text-base font-medium">正在上课</text>
            <view class="flex items-center mt-12">
              <text class="text-base font-bold text-primary">{{
                currentCourse.name
              }}</text>
              <text class="text-sm text-regular ml-16">{{
                currentCourse.room
              }}</text>
            </view>
            <text class="text-xs text-secondary mt-12">{{
              currentCourse.time
            }}</text>
          </view>

          <view class="p-20 rounded-lg bg-accent-blue/10">
            <text class="text-main text-base font-medium">下一节课</text>
            <view class="flex items-center mt-12">
              <text class="text-base font-bold text-primary">{{
                nextCourse.name
              }}</text>
              <text class="text-sm text-regular ml-16">{{
                nextCourse.room
              }}</text>
            </view>
            <text class="text-xs text-secondary mt-12">{{
              nextCourse.time
            }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 教务工具 -->
    <view class="px-24 pb-16">
      <view class="card rounded-xl shadow-sm hover-shadow mb-24">
        <text class="text-xl font-bold text-primary px-24 py-20">教务工具</text>
        <view class="grid-container px-24 pb-24">
          <view
            class="grid-item flex-col-center hover-scale"
            v-for="(item, index) in toolList"
            :key="index"
            @click="goPage(item.path)"
          >
            <view
              class="icon-box rounded-full bg-light flex-center shadow-sm hover-shadow"
            >
              <image :src="item.icon" class="icon-img" mode="aspectFit"></image>
            </view>
            <text class="text-base font-medium mt-12 text-primary">{{
              item.title
            }}</text>
            <text class="text-xs text-secondary mt-8 text-center">{{
              item.desc
            }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 常用功能 -->
    <view class="px-24 pb-24">
      <view class="card rounded-xl shadow-sm hover-shadow">
        <text class="text-xl font-bold text-primary px-24 py-20">常用功能</text>
        <view class="common-func px-24 pb-24">
          <func-button
            v-for="(item, index) in funcList"
            :key="index"
            :title="item.title"
            :desc="item.desc"
            :variant="item.type === 'main' ? 'primary' : 'default'"
            size="md"
            @click="goPage(item.path)"
            class="mb-16 hover-scale"
          />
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
import funcButton from "@/components/funcButton.vue";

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
    title: "课表查询",
    desc: "全学期课程安排",
    icon: "/static/icons/functionIcon/课表查询.png",
    path: "/pages/timetable/index",
  },
  {
    title: "成绩查询",
    desc: "各科成绩及学分",
    icon: "/static/icons/functionIcon/成绩查询.png",
    path: "/pages/score/index",
  },
  {
    title: "考试安排",
    desc: "期中/期末考场号",
    icon: "/static/icons/functionIcon/考试安排.png",
    path: "/pages/examPlan/index",
  },
  {
    title: "教务公告",
    desc: "选课、评教通知",
    icon: "/static/icons/functionIcon/教务公告.png",
    path: "/pages/educateNotice/index",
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

/* ================================== 全局样式（不带 scoped，让工具类生效）
================================== */
<style lang="scss">
/* 这里什么都不用写！因为 App.vue 已经引过了 */
</style>

/* ================================== 页面自身样式（带 scoped，自己写）
================================== */
<style scoped lang="scss">
/* 只需要引入变量，不要引入整个 index.scss */
@import "@/styles/variables.scss";

.page-container {
  min-height: 100vh;
}

.top-tabs {
  display: flex;
  border-bottom: $border-width solid $border-light;
  overflow-x: auto;
  white-space: nowrap;
  position: sticky;
  top: 0;
  z-index: 10;
}

.top-tab {
  flex: 1;
  padding: $spacing-20 0;
  font-size: $font-base;
  color: $text-regular;
  position: relative;
  transition: all $transition-base;
  min-width: 25%;
}

.top-tab.active {
  color: $primary;
  font-weight: $font-weight-medium;
}

.top-tab.active::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 40rpx;
  height: 4rpx;
  background-color: $primary;
  border-radius: 2rpx;
}

.card {
  background: $bg-white;
  transition: all $transition-base;
}

.grid-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}

.grid-item {
  width: 48%;
  margin-bottom: $spacing-24;
  transition: all $transition-base;
}

.icon-box {
  width: 128rpx;
  height: 128rpx;
  transition: all $transition-base;
}

.icon-img {
  width: 64rpx;
  height: 64rpx;
}

.common-func {
  width: 100%;
}
</style>
