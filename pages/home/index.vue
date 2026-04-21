<template>
  <view class="bg-surface">
    <!-- 页面头部 - 玻璃态效果 -->
    <view class="flex-between px-24 py-16 bg-glass">
      <view class="text-2xl text-primary font-bold">首页</view>
      <view class="flex-center" @click="goToMessage">
        <image
          src="/static/icons/notice.png"
          mode="aspectFit"
          class="icon-size"
        />
        <view
          v-if="messageStore.unreadCount > 0"
          class="bg-error rounded-full flex-center text-white text-xs font-bold"
        >
          {{ messageStore.unreadCount > 99 ? "99+" : messageStore.unreadCount }}
        </view>
      </view>
    </view>

    <!-- 搜索栏 -->
    <view class="px-24 py-16">
      <view
        class="flex-center p-20 rounded-xl bg-surface-container-high"
        @click="goTosearch"
      >
        <image
          src="/static/icons/search.png"
          mode="aspectFit"
          class="mr-16 icon-size"
        />
        <text class="text-secondary text-base">搜索功能、动态或公告</text>
      </view>
    </view>

    <!-- 轮播图 -->
    <view class="px-24 mb-16">
      <swiper
        class="rounded-xl overflow-hidden"
        indicator-dots
        circular
        autoplay
        indicator-color="rgba(255, 255, 255, 0.6)"
        indicator-active-color="#fff"
      >
        <swiper-item v-for="item in bannerList" :key="item.id">
          <image
            :src="item.imgUrl"
            mode="aspectFill"
            style="width: 100%; height: 100%"
          />
          <view
            class="p-24"
          >
            <text class="text-white font-bold text-xl">{{ item.title }}</text>
          </view>
        </swiper-item>
      </swiper>
    </view>

    <!-- 通知栏 -->
    <view class="px-24 mb-16">
      <view class="flex-center p-20 bg-surface-container-low rounded-lg">
        <image
          src="/static/icons/speaker.png"
          mode="aspectFit"
          class="mr-16 icon-size"
        />
        <view class="text-base flex-1 text-primary">
          {{ notice }}
        </view>
        <image
          src="/static/icons/arrow-right.png"
          mode="aspectFit"
          class="icon-arrow ml-8"
        />
      </view>
    </view>

    <!-- 功能网格 -->
    <view class="px-24 mb-24">
      <view class="bg-surface-container-lowest rounded-xl p-32">
        <view class="flex flex-wrap">
          <view
            class="flex-col-center w-quarter p-8"
            v-for="item in functionList"
            :key="item.id"
            @click="onFunctionTap"
            :data-path="item.path"
          >
            <view
              class="w-96 h-96 rounded-lg flex-center bg-surface-container"
            >
              <image :src="item.icon" class="w-56 h-56" mode="aspectFit" />
            </view>
            <view class="text-sm mt-12 text-center text-regular">{{
              item.name
            }}</view>
          </view>
        </view>
      </view>
    </view>

    <!-- 最新动态 -->
    <view class="px-24 mb-16">
      <view class="flex-between">
        <view class="text-2xl font-bold text-primary"
          >最新动态</view
        >
        <view class="flex-center" @click="goToMoreNews">
          <text class="text-sm text-secondary mr-8">查看全部</text>
          <image
            src="/static/icons/arrow-right.png"
            mode="aspectFit"
            class="icon-arrow"
          />
        </view>
      </view>
    </view>

    <!-- 动态列表 -->
    <view class="px-24 mb-24">
      <card
        v-for="item in combineList"
        :key="item.id || item.data.id"
        :item="item"
        @click="onNewsTap"
        class="mb-16"
      />
      <empty v-if="combineList.length === 0" content="暂无动态消息" />
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { onShow } from "@dcloudio/uni-app";
import { useHomeStore } from "@/store/home";
import { useMessageStore } from "@/store/message";
import empty from "@/components/empty.vue";
import card from "@/components/card.vue";

const homeStore = useHomeStore();
const messageStore = useMessageStore();

