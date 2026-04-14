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
    <view class="px-24 py-16">
      <view class="bg-white rounded-xl shadow-sm hover-shadow mb-24 transition">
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
      <view class="bg-white rounded-xl shadow-sm hover-shadow mb-24 transition">
        <text class="text-xl font-bold text-primary px-24 py-20">教务工具</text>
        <view class="flex flex-wrap justify-between px-24 pb-24">
          <view
            class="w-48 flex-col-center mb-24 hover-scale"
            v-for="(item, index) in toolList"
            :key="index"
            @click="goPage(item.path)"
          >
            <view
              class="w-128 h-128 rounded-full bg-light flex-center shadow-sm hover-shadow transition"
            >
              <image
                :src="item.icon"
                class="w-64 h-64"
                mode="aspectFit"
              ></image>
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
      <view class="bg-white rounded-xl shadow-sm hover-shadow transition">
        <text class="text-xl font-bold text-primary px-24 py-20">常用功能</text>
        <view class="px-24 pb-24">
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

.sticky {
  position: sticky;
}

.top-0 {
  top: 0;
}

.z-10 {
  z-index: 10;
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

.px-24 {
  padding-left: $spacing-24;
  padding-right: $spacing-24;
}

.py-16 {
  padding-top: $spacing-16;
  padding-bottom: $spacing-16;
}

.mb-24 {
  margin-bottom: $spacing-24;
}

.flex-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.items-center {
  align-items: center;
}

.text-xl {
  font-size: $font-size-xl;
}

.font-bold {
  font-weight: $font-weight-bold;
}

.text-sm {
  font-size: $font-size-sm;
}

.pb-24 {
  padding-bottom: $spacing-24;
}

.p-20 {
  padding: $spacing-20;
}

.rounded-lg {
  border-radius: $border-radius-lg;
}

.bg-light {
  background-color: $bg-light;
}

.text-main {
  color: $primary;
}

.flex {
  display: flex;
}

.mt-12 {
  margin-top: $spacing-12;
}

.ml-16 {
  margin-left: $spacing-16;
}

.text-xs {
  font-size: $font-size-xs;
}

.text-secondary {
  color: $text-secondary;
}

.mb-32 {
  margin-bottom: $spacing-32;
}

.flex-wrap {
  flex-wrap: wrap;
}

.justify-between {
  justify-content: space-between;
}

.w-48 {
  width: 48%;
}

.flex-col-center {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.w-128 {
  width: 128rpx;
}

.h-128 {
  height: 128rpx;
}

.w-64 {
  width: 64rpx;
}

.h-64 {
  height: 64rpx;
}

.mt-8 {
  margin-top: $spacing-8;
}

.text-center {
  text-align: center;
}

.mb-16 {
  margin-bottom: $spacing-16;
}

.mb-48 {
  margin-bottom: $spacing-48;
}
</style>
