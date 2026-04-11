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
          v-model="keyword"
          placeholder="搜索校内服务、资讯..."
          @confirm="onSearch"
        />
      </view>
    </view>

    <!-- 搜索结果展示 -->
    <view v-if="hasSearched" class="search-results">
      <!-- 服务 -->
      <view v-if="resultData.services?.length > 0" class="card mt-20">
        <text class="text-title">相关服务</text>
        <view class="service-grid mt-20">
          <view
            class="service-item"
            v-for="item in resultData.services"
            :key="item.id"
            @click="goToService(item.path)"
          >
            <image
              :src="getServiceIcon(item.icon)"
              class="service-icon"
            ></image>
            <text class="text-desc mt-10">{{ item.name }}</text>
          </view>
        </view>
      </view>

      <!-- 公告文章 -->
      <view v-if="resultData.articles?.length > 0" class="card mt-20">
        <view class="flex justify-between align-center">
          <text class="text-title">相关公告</text>
          <text class="text-desc" @click="viewMore('articles')">更多内容</text>
        </view>
        <view class="article-list mt-20">
          <view
            class="article-item"
            v-for="item in resultData.articles"
            :key="item.id"
            @click="goToArticle(item.id)"
          >
            <text class="text-content">{{ item.title }}</text>
            <text class="text-tip mt-10">{{ item.time }}</text>
          </view>
        </view>
      </view>

      <!-- 失物招领 -->
      <view v-if="resultData.lostFound?.length > 0" class="card mt-20">
        <view class="flex justify-between align-center">
          <text class="text-title">失物招领</text>
          <text class="text-desc" @click="viewMore('lostFound')">更多内容</text>
        </view>
        <view class="article-list mt-20">
          <view
            class="article-item"
            v-for="item in resultData.lostFound"
            :key="item.id"
            @click="goToLostFound(item.id)"
          >
            <text class="text-content">{{ item.title }}</text>
            <view class="flex mt-10">
              <text class="text-tip">{{ item.time }}</text>
              <text class="text-tip ml-20">{{ item.place }}</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 跑腿 -->
      <view v-if="resultData.errands?.length > 0" class="card mt-20">
        <view class="flex justify-between align-center">
          <text class="text-title">跑腿服务</text>
          <text class="text-desc" @click="viewMore('errands')">更多内容</text>
        </view>
        <view class="article-list mt-20">
          <view
            class="article-item"
            v-for="item in resultData.errands"
            :key="item.id"
            @click="goToErrand(item.id)"
          >
            <text class="text-content">{{ item.title }}</text>
            <view class="flex justify-between align-center mt-10">
              <text class="text-tip">{{ item.time }} · {{ item.address }}</text>
              <text class="text-price">¥{{ item.price }}</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 二手市场 -->
      <view v-if="resultData.secondhand?.length > 0" class="card mt-20">
        <view class="flex justify-between align-center">
          <text class="text-title">二手市场</text>
          <text class="text-desc" @click="viewMore('secondhand')"
            >更多内容</text
          >
        </view>
        <view class="secondhand-list mt-20">
          <view
            class="secondhand-item"
            v-for="item in resultData.secondhand"
            :key="item.id"
            @click="goToSecondhand(item.id)"
          >
            <image
              :src="item.cover"
              class="secondhand-cover"
              mode="aspectFill"
            ></image>
            <view class="secondhand-info">
              <text class="text-content">{{ item.name }}</text>
              <view class="flex justify-between align-center mt-10">
                <text class="text-price">¥{{ item.price }}</text>
                <text class="text-tip">{{ item.time }}</text>
              </view>
            </view>
          </view>
        </view>
      </view>

      <!-- 无结果提示 -->
      <view v-if="isEmptyResult" class="empty-result">
        <empty content="暂无搜索结果" />
      </view>
    </view>

    <!-- 默认展示：搜索历史 + 推荐 -->
    <view v-else>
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
        <empty v-else content="暂无搜索历史" />
      </view>

      <view class="card mt-20">
        <text class="text-title">服务推荐</text>
        <view class="service-grid mt-20">
          <view
            class="service-item"
            v-for="item in recommendServices"
            :key="item.id"
            @click="goToService(item.path)"
          >
            <image :src="item.icon" class="service-icon"></image>
            <text class="text-desc mt-10">{{ item.name }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import empty from "@/components/empty.vue";
import { useSearchStore } from "@/store/index";

const keyword = ref("");
const historyList = ref([]);
const hasSearched = ref(false);
const resultData = ref({});
const isLoading = ref(false);

// 推荐服务（固定展示）
const recommendServices = ref([
  {
    id: 1,
    name: "课表查询",
    icon: "/static/icons/functionIcon/课表查询.png",
    path: "/pages/education/index",
  },
  {
    id: 2,
    name: "成绩查询",
    icon: "/static/icons/functionIcon/成绩查询.png",
    path: "/pages/score/index",
  },
  {
    id: 3,
    name: "校园卡",
    icon: "/static/icons/functionIcon/校园卡.png",
    path: "/pages/card/index",
  },
  {
    id: 4,
    name: "失物招领",
    icon: "/static/icons/functionIcon/失物招领.png",
    path: "/pages/lost/index",
  },
]);

// 判断搜索结果是否为空
const isEmptyResult = computed(() => {
  const data = resultData.value;
  return (
    !data.services?.length &&
    !data.articles?.length &&
    !data.lostFound?.length &&
    !data.errands?.length &&
    !data.secondhand?.length
  );
});

// 根据服务icon名称获取图标路径
const getServiceIcon = (iconName) => {
  const iconMap = {
    lost: "/static/icons/functionIcon/失物招领.png",
    timetable: "/static/icons/functionIcon/课表查询.png",
    score: "/static/icons/functionIcon/成绩查询.png",
    card: "/static/icons/functionIcon/校园卡.png",
    lostFound: "/static/icons/functionIcon/失物招领.png",
    errand: "/static/icons/functionIcon/跑腿代办.png",
    secondhand: "/static/icons/functionIcon/二手交易.png",
    educateNotice: "/static/icons/functionIcon/教务公告.png",
    feedback: "/static/icons/functionIcon/意见反馈.png",
  };
  return iconMap[iconName] || "/static/icons/default.png";
};

onMounted(() => {
  const history = uni.getStorageSync("searchHistory") || [];
  historyList.value = history;
});

const goBack = () => {
  uni.navigateBack();
};

const onSearch = async () => {
  const key = keyword.value.trim();
  if (!key) {
    uni.showToast({ title: "请输入搜索内容", icon: "none" });
    return;
  }

  saveHistory(key);
  isLoading.value = true;
  hasSearched.value = true;

  try {
    const SearchStore = useSearchStore();
    const res = await SearchStore.search({ keyword: key });

    if (res.code === 200 && res.data) {
      console.log("搜索结果:", res.data);
      resultData.value = res.data;
    } else {
      resultData.value = {};
    }
  } catch (error) {
    console.error("搜索失败:", error);
    uni.showToast({
      title: error.message || "搜索失败",
      icon: "none",
    });
    resultData.value = {};
  } finally {
    isLoading.value = false;
  }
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

const viewMore = (type) => {
  const pathMap = {
    articles: "/pages/educateNotice/index",
    lostFound: "/pages/lost/index",
    errands: "/pages/errand/index",
    secondhand: "/pages/secondhand/index",
  };
  const path = pathMap[type];
  if (path) {
    uni.navigateTo({ url: path });
  }
};

const goToArticle = (id) => {
  uni.navigateTo({ url: `/pages/educateNotice/detail?id=${id}` });
};

const goToLostFound = (id) => {
  uni.navigateTo({ url: `/pages/lost/detail?id=${id}` });
};

const goToErrand = (id) => {
  uni.navigateTo({ url: `/pages/errand/detail?id=${id}` });
};

const goToSecondhand = (id) => {
  uni.navigateTo({ url: `/pages/secondhand/detail?id=${id}` });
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

.article-list {
  display: flex;
  flex-direction: column;
}

.article-item {
  display: flex;
  flex-direction: column;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
}

.article-item:last-child {
  border-bottom: none;
}

.secondhand-list {
  display: flex;
  flex-direction: column;
}

.secondhand-item {
  display: flex;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
}

.secondhand-item:last-child {
  border-bottom: none;
}

.secondhand-cover {
  width: 120rpx;
  height: 120rpx;
  border-radius: 8rpx;
  margin-right: 20rpx;
}

.secondhand-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.empty-result {
  padding: 100rpx 0;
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

.ml-20 {
  margin-left: 20rpx;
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
}

.text-price {
  font-size: 28rpx;
  color: #eb5858;
  font-weight: bold;
}
</style>
