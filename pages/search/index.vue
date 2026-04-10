<template>
  <view class="page-container">
    <view class="top-nav">
      <view class="nav-left" @click="goBack">
        <image src="/static/icons/arrow-left.png" class="icon-back"></image>
      </view>
      <view class="search-box">
        <image src="/static/icons/search.png" class="icon-search"></image>
        <input
          class="search-input"
          placeholder="搜索校内服务、资讯..."
          @input="onInput"
          @confirm="onSearch"
        />
      </view>
    </view>

    <view class="card mt-20">
      <view class="flex justify-between align-center">
        <text class="text-title">搜索历史</text>
        <text
          v-if="historyList.length > 0"
          class="text-clear"
          @click="clearHistory"
          >清空</text
        >
      </view>

      <view class="history-list mt-20" v-if="historyList.length > 0">
        <text
          class="history-item"
          v-for="(item, index) in historyList"
          :key="index"
          @click="searchByKeyword(item)"
          >{{ item }}</text
        >
      </view>
<empty content="暂无搜索历史"/>
    </view>

    <view class="card mt-20">
      <text class="text-title">服务推荐</text>
      <view class="service-grid mt-20">
        <view
          class="service-item"
          v-for="item in serviceList"
          :key="item.id"
          @click="goToService(item.path)"
        >
          <image :src="item.icon" class="service-icon"></image>
          <text class="text-desc mt-10">{{ item.name }}</text>
        </view>
      </view>
    </view>

    <view class="card mt-20">
      <view class="flex justify-between align-center">
        <text class="text-title">热门推荐</text>
        <text class="text-desc" @click="viewMore">更多内容</text>
      </view>
      <view class="article-list mt-20">
        <view
          class="article-item"
          v-for="item in articleList"
          :key="item.id"
          @click="goToArticle(item.id)"
        >
          <text class="text-content">{{ item.title }}</text>
          <text class="text-tip mt-10">{{ item.time }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import empty from '@/components/empty.vue'

const keyword = ref("");
const historyList = ref([]);

const serviceList = ref([
  {
    id: 1,
    name: "课表查询",
    icon: "/static/icons/functionIcon/课表查询.png",
    path: "/pages/edu/timetable/timetable",
  },
  {
    id: 2,
    name: "成绩查询",
    icon: "/static/icons/functionIcon/成绩查询.png",
    path: "/pages/edu/score/score",
  },
  {
    id: 3,
    name: "校园卡",
    icon: "/static/icons/functionIcon/校园卡.png",
    path: "/pages/card/card",
  },
  {
    id: 4,
    name: "失物招领",
    icon: "/static/icons/functionIcon/失物招领.png",
    path: "/pages/life/lost/lost",
  },
]);

const articleList = ref([
  { id: 1, title: "2024春季学期选课指南", time: "3小时前" },
  { id: 2, title: "校园卡挂失与补办流程", time: "1天前" },
  { id: 3, title: "图书馆预约使用说明", time: "2天前" },
]);

onMounted(() => {
  const history = uni.getStorageSync("searchHistory") || [];
  historyList.value = history;
});

const goBack = () => {
  uni.navigateBack();
};

const onInput = (e) => {
  keyword.value = e.detail.value;
};

const onSearch = () => {
  const key = keyword.value.trim();
  if (!key) {
    uni.showToast({ title: "请输入搜索内容", icon: "none" });
    return;
  }
  saveHistory(key);
  uni.showToast({ title: "搜索中...", icon: "loading" });
};

const saveHistory = (key) => {
  let history = [...historyList.value];
  history = history.filter((item) => item !== key);
  history.unshift(key);
  if (history.length > 10) history.pop();

  historyList.value = history;
  uni.setStorageSync("searchHistory", history);
};

const searchByKeyword = (key) => {
  keyword.value = key;
  onSearch();
};

const clearHistory = () => {
  uni.showModal({
    title: "提示",
    content: "确定清空搜索历史？",
    success: (res) => {
      if (res.confirm) {
        historyList.value = [];
        uni.removeStorageSync("searchHistory");
        uni.showToast({ title: "已清空", icon: "success" });
      }
    },
  });
};

const goToService = (path) => {
  uni.navigateTo({ url: path });
};

const viewMore = () => {
  uni.navigateTo({ url: "/pages/article-list/article-list" });
};

const goToArticle = (id) => {
  uni.navigateTo({ url: `/pages/article/article?id=${id}` });
};
</script>

<style scoped>
.top-nav {
  display: flex;
  align-items: center;
  background: #fff;
  padding: 20rpx 30rpx;
}

.nav-left {
  width: 60rpx;
}

.icon-back {
  width: 32rpx;
  height: 32rpx;
}

.search-box {
  flex: 1;
  display: flex;
  align-items: center;
  background: #f5f5f5;
  border-radius: 30rpx;
  padding: 16rpx 24rpx;
  margin-left: 20rpx;
}

.icon-search {
  width: 32rpx;
  height: 32rpx;
  margin-right: 16rpx;
}

.search-input {
  flex: 1;
  font-size: 28rpx;
  color: #333;
}
.text-clear {
  color: #eb5858;
}

.history-list {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.history-item {
  padding: 12rpx 24rpx;
  background: #f5f5f5;
  border-radius: 30rpx;
  font-size: 26rpx;
  color: #666;
}
.service-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}

.service-item {
  width: 22%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.service-icon {
  width: 60rpx;
  height: 60rpx;
}

.article-item {
  display: flex;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
  justify-content: space-between;
  align-items: center;
}

.article-item:last-child {
  border-bottom: none;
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
.mt-10 {
  margin-top: 10rpx;
}
.mt-20 {
  margin-top: 20rpx;
}
.card {
  background: #fff;
  border-radius: 12rpx;
  padding: 20rpx;
  margin: 0 20rpx;
}
.text-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}
.text-desc {
  font-size: 28rpx;
  color: #666;
}
.text-tip {
  font-size: 24rpx;
  color: #999;
}
.text-content {
  font-size: 28rpx;
  color: #333;
  flex: 1;
}
</style>
