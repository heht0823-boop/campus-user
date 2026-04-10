<template>
  <view class="page-container">
    <view class="top-tabs">
      <view
        class="top-tab"
        :class="activeTab === 0 ? 'active' : ''"
        @click="switchTab"
        :data-index="0"
        >课表查询</view
      >
      <view
        class="top-tab"
        :class="activeTab === 1 ? 'active' : ''"
        @click="switchTab"
        :data-index="1"
        >成绩查询</view
      >
      <view
        class="top-tab"
        :class="activeTab === 2 ? 'active' : ''"
        @click="switchTab"
        :data-index="2"
        >考试安排</view
      >
      <view
        class="top-tab"
        :class="activeTab === 3 ? 'active' : ''"
        @click="switchTab"
        :data-index="3"
        >教务公告</view
      >
    </view>

    <view class="card mt-20">
      <view class="flex justify-between align-center mb-20">
        <text class="text-title">今日课表</text>
        <text class="text-desc"
          >{{ todayInfo.weekText }} · {{ todayInfo.weekNum }}</text
        >
      </view>

      <view class="mb-30">
        <text class="text-main text-content">正在上课</text>
        <view class="flex align-center mt-10">
          <text class="text-content bold">{{ currentCourse.name }}</text>
          <text class="text-desc ml-20">{{ currentCourse.room }}</text>
        </view>
        <text class="text-tip mt-5">{{ currentCourse.time }}</text>
      </view>

      <view>
        <text class="text-main text-content">下一节课</text>
        <view class="flex align-center mt-10">
          <text class="text-content bold">{{ nextCourse.name }}</text>
          <text class="text-desc ml-20">{{ nextCourse.room }}</text>
        </view>
        <text class="text-tip mt-5">{{ nextCourse.time }}</text>
      </view>
    </view>

    <view class="card mt-20">
      <text class="text-title mb-30">教务工具</text>
      <view class="grid-container">
        <view
          class="grid-item"
          v-for="(item, index) in toolList"
          :key="index"
          @click="goPage"
          :data-url="item.path"
        >
          <view class="icon-box bg-light">
            <image :src="item.icon" class="icon-img" mode="aspectFit"></image>
          </view>
          <text class="text-content mt-10">{{ item.title }}</text>
          <text class="text-tip mt-5">{{ item.desc }}</text>
        </view>
      </view>
    </view>

    <view class="card mt-20">
      <text class="text-title mb-30">常用功能</text>
      <view class="common-func">
        <view
          class="func-item"
          :class="item.type === 'main' ? 'bg-main' : ''"
          v-for="(item, index) in funcList"
          :key="index"
          @click="goPage"
          :data-url="item.path"
        >
          <view>
            <text
              :class="item.type === 'main' ? 'text-white' : ''"
              class="text-content"
              >{{ item.title }}</text
            >
            <text
              :class="item.type === 'main' ? 'text-white' : ''"
              class="text-tip mt-5"
              >{{ item.desc }}</text
            >
          </view>
          <image src="/static/icons/arrow-right.png" class="icon-arrow"></image>
        </view>
      </view>
    </view>

    <view class="text-tip text-center mt-30 mb-50">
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
  '/pages/timetable/index',      // 索引 0 -> 课表查询
  '/pages/score/index',           // 索引 1 -> 成绩查询
  '/pages/examPlan/index',            // 索引 2 -> 考试安排
  '/pages/educateNotice/index'           // 索引 3 -> 教务公告
]

const getPageData = () => {
  console.log("页面数据加载完成");
};

const switchTab = (e) => {
  const index = e.currentTarget.dataset.index;
  activeTab.value = index;
  const targetUrl=routeMap[index]
  uni.navigateTo({
  	url:targetUrl
  })
};

const goPage = (e) => {
  const url = e.currentTarget.dataset.url;
  uni.navigateTo({ url });
};

onMounted(() => {
  getPageData();
});
</script>

<style scoped>
.grid-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}

.grid-item {
  width: 48%;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 30rpx;
}

.icon-box {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-img {
  width: 60rpx;
  height: 60rpx;
}

.common-func {
  width: 100%;
}

.func-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30rpx;
  border-radius: 20rpx;
  margin-bottom: 20rpx;
}

.icon-arrow {
  width: 32rpx;
  height: 32rpx;
}

.flex {
  display: flex;
}
.justify-between {
  justify-content: space-between;
}
.align-center {
  align-items: center;
}
.text-center {
  text-align: center;
}
.bold {
  font-weight: bold;
}
.ml-20 {
  margin-left: 20rpx;
}
.mt-5 {
  margin-top: 5rpx;
}
.mt-10 {
  margin-top: 10rpx;
}
.text-white {
  color: #fff;
}
</style>
