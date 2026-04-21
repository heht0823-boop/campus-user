<template>
  <view class="bg-page">
    <!-- 顶部导航栏 -->
    <view
      class="flex border-light bg-white shadow-sm"
    >
      <view
        class="flex-1 flex-center py-20 text-base text-regular"
        :class=""
        @click="switchTab"
        :data-index="0"
      >
        课表查询
        <view
          v-if="activeTab === 0"
          class="bg-primary rounded-full"
        ></view>
      </view>
      <view
        class="flex-1 flex-center py-20 text-base text-regular"
        :class=""
        @click="switchTab"
        :data-index="1"
      >
        成绩查询
        <view
          v-if="activeTab === 1"
          class="bg-primary rounded-full"
        ></view>
      </view>
      <view
        class="flex-1 flex-center py-20 text-base text-regular"
        :class=""
        @click="switchTab"
        :data-index="2"
      >
        考试安排
        <view
          v-if="activeTab === 2"
          class="bg-primary rounded-full"
        ></view>
      </view>
      <view
        class="flex-1 flex-center py-20 text-base text-regular"
        :class=""
        @click="switchTab"
        :data-index="3"
      >
        教务公告
        <view
          v-if="activeTab === 3"
          class="bg-primary rounded-full"
        ></view>
      </view>
    </view>

    <!-- 今日课表卡片 -->
    <view class="px-24 mt-12">
      <view class="bg-white rounded-xl shadow-sm mb-24">
        <view class="flex-between p-20 mb-20">
          <text class="text-xl font-bold text-primary">今日课表</text>
          <text class="text-sm text-regular"
            >{{ todayInfo.weekText }} · {{ todayInfo.weekNum }}</text
          >
        </view>

        <view class="px-24">
          <view class="p-20 bg-light rounded-lg mb-32">
            <text class="text-base font-medium text-primary mb-12">正在上课</text>
            <view class="flex mb-12">
              <text class="text-base font-bold text-primary mr-16">{{ currentCourse.name }}</text>
              <text class="text-sm text-regular">{{ currentCourse.room }}</text>
            </view>
            <text class="text-xs text-secondary">{{ currentCourse.time }}</text>
          </view>

          <view class="p-20 rounded-lg">
            <text class="text-base font-medium text-primary mb-12">下一节课</text>
            <view class="flex mb-12">
              <text class="text-base font-bold text-primary mr-16">{{ nextCourse.name }}</text>
              <text class="text-sm text-regular">{{ nextCourse.room }}</text>
            </view>
            <text class="text-xs text-secondary">{{ nextCourse.time }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 教务工具 -->
    <view class="px-12">
      <view class="bg-white rounded-xl p-32 shadow-sm flex flex-wrap">
        <view
          class="w-quarter flex-col-center mb-24 p-12"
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
      <view class="bg-white rounded-xl shadow-sm">
        <text class="text-xl font-bold text-primary px-24 py-20">常用功能</text>
        <view class="px-24">
          <view
            v-for="(item, index) in funcList"
            :key="index"
            class="flex p-28 rounded-xl shadow-sm mb-16 border border-light"
            :class=""
            @click="goPage(item.path)"
          >
            <view class="flex-1">
              <text class="text-base font-medium mb-8" :class="">{{ item.title }}</text>
              <text class="text-sm" :class="">{{ item.desc }}</text>
            </view>
            <image
              src="/static/icons/arrow-right.png"
              class="ml-16"
              :class=""
            ></image>
          </view>
        </view>
      </view>
    </view>

    <!-- 底部提示 -->
    <view class="text-xs text-secondary text-center">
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

<style scoped>

/* 全局样式 */

</style>

<style scoped lang="scss">
@import "@/styles/variables.scss";

.h-280 {
  height: 280rpx;
}

.w-32 {
  width: 32rpx;
}

.h-32 {
  height: 32rpx;
}

.p-12 {
  padding: 12rpx;
}

.items-center {
  align-items: center;
}

.opacity-80 {
  opacity: 0.8;
}
</style>
