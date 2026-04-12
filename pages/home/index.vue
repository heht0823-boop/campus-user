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

    <view
      class="search-bar flex-center p-20 m-20 rounded-md bg-gray border"
      @click="goTosearch"
    >
      <image
        src="/static/icons/search.png"
        mode="aspectFit"
        class="search-icon mr-20"
      />
      <input
        placeholder="搜索校内服务、资讯..."
        placeholder-class="text-tip"
        class="search-input flex-1"
      />
    </view>

    <swiper
      class="banner-swiper m-30 rounded-lg overflow-hidden"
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

    <view class="notice-bar flex-center p-30 m-20 rounded-md bg-light">
      <image
        src="/static/icons/speaker.png"
        mode="aspectFit"
        class="notice-icon mr-20"
      />
      <view class="notice-text text-content flex-1">{{ notice }}</view>
    </view>

    <view class="function-grid bg-white m-20 rounded-lg p-30">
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
        <view class="function-name text-desc mt-10 text-center">{{
          item.name
        }}</view>
      </view>
    </view>

    <view class="section-title flex-between items-center p-30">
      <view class="text-title">最新动态</view>
      <view class="more-box flex-center" @click="goToMoreNews">
        <text class="more-btn text-desc mr-10">更多内容</text>
        <image
          class="right-icon"
          src="/static/icons/arrow-right.png"
          mode="aspectFit"
        />
      </view>
    </view>

    <view class="news-list" v-if="combineList.length > 0">
      <view
        class="news-item card m-20"
        v-for="item in combineList"
        :key="item.id || item.data.id"
        @click="onNewsTap"
        :data-id="item.data.id"
        :data-source-type="item.source_type"
      >
        <view class="news-header flex-start p-20 pt-30">
          <view
            class="news-tag rounded-sm mr-20"
            :class="{
              tag: true,
              'tag-info': item.source_type === 'lost_found',
              'tag-success': item.source_type === 'errand',
              'tag-warning': item.source_type === 'secondhand',
              'tag-error':
                item.source_type !== 'lost_found' &&
                item.source_type !== 'errand' &&
                item.source_type !== 'secondhand',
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
          <view class="news-time text-tip">{{
            item.data.time || item.data.create_time || "刚刚"
          }}</view>
        </view>
        <view class="news-content flex p-20">
          <view class="news-left flex-1 mr-20">
            <view class="news-title text-content">{{
              item.data.title || item.data.name
            }}</view>
            <view
              class="news-info text-tip mt-20"
              v-if="item.data.desc_content || item.data.content"
              >{{ item.data.desc_content || item.data.content }}</view
            >
          </view>
          <view
            class="news-right rounded-md overflow-hidden"
            v-if="item.data.images && item.data.images.length > 0"
          >
            <image
              :src="item.data.images[0]"
              class="news-img"
              mode="aspectFill"
            />
          </view>
          <view
            class="news-right rounded-md overflow-hidden"
            v-else-if="item.data.cover"
          >
            <image :src="item.data.cover" class="news-img" mode="aspectFill" />
          </view>
        </view>
        <!-- 统计信息在卡片底部 -->
        <view class="news-stat flex items-center p-20 pt-0 border-top">
          <view class="view-comment-box flex-center mr-30">
            <image
              class="icon-eye mr-10"
              src="/static/icons/eye.png"
              mode="aspectFit"
            />
            <text class="text-tip">{{ item.data.view_count || 0 }}</text>
          </view>
          <!-- 只有失物招领和二手交易显示点赞和评论 -->
          <template v-if="item.source_type !== 'errand'">
            <view class="view-comment-box flex-center mr-30">
              <image
                class="icon-comment mr-10"
                src="/static/icons/comment.png"
                mode="aspectFit"
              />
              <text class="text-tip">{{ item.data.comment_count || 0 }}</text>
            </view>
            <view class="view-comment-box flex-center">
              <image
                class="icon-like mr-10"
                src="/static/icons/like.png"
                mode="aspectFit"
              />
              <text class="text-tip">{{ item.data.like_count || 0 }}</text>
            </view>
          </template>
          <!-- 跑腿订单显示价格 -->
          <view v-else class="price-box ml-auto">
            <text class="text-main font-weight-bold"
              >¥{{ item.data.price || 0 }}</text
            >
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

<style scoped>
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

.notice-icon {
  width: 32rpx;
  height: 32rpx;
}

.right-icon {
  width: 32rpx;
  height: 32rpx;
}

.icon-eye {
  width: 28rpx;
  height: 28rpx;
}

.icon-comment {
  width: 28rpx;
  height: 28rpx;
}

.icon-like {
  width: 28rpx;
  height: 28rpx;
}
</style>
