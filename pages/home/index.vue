<template>
  <view class="page-container">
    <view class="header">
      <view class="header-title">校园一站式服务</view>
      <view class="header-icon" @click="goToMessage">
        <image
          src="/static/icons/notice.png"
          mode="aspectFit"
          class="icon-bell"
        />
      </view>
    </view>

    <view class="search-bar" @click="goTosearch">
      <image
        src="/static/icons/search.png"
        mode="aspectFit"
        class="search-icon"
      />
      <input
        placeholder="搜索校内服务、资讯..."
        placeholder-class="text-tip"
        class="search-input"
      />
    </view>

    <swiper class="banner-swiper" indicator-dots circular autoplay>
      <swiper-item v-for="item in bannerList" :key="item.id">
        <image :src="item.imgUrl" class="banner-img" mode="aspectFill" />
        <view class="banner-text">{{ item.title }}</view>
      </swiper-item>
    </swiper>

    <view class="notice-bar card">
      <image
        src="/static/icons/speaker.png"
        mode="aspectFit"
        class="notice-icon"
      />
      <view class="notice-text text-content">{{ notice }}</view>
    </view>

    <view class="function-grid">
      <view
        class="function-item"
        v-for="item in functionList"
        :key="item.id"
        @click="onFunctionTap"
        :data-path="item.path"
      >
        <view class="function-icon-box">
          <image :src="item.icon" class="function-icon" mode="aspectFit" />
        </view>
        <view class="function-name text-desc">{{ item.name }}</view>
      </view>
    </view>

    <view class="section-title p-30">
      <view class="text-title">最新动态</view>
      <view class="more-box" @click="goToMoreNews">
        <text class="more-btn">更多内容</text>
        <image
          class="right-icon"
          src="/static/icons/arrow-right.png"
          mode="aspectFit"
        />
      </view>
    </view>

    <view class="news-list" v-if="combineList.length > 0">
      <view
        class="news-item card"
        v-for="item in combineList"
        :key="item.id || item.data.id"
        @click="onNewsTap"
        :data-id="item.data.id"
        :data-source-type="item.source_type"
      >
        <view class="news-header">
          <view
            class="news-tag"
            :style="{
              background:
                item.source_type === 'lost_found'
                  ? '#1296db'
                  : item.source_type === 'errand'
                    ? '#4caf50'
                    : item.source_type === 'secondhand'
                      ? '#ff9800'
                      : '#9c27b0',
              color: '#ffffff',
            }"
            >{{
              item.source_type === "lost_found"
                ? "失物招领"
                : item.source_type === "errand"
                  ? "跑腿代办"
                  : item.source_type === "secondhand"
                    ? "二手交易"
                    : "其他"
            }}</view
          >
          <view class="news-time text-tip">{{ item.data.time || "刚刚" }}</view>
        </view>
        <view class="news-content">
          <view class="news-left">
            <view class="news-title text-content">{{
              item.data.title || item.data.name
            }}</view>
            <view
              class="news-info text-tip mt-20"
              v-if="item.data.desc_content || item.data.content"
              >{{ item.data.desc_content || item.data.content }}</view
            >
            <view class="news-stat mt-20">
              <view class="view-comment-box">
                <image
                  class="icon-arrow"
                  src="/static/icons/eye.png"
                  mode="aspectFit"
                />
                <text class="text-tip">{{ item.data.view_count || 0 }}</text>
              </view>
              <view class="view-comment-box">
                <image
                  class="icon-arrow"
                  src="/static/icons/comment.png"
                  mode="aspectFit"
                />
                <text class="text-tip">{{ item.data.comment_count || 0 }}</text>
              </view>
              <view class="view-comment-box">
                <image
                  class="icon-arrow"
                  src="/static/icons/like.png"
                  mode="aspectFit"
                />
                <text class="text-tip">{{ item.data.like_count || 0 }}</text>
              </view>
            </view>
          </view>
          <view
            class="news-right"
            v-if="item.data.images && item.data.images.length > 0"
          >
            <image
              :src="item.data.images[0]"
              class="news-img"
              mode="aspectFill"
            />
          </view>
          <view class="news-right" v-else-if="item.data.cover">
            <image :src="item.data.cover" class="news-img" mode="aspectFill" />
          </view>
        </view>
      </view>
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
  if (!data || !data.text) {
    // 兜底默认数据
    return "欢迎使用校园一站式服务平台，祝您生活愉快！";
  }
  return data.text;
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
      homeStore.fetchCombineList({ page: 1, size: 10, type: "all" }),
    ]);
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

<style scoped>
/* 可选：为根容器添加基本样式 */
.page-container {
  min-height: 100vh;
  background-color: #f8f8f8;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 30rpx;
  background: #fff;
}
.header-title {
  font-size: 40rpx;
  font-weight: bold;
  color: #1296db;
}
.icon-bell {
  width: 40rpx;
  height: 40rpx;
}

.search-bar {
  display: flex;
  align-items: center;
  background: #f5f5f5;
  border-radius: 40rpx;
  margin: 20rpx 30rpx;
  padding: 20rpx 30rpx;
  border: 1rpx solid #aba8a8;
}
.search-icon {
  width: 32rpx;
  height: 32rpx;
  margin-right: 20rpx;
}
.search-input {
  flex: 1;
  font-size: 32rpx;
}

.banner-swiper {
  width: 90%;
  margin: 0 auto;
  height: 360rpx;
  border-radius: 20rpx;
  overflow: hidden;
}
.banner-img {
  width: 100%;
  height: 100%;
}
.banner-text {
  position: absolute;
  bottom: 40rpx;
  left: 30rpx;
  color: #fff;
  font-size: 34rpx;
  font-weight: bold;
}

.notice-bar {
  display: flex;
  align-items: center;
  margin: 20rpx;
  padding: 20rpx 30rpx;
  background: #e8f4f8;
}
.notice-icon {
  width: 32rpx;
  height: 32rpx;
  font-size: 32rpx;
  margin-right: 20rpx;
}

.function-grid {
  display: flex;
  flex-wrap: wrap;
  background: #fff;
  margin: 20rpx;
  border-radius: 20rpx;
  padding: 30rpx 0;
}
.function-item {
  width: 25%;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 30rpx;
}
.function-icon-box {
  width: 100rpx;
  height: 100rpx;
  background: #fff;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}
.function-icon {
  width: 56rpx;
  height: 56rpx;
}
.function-name {
  margin-top: 10rpx;
  text-align: center;
}

.section-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.more-box {
  display: flex;
  justify-content: center;
  align-items: center;
}

.more-btn {
  font-size: 28rpx;
  color: #767373;
  margin-right: 1rpx;
}

.right-icon {
  width: 32rpx;
  height: 32rpx;
}

.news-item {
  margin: 20rpx;
}
.news-header {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
}
.news-tag {
  font-size: 24rpx;
  padding: 4rpx 12rpx;
  border-radius: 8rpx;
  margin-right: 20rpx;
}
.news-time {
  font-size: 26rpx;
}
.news-content {
  display: flex;
  justify-content: space-between;
}
.news-left {
  flex: 1;
  margin-right: 20rpx;
}
.news-right {
  width: 180rpx;
  height: 180rpx;
}
.news-img {
  width: 100%;
  height: 100%;
  border-radius: 12rpx;
}
.news-stat {
  display: flex;
}
.view-comment-box {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-left: 8px;
}
.ml-20 {
  margin-left: 20rpx;
}
</style>
