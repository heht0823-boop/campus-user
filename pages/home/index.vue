<template>
  <view class="page-container">
    <view class="page-header flex-between">
      <view class="header-title text-title text-main">校园一站式服务</view>
      <view class="header-icon" @click="goToMessage">
        <image
          src="/static/icons/notice.png"
          mode="aspectFit"
          class="icon-bell"
        />
      </view>
    </view>

    <view class="p-16">
      <view
        class="search-bar flex-center p-24 rounded-md bg-gray border"
        @click="goTosearch"
      >
        <image
          src="/static/icons/search.png"
          mode="aspectFit"
          class="search-icon mr-16"
        />
        <input
          placeholder="搜索校内服务、资讯..."
          placeholder-class="text-tip"
          class="search-input flex-1"
        />
      </view>
    </view>

    <view class="p-16">
      <swiper
        class="banner-swiper rounded-lg overflow-hidden"
        indicator-dots
        circular
        autoplay
      >
        <swiper-item v-for="item in bannerList" :key="item.id">
          <image :src="item.imgUrl" class="banner-img" mode="aspectFill" />
          <view class="banner-text text-white font-weight-bold">{{
            item.title
          }}</view>
        </swiper-item>
      </swiper>
    </view>

    <view class="p-16">
      <view class="notice-bar flex-center p-24 rounded-md bg-light">
        <image
          src="/static/icons/speaker.png"
          mode="aspectFit"
          class="notice-icon mr-16"
        />
        <view class="notice-text text-content flex-1">{{ notice }}</view>
      </view>
    </view>

    <view class="p-16">
      <view class="function-grid bg-white rounded-lg p-32">
        <view
          class="function-item"
          v-for="item in functionList"
          :key="item.id"
          @click="onFunctionTap"
          :data-path="item.path"
        >
          <view class="function-icon-box rounded-lg shadow-sm flex-center">
            <image :src="item.icon" class="function-icon" mode="aspectFit" />
          </view>
          <view class="function-name text-desc mt-8 text-center">{{
            item.name
          }}</view>
        </view>
      </view>
    </view>

    <view class="p-16">
      <view class="section-title flex-between items-center">
        <view class="text-title">最新动态</view>
        <view class="more-box flex-center" @click="goToMoreNews">
          <text class="more-btn text-desc mr-8">更多内容</text>
          <image
            class="right-icon"
            src="/static/icons/arrow-right.png"
            mode="aspectFit"
          />
        </view>
      </view>
    </view>

    <view class="news-list" v-if="combineList.length > 0">
      <card
        v-for="item in combineList"
        :key="item.id || item.data.id"
        :item="item"
        @click="onNewsTap"
      />
    </view>
    <view class="news-list" v-else>
      <empty content="暂无动态消息" />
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

<style scoped lang="scss">
/* 可选：为根容器添加基本样式 */
.banner-swiper {
  height: 360rpx;
}

.banner-img {
  width: 100%;
  height: 100%;
}

.banner-text {
  position: absolute;
  bottom: 40rpx;
  left: 30rpx;
  font-size: 34rpx;
}

.function-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
}

.function-item {
  width: 25%;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 30rpx;
  transition: transform 0.3s ease;
}

.function-item:active {
  transform: scale(0.95);
}

.function-icon-box {
  width: 100rpx;
  height: 100rpx;
  background: $bg-light;

  border: $border-width solid $border-color;
  box-shadow: $shadow-sm;
  transition: all 0.3s ease;
}

.function-item:active .function-icon-box {
  box-shadow: $shadow-md;
  transform: scale(1.05);
  background: $bg-main;
}

.function-item:active .function-icon {
  filter: brightness(0) invert(1);
}

/* 响应式设计 */
@media screen and (max-width: $breakpoint-md) {
  .function-icon-box {
    width: 80rpx;
    height: 80rpx;
  }

  .function-icon {
    width: 48rpx;
    height: 48rpx;
  }
}

@media screen and (max-width: $breakpoint-sm) {
  .function-icon-box {
    width: 72rpx;
    height: 72rpx;
  }

  .function-icon {
    width: 40rpx;
    height: 40rpx;
  }
}

.function-icon {
  width: 56rpx;
  height: 56rpx;
}

.news-right {
  width: 160rpx;
  height: 160rpx;
}

.news-img {
  width: 100%;
  height: 100%;
}

.icon-bell {
  width: 40rpx;
  height: 40rpx;
}

.search-icon {
  width: 32rpx;
  height: 32rpx;
}

.right-icon {
  width: 32rpx;
  height: 32rpx;
}
</style>