// 功能列表（固定数据）
const functionList = ref([
  {
    id: 1,
    name: "课表查询",
    desc: "查看全学期课程安排",
    icon: "/static/icons/functionIcon/课表查询.png",
    path: "/pages/timetable/index",
  },
  {
    id: 2,
    name: "成绩查询",
    desc: "查询各科成绩与学分",
    icon: "/static/icons/functionIcon/成绩查询.png",
    path: "/pages/score/index",
  },
  {
    id: 3,
    name: "失物招领",
    desc: "发布/查看失物信息",
    icon: "/static/icons/functionIcon/失物招领.png",
    path: "/pages/lost/index",
  },
  {
    id: 4,
    name: "跑腿代办",
    desc: "校园跑腿代办事宜",
    icon: "/static/icons/functionIcon/跑腿代办.png",
    path: "/pages/errand/index",
  },
  {
    id: 5,
    name: "二手交易",
    desc: "校园二手物品交易",
    icon: "/static/icons/functionIcon/二手交易.png",
    path: "/pages/secondhand/index",
  },
  {
    id: 6,
    name: "校园卡",
    desc: "校园卡余额查询",
    icon: "/static/icons/functionIcon/校园卡.png",
    path: "/pages/card/index",
  },
  {
    id: 7,
    name: "意见反馈",
    desc: "问题反馈与建议",
    icon: "/static/icons/functionIcon/意见反馈.png",
    path: "/pages/feedback/index",
  },
  {
    id: 8,
    name: "更多",
    desc: "更多校园服务功能",
    icon: "/static/icons/functionIcon/更多.png",
    path: "",
  },
]);

// 计算属性获取轮播图数据
const bannerList = computed(() => {
  const data = homeStore.banners;
  if (!data || data.length === 0) {
    // 兜底默认数据
    return [
      {
        id: 1,
        title: "艺术学院春季运动会开幕式精彩瞬间",
        imgUrl: "/static/images/banner.png",
      },
    ];
  }
  return data;
});

// 计算属性获取通知栏数据
const notice = computed(() => {
  const data = homeStore.noticeBar;
  if (!data || !data.content) {
    // 兜底默认数据
    return "欢迎使用校园一站式服务平台，祝您生活愉快！";
  }
  return data.content;
});

// 计算属性获取综合流数据
const combineList = computed(() => {
  const data = homeStore.combineList;
  return data;
});

// 页面加载时获取数据
onMounted(async () => {
  try {
    await Promise.all([
      homeStore.fetchHomeData(),
      messageStore.fetchUnreadCount(),
    ]);
  } catch (error) {
    console.error("获取首页数据失败:", error);
    // 错误处理：使用兜底数据，页面不会白屏
  }
});

// 页面显示时获取未读消息数量
onShow(async () => {
  try {
    await messageStore.fetchUnreadCount();
  } catch (error) {
    console.error("获取未读消息数量失败:", error);
  }
});

const onFunctionTap = (e) => {
  const path = e.currentTarget.dataset.path;
  if (path) {
    uni.navigateTo({ url: path });
  } else {
    uni.showToast({
      title: "暂无更多功能",
      icon: "none",
      duration: 1500,
    });
  }
};

const onNewsTap = (e) => {
  const id = e.currentTarget.dataset.id;
  const sourceType = e.currentTarget.dataset.sourceType;
  switch (sourceType) {
    case "lost_found":
      uni.navigateTo({ url: `/pages/lost/detail?id=${id}` });
      break;
    case "errand":
      uni.navigateTo({ url: `/pages/errand/detail?id=${id}` });
      break;
    case "secondhand":
      uni.navigateTo({ url: `/pages/secondhand/detail?id=${id}` });
      break;
    default:
      uni.showToast({
        title: "暂无详情页面",
        icon: "none",
        duration: 1500,
      });
  }
};

const goToMoreNews = () => {
  uni.navigateTo({
    url: "/pages/life/index",
  });
};

const goTosearch = () => {
  uni.navigateTo({
    url: "/pages/search/index",
  });
};

const goToMessage = () => {
  uni.navigateTo({
    url: "/pages/message/index",
  });
};
</script>

<style scoped>

/* 全局样式 */

</style>

<style scoped lang="scss">
@import "@/styles/variables.scss";

/* 页面个性化样式 */
.font-display {
  font-family: $font-family-display;
  letter-spacing: -0.02em;
}
</style>
