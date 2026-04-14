<template>
  <view class="page-container">
    <!-- 页面头部 -->
    <view class="page-header flex-between px-24 py-16">
      <view class="header-title text-2xl text-main font-bold"
        >校园一站式服务</view
      >
      <view class="header-icon hover-scale" @click="goToMessage">
        <image
          src="/static/icons/notice.png"
          mode="aspectFit"
          class="w-12 h-12"
        />
      </view>
    </view>

    <!-- 搜索栏 -->
    <view class="px-24 py-16">
      <view
        class="search-bar flex-center p-20 rounded-lg bg-light hover-shadow"
        @click="goTosearch"
      >
        <image
          src="/static/icons/search.png"
          mode="aspectFit"
          class="w-10 h-10 mr-16"
        />
        <text class="text-secondary text-base">搜索校内服务、资讯...</text>
      </view>
    </view>

    <!-- 轮播图 -->
    <view class="px-24 pb-16">
      <swiper
        class="banner-swiper rounded-xl overflow-hidden shadow-md"
        indicator-dots
        circular
        autoplay
        indicator-color="rgba(255, 255, 255, 0.6)"
        indicator-active-color="#fff"
      >
        <swiper-item v-for="item in bannerList" :key="item.id">
          <image :src="item.imgUrl" class="banner-img" mode="aspectFill" />
          <view
            class="banner-text text-white font-bold text-xl px-24 py-12 bg-gradient-to-t from-black/50 to-transparent"
          >
            {{ item.title }}
          </view>
        </swiper-item>
      </swiper>
    </view>

    <!-- 通知栏 -->
    <view class="px-24 pb-16">
      <view class="notice-bar flex-center p-20 rounded-lg bg-accent-blue/20">
        <image
          src="/static/icons/speaker.png"
          mode="aspectFit"
          class="w-10 h-10 mr-16 flex-shrink-0"
        />
        <view class="notice-text text-base flex-1 text-primary">
          {{ notice }}
        </view>
      </view>
    </view>

    <!-- 功能网格 -->
    <view class="px-24 pb-24">
      <view class="function-grid bg-white rounded-xl p-32 shadow-sm">
        <view
          class="function-item hover-scale"
          v-for="item in functionList"
          :key="item.id"
          @click="onFunctionTap"
          :data-path="item.path"
        >
          <view
            class="function-icon-box rounded-lg shadow-sm flex-center bg-light hover-shadow"
          >
            <image :src="item.icon" class="function-icon" mode="aspectFit" />
          </view>
          <view class="function-name text-sm mt-12 text-center text-regular">{{
            item.name
          }}</view>
        </view>
      </view>
    </view>

    <!-- 最新动态 -->
    <view class="px-24 pb-16">
      <view class="section-title flex-between items-center mb-16">
        <view class="text-xl font-bold text-primary">最新动态</view>
        <view class="more-box flex-center hover-scale" @click="goToMoreNews">
          <text class="more-btn text-sm text-secondary mr-8">更多内容</text>
          <image
            class="w-8 h-8"
            src="/static/icons/arrow-right.png"
            mode="aspectFit"
          />
        </view>
      </view>
    </view>

    <!-- 动态列表 -->
    <view class="news-list px-24 pb-32">
      <card
        v-for="item in combineList"
        :key="item.id || item.data.id"
        :item="item"
        @click="onNewsTap"
        class="mb-16 hover-shadow"
      />
      <empty v-if="combineList.length === 0" content="暂无动态消息" />
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useHomeStore } from "@/store/home";
import empty from "@/components/empty.vue";
import card from "@/components/card.vue";

const homeStore = useHomeStore();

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
    await homeStore.fetchHomeData();
  } catch (error) {
    console.error("获取首页数据失败:", error);
    // 错误处理：使用兜底数据，页面不会白屏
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
  background: $bg-page;
  padding-bottom: $spacing-96;
}

.page-header {
  background: $bg-card;
  border-bottom: $border-width solid $border-base;
}

.header-icon {
  width: $spacing-64;
  height: $spacing-64;
  display: flex;
  align-items: center;
  justify-content: center;
}

.banner-swiper {
  height: $spacing-360;
}

.banner-img {
  width: 100%;
  height: 100%;
}

.banner-text {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
}

.function-grid {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-16;
}

.function-item {
  width: 25%;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: $spacing-24;
  transition: transform $transition-base;
}

.function-icon-box {
  width: $spacing-96;
  height: $spacing-96;
  transition: all $transition-base;
}

.function-icon {
  width: $spacing-56;
  height: $spacing-56;
}

@media screen and (max-width: $breakpoint-md) {
  .function-icon-box {
    width: $spacing-80;
    height: $spacing-80;
  }

  .function-icon {
    width: $spacing-48;
    height: $spacing-48;
  }
}

@media screen and (max-width: $breakpoint-sm) {
  .function-icon-box {
    width: $spacing-72;
    height: $spacing-72;
  }

  .function-icon {
    width: $spacing-40;
    height: $spacing-40;
  }
}
</style>
