<template>
  <view class="home-page">
    <!-- 页面头部 -->
    <view class="home-page__header">
      <view class="home-page__header-title">校园一站式服务</view>
      <view class="home-page__header-icon" @click="goToMessage">
        <image
          src="/static/icons/notice.png"
          mode="aspectFit"
          class="home-page__icon"
        />
      </view>
    </view>

    <!-- 搜索栏 -->
    <view class="home-page__search-wrap">
      <view class="home-page__search-bar" @click="goTosearch">
        <image
          src="/static/icons/search.png"
          mode="aspectFit"
          class="home-page__search-icon"
        />
        <text class="home-page__search-placeholder">搜索校内服务、资讯...</text>
      </view>
    </view>

    <!-- 轮播图 -->
    <view class="home-page__banner-wrap">
      <swiper
        class="home-page__banner-swiper"
        indicator-dots
        circular
        autoplay
        indicator-color="rgba(255, 255, 255, 0.6)"
        indicator-active-color="#fff"
      >
        <swiper-item v-for="item in bannerList" :key="item.id">
          <image :src="item.imgUrl" mode="aspectFill" class="home-page__banner-image" />
          <view class="home-page__banner-title">{{ item.title }}</view>
        </swiper-item>
      </swiper>
    </view>

    <!-- 通知栏 -->
    <view class="home-page__notice-wrap">
      <view class="home-page__notice-bar">
        <image
          src="/static/icons/speaker.png"
          mode="aspectFit"
          class="home-page__notice-icon"
        />
        <text class="home-page__notice-text">{{ notice }}</text>
      </view>
    </view>

    <!-- 功能网格 -->
    <view class="home-page__func-wrap">
      <view class="home-page__func-card">
        <view
          class="home-page__func-item"
          v-for="item in functionList"
          :key="item.id"
          @click="onFunctionTap"
          :data-path="item.path"
        >
          <view class="home-page__func-icon-wrap">
            <image :src="item.icon" class="home-page__func-icon" mode="aspectFit" />
          </view>
          <text class="home-page__func-name">{{ item.name }}</text>
        </view>
      </view>
    </view>

    <!-- 最新动态 -->
    <view class="home-page__news-header">
      <view class="home-page__news-title">最新动态</view>
      <view class="home-page__more-btn" @click="goToMoreNews">
        <text class="home-page__more-text">更多内容</text>
        <image
          src="/static/icons/arrow-right.png"
          mode="aspectFit"
          class="home-page__arrow-icon"
        />
      </view>
    </view>

    <!-- 动态列表 -->
    <view class="home-page__news-wrap">
      <card
        v-for="item in combineList"
        :key="item.id || item.data.id"
        :item="item"
        @click="onNewsTap"
        class="home-page__news-card"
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
    return "欢迎使用校园一站式服务平台，祝您生活愉快！";
  }
  return data.content;
});

// 计算属性获取综合流数据
const combineList = computed(() => {
  return homeStore.combineList;
});

// 页面加载时获取数据
onMounted(async () => {
  try {
    await homeStore.fetchHomeData();
  } catch (error) {
    console.error("获取首页数据失败:", error);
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
@import '@/styles/variables.scss';

.home-page {
  min-height: 100vh;
  background-color: $bg-page;

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: $spacing-16 $spacing-24;
    background-color: $bg-white;
    border-bottom: $border-width solid $border-light;
  }

  &__header-title {
    font-size: $font-size-2xl;
    font-weight: $font-weight-bold;
    color: $primary;
  }

  &__header-icon {
    width: 64rpx;
    height: 64rpx;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__icon {
    width: 40rpx;
    height: 40rpx;
  }

  &__search-wrap {
    padding: $spacing-16 $spacing-24;
  }

  &__search-bar {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: $spacing-20;
    background-color: rgba($primary, 0.1);
    border-radius: $border-radius-lg;
  }

  &__search-icon {
    width: 40rpx;
    height: 40rpx;
    margin-right: $spacing-16;
  }

  &__search-placeholder {
    font-size: $font-size-sm;
    color: $text-tertiary;
  }

  &__banner-wrap {
    padding: 0 $spacing-24;
    margin-bottom: $spacing-16;
  }

  &__banner-swiper {
    height: 200rpx;
    border-radius: $border-radius-lg;
    overflow: hidden;
    box-shadow: $shadow-sm;
  }

  &__banner-image {
    width: 100%;
    height: 100%;
  }

  &__banner-title {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: $spacing-12 $spacing-24;
    color: $text-white;
    font-weight: $font-weight-bold;
    font-size: $font-size-lg;
    background: linear-gradient(transparent, rgba(0, 0, 0, 0.5));
  }

  &__notice-wrap {
    padding: 0 $spacing-24;
  }

  &__notice-bar {
    display: flex;
    align-items: center;
    padding: $spacing-20;
  }

  &__notice-icon {
    width: 40rpx;
    height: 40rpx;
    margin-right: $spacing-16;
  }

  &__notice-text {
    flex: 1;
    font-size: $font-size-sm;
    color: $primary;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__func-wrap {
    padding: 0 $spacing-24;
  }

  &__func-card {
    background-color: $bg-white;
    border-radius: $border-radius-xl;
    padding: $spacing-32 $spacing-16;
    box-shadow: $shadow-sm;
    display: flex;
    flex-wrap: wrap;
  }

  &__func-item {
    width: 25%;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: $spacing-24;
  }

  &__func-icon-wrap {
    width: 96rpx;
    height: 96rpx;
    background-color: rgba($primary, 0.1);
    border-radius: $border-radius-md;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: $shadow-sm;
  }

  &__func-icon {
    width: 56rpx;
    height: 56rpx;
  }

  &__func-name {
    font-size: $font-size-xs;
    color: $text-secondary;
    margin-top: $spacing-12;
    text-align: center;
  }

  &__news-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: $spacing-24 $spacing-24 $spacing-16;
  }

  &__news-title {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $primary;
  }

  &__more-btn {
    display: flex;
    align-items: center;
  }

  &__more-text {
    font-size: $font-size-xs;
    color: $text-tertiary;
    margin-right: $spacing-8;
  }

  &__arrow-icon {
    width: 24rpx;
    height: 24rpx;
  }

  &__news-wrap {
    padding: 0 $spacing-24 $spacing-24;
  }

  &__news-card {
    margin-bottom: $spacing-16;
  }
}
</style>
