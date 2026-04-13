<template>
  <view class="page-container">
    <view class="top-nav flex items-center bg-white p-30">
      <view class="nav-left" @click="goBack">
        <image src="/static/icons/arrow-left.png" class="icon-back"></image>
      </view>
      <view
        class="search-box flex items-center flex-1 bg-gray rounded-full p-20 ml-20"
      >
        <image src="/static/icons/search.png" class="icon-search mr-16"></image>
        <input
          class="search-input flex-1"
          v-model="keyword"
          placeholder="搜索校内服务、资讯..."
          @confirm="onSearch"
        />
      </view>
    </view>

    <!-- 搜索结果展示 -->
    <view v-if="hasSearched" class="search-results">
      <!-- 服务 -->
      <view
        v-if="resultData.services?.length > 0"
        class="card m-20 p-20 rounded-lg shadow-sm mt-20"
      >
        <text class="text-title">相关服务</text>
        <view class="service-grid flex flex-wrap justify-between mt-20">
          <view
            class="service-item w-22 flex flex-column items-center"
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
      <view
        v-if="resultData.articles?.length > 0"
        class="card m-20 p-20 rounded-lg shadow-sm mt-20"
      >
        <view class="flex-between items-center">
          <text class="text-title">相关公告</text>
          <text class="text-desc" @click="viewMore('articles')">更多内容</text>
        </view>
        <view class="article-list flex flex-column mt-20">
          <view
            class="article-item flex flex-column pb-20 border-bottom"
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
      <view
        v-if="resultData.lostFound?.length > 0"
        class="card m-20 p-20 rounded-lg shadow-sm mt-20"
      >
        <view class="flex-between items-center">
          <text class="text-title">失物招领</text>
          <text class="text-desc" @click="viewMore('lostFound')">更多内容</text>
        </view>
        <view class="article-list flex flex-column mt-20">
          <view
            class="article-item flex flex-column pb-20 border-bottom"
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
      <view
        v-if="resultData.errands?.length > 0"
        class="card m-20 p-20 rounded-lg shadow-sm mt-20"
      >
        <view class="flex-between items-center">
          <text class="text-title">跑腿服务</text>
          <text class="text-desc" @click="viewMore('errands')">更多内容</text>
        </view>
        <view class="article-list flex flex-column mt-20">
          <view
            class="article-item flex flex-column pb-20 border-bottom"
            v-for="item in resultData.errands"
            :key="item.id"
            @click="goToErrand(item.id)"
          >
            <text class="text-content">{{ item.title }}</text>
            <view class="flex-between items-center mt-10">
              <text class="text-tip">{{ item.time }} · {{ item.address }}</text>
              <text class="text-price">¥{{ item.price }}</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 二手市场 -->
      <view
        v-if="resultData.secondhand?.length > 0"
        class="card m-20 p-20 rounded-lg shadow-sm mt-20"
      >
        <view class="flex-between items-center">
          <text class="text-title">二手市场</text>
          <text class="text-desc" @click="viewMore('secondhand')"
            >更多内容</text
          >
          >
        </view>
        <view class="secondhand-list flex flex-column mt-20">
          <view
            class="secondhand-item flex pb-20 border-bottom"
            v-for="item in resultData.secondhand"
            :key="item.id"
            @click="goToSecondhand(item.id)"
          >
            <image
              :src="item.cover"
              class="secondhand-cover rounded-md mr-20"
              mode="aspectFill"
            ></image>
            <view
              class="secondhand-info flex-1 flex flex-column justify-between"
            >
              <text class="text-content">{{ item.name }}</text>
              <view class="flex-between items-center mt-10">
                <text class="text-price">¥{{ item.price }}</text>
                <text class="text-tip">{{ item.time }}</text>
              </view>
            </view>
          </view>
        </view>
      </view>

      <!-- 无结果提示 -->
      <view v-if="isEmptyResult" class="empty-result p-50">
        <empty content="暂无搜索结果" />
      </view>
    </view>

    <!-- 默认展示：搜索历史 + 推荐 -->
    <view v-else>
      <view class="card m-20 p-20 rounded-lg shadow-sm mt-20">
        <view class="flex-between items-center">
          <text class="text-title">搜索历史</text>
          <text
            v-if="historyList.length > 0"
            class="text-clear text-error"
            @click="clearHistory"
            >清空</text
          >
        </view>

        <view
          class="history-list flex flex-wrap gap-16 mt-20"
          v-if="historyList.length > 0"
        >
          <text
            class="history-item px-24 py-12 bg-gray rounded-full text-desc"
            v-for="(item, index) in historyList"
            :key="index"
            @click="searchByKeyword(item)"
            >{{ item }}</text
          >
        </view>
        <empty v-else content="暂无搜索历史" />
      </view>

      <view class="card m-20 p-20 rounded-lg shadow-sm mt-20">
        <text class="text-title">服务推荐</text>
        <view class="service-grid flex flex-wrap justify-between mt-20">
          <view
            class="service-item w-22 flex flex-column items-center"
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

    console.log("搜索结果:", res);
    resultData.value = res;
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

<style lang="scss" scoped>
@import "@/styles/common.scss";
@import "@/styles/variables.scss";

.nav-left {
  width: 60rpx;
}

.icon-back {
  width: 32rpx;
  height: 32rpx;
  transition: opacity 0.3s ease;
}

.icon-back:hover {
  opacity: 0.7;
}

.icon-search {
  width: 32rpx;
  height: 32rpx;
  opacity: 0.6;
}

.service-icon {
  width: 60rpx;
  height: 60rpx;
  transition: transform 0.3s ease;
}

.service-item:hover .service-icon {
  transform: scale(1.1);
}

.secondhand-cover {
  width: 120rpx;
  height: 120rpx;
  border-radius: $border-radius-md;
  box-shadow: $shadow-sm;
  transition: transform 0.3s ease;
}

.secondhand-item:hover .secondhand-cover {
  transform: scale(1.05);
}

.w-22 {
  width: 22%;
}

.gap-16 {
  gap: 16rpx;
}

.mr-16 {
  margin-right: 16rpx;
}

.p-50 {
  padding: 100rpx 0;
}

.card {
  background: $bg-white;
  border-radius: $border-radius-lg;
  box-shadow: $shadow-sm;
  border: $border-width solid $border-color;
  transition: all 0.3s ease;
}

.card:hover {
  box-shadow: $shadow-md;
  transform: translateY(-2rpx);
}

.article-item,
.secondhand-item {
  transition: all 0.3s ease;
  cursor: pointer;
}

.article-item:hover,
.secondhand-item:hover {
  background: rgba(0, 0, 0, 0.02);
  padding-left: $spacing-8;
}

.article-item:last-child,
.secondhand-item:last-child {
  border-bottom: none;
}

.search-input {
  font-size: $font-size-md;
  color: $text-main;
  placeholder-color: $text-tip;
}

.history-item {
  transition: all 0.3s ease;
  cursor: pointer;
}

.history-item:hover {
  background: $main-color;
  color: $bg-white;
  transform: translateY(-2rpx);
}

.text-clear {
  transition: color 0.3s ease;
}

.text-clear:hover {
  color: darken($error-color, 10%);
}

.text-desc {
  transition: color 0.3s ease;
}

.text-desc:hover {
  color: $main-color;
}
</style>
