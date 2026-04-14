<template>
  <view class="min-h-screen bg-page">
    <view class="flex items-center bg-white p-30 border-b border-light">
      <view class="w-60" @click="goBack">
        <image src="/static/icons/arrow-left.png" class="w-32 h-32"></image>
      </view>
      <view class="flex items-center flex-1 bg-gray rounded-full p-20 ml-20">
        <image src="/static/icons/search.png" class="w-28 h-28 mr-16"></image>
        <input
          class="flex-1"
          v-model="keyword"
          placeholder="搜索校内服务、资讯..."
          @confirm="onSearch"
        />
      </view>
    </view>

    <!-- 搜索结果展示 -->
    <view v-if="hasSearched">
      <!-- 服务 -->
      <view
        v-if="resultData.services?.length > 0"
        class="bg-white rounded-lg shadow-sm p-20 mb-20 mt-20 mx-20 hover-shadow"
      >
        <text class="text-xl font-bold text-primary">相关服务</text>
        <view class="flex flex-wrap justify-between mt-20">
          <view
            class="w-22 flex flex-col-center"
            v-for="item in resultData.services"
            :key="item.id"
            @click="goToService(item.path)"
          >
            <image :src="getServiceIcon(item.icon)" class="w-64 h-64"></image>
            <text class="text-sm text-secondary mt-10">{{ item.name }}</text>
          </view>
        </view>
      </view>

      <!-- 公告文章 -->
      <view
        v-if="resultData.articles?.length > 0"
        class="bg-white rounded-lg shadow-sm p-20 mb-20 mt-20 mx-20 hover-shadow"
      >
        <view class="flex-between items-center">
          <text class="text-xl font-bold text-primary">相关公告</text>
          <text class="text-sm text-secondary" @click="viewMore('articles')"
            >更多内容</text
          >
        </view>
        <view class="flex flex-col mt-20">
          <view
            class="flex flex-col pb-20 border-b border-light"
            v-for="item in resultData.articles"
            :key="item.id"
            @click="goToArticle(item.id)"
          >
            <text class="text-base text-main">{{ item.title }}</text>
            <text class="text-xs text-secondary mt-10">{{ item.time }}</text>
          </view>
        </view>
      </view>

      <!-- 失物招领 -->
      <view
        v-if="resultData.lostFound?.length > 0"
        class="bg-white rounded-lg shadow-sm p-20 mb-20 mt-20 mx-20 hover-shadow"
      >
        <view class="flex-between items-center">
          <text class="text-xl font-bold text-primary">失物招领</text>
          <text class="text-sm text-secondary" @click="viewMore('lostFound')"
            >更多内容</text
          >
        </view>
        <view class="flex flex-col mt-20">
          <view
            class="flex flex-col pb-20 border-b border-light"
            v-for="item in resultData.lostFound"
            :key="item.id"
            @click="goToLostFound(item.id)"
          >
            <text class="text-base text-main">{{ item.title }}</text>
            <view class="flex mt-10">
              <text class="text-xs text-secondary">{{ item.time }}</text>
              <text class="text-xs text-secondary ml-20">{{ item.place }}</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 跑腿 -->
      <view
        v-if="resultData.errands?.length > 0"
        class="bg-white rounded-lg shadow-sm p-20 mb-20 mt-20 mx-20 hover-shadow"
      >
        <view class="flex-between items-center">
          <text class="text-xl font-bold text-primary">跑腿服务</text>
          <text class="text-sm text-secondary" @click="viewMore('errands')"
            >更多内容</text
          >
        </view>
        <view class="flex flex-col mt-20">
          <view
            class="flex flex-col pb-20 border-b border-light"
            v-for="item in resultData.errands"
            :key="item.id"
            @click="goToErrand(item.id)"
          >
            <text class="text-base text-main">{{ item.title }}</text>
            <view class="flex-between items-center mt-10">
              <text class="text-xs text-secondary"
                >{{ item.time }} · {{ item.address }}</text
              >
              <text class="text-primary font-medium">¥{{ item.price }}</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 二手市场 -->
      <view
        v-if="resultData.secondhand?.length > 0"
        class="bg-white rounded-lg shadow-sm p-20 mb-20 mt-20 mx-20 hover-shadow"
      >
        <view class="flex-between items-center">
          <text class="text-xl font-bold text-primary">二手市场</text>
          <text class="text-sm text-secondary" @click="viewMore('secondhand')"
            >更多内容</text
          >
        </view>
        <view class="flex flex-col mt-20">
          <view
            class="flex pb-20 border-b border-light"
            v-for="item in resultData.secondhand"
            :key="item.id"
            @click="goToSecondhand(item.id)"
          >
            <image
              :src="item.cover"
              class="w-120 h-120 rounded-md mr-20 shadow-sm"
              mode="aspectFill"
            ></image>
            <view class="flex-1 flex flex-col justify-between">
              <text class="text-base text-main">{{ item.name }}</text>
              <view class="flex-between items-center mt-10">
                <text class="text-primary font-medium">¥{{ item.price }}</text>
                <text class="text-xs text-secondary">{{ item.time }}</text>
              </view>
            </view>
          </view>
        </view>
      </view>

      <!-- 无结果提示 -->
      <view v-if="isEmptyResult" class="p-50">
        <empty content="暂无搜索结果" />
      </view>
    </view>

    <!-- 默认展示：搜索历史 + 推荐 -->
    <view v-else>
      <view
        class="bg-white rounded-lg shadow-sm p-20 mb-20 mt-20 mx-20 hover-shadow"
      >
        <view class="flex-between items-center">
          <text class="text-xl font-bold text-primary">搜索历史</text>
          <text
            v-if="historyList.length > 0"
            class="text-sm text-error"
            @click="clearHistory"
            >清空</text
          >
        </view>

        <view class="flex flex-wrap gap-16 mt-20" v-if="historyList.length > 0">
          <text
            class="px-24 py-12 bg-gray rounded-full text-sm text-secondary hover:bg-primary hover:text-white transition"
            v-for="(item, index) in historyList"
            :key="index"
            @click="searchByKeyword(item)"
            >{{ item }}</text
          >
        </view>
        <empty v-else content="暂无搜索历史" />
      </view>

      <view
        class="bg-white rounded-lg shadow-sm p-20 mb-20 mt-20 mx-20 hover-shadow"
      >
        <text class="text-xl font-bold text-primary">服务推荐</text>
        <view class="flex flex-wrap justify-between mt-20">
          <view
            class="w-22 flex flex-col-center"
            v-for="item in recommendServices"
            :key="item.id"
            @click="goToService(item.path)"
          >
            <image :src="item.icon" class="w-64 h-64"></image>
            <text class="text-sm text-secondary mt-10">{{ item.name }}</text>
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

<style lang="scss">
/* 全局样式 */
</style>

<style scoped lang="scss">
@import "@/styles/variables.scss";

/* 页面个性化样式 */
.min-h-screen {
  min-height: 100vh;
}

.flex {
  display: flex;
}

.items-center {
  align-items: center;
}

.bg-white {
  background-color: $bg-white;
}

.p-30 {
  padding: $spacing-32;
}

.border-b {
  border-bottom: $border-width solid $border-light;
}

.border-light {
  border-color: $border-light;
}

.w-60 {
  width: 60rpx;
}

.w-32 {
  width: 32rpx;
}

.h-32 {
  height: 32rpx;
}

.flex-1 {
  flex: 1;
}

.bg-gray {
  background-color: $bg-gray;
}

.rounded-full {
  border-radius: 50%;
}

.p-20 {
  padding: $spacing-20;
}

.ml-20 {
  margin-left: $spacing-20;
}

.w-28 {
  width: 28rpx;
}

.h-28 {
  height: 28rpx;
}

.mr-16 {
  margin-right: $spacing-16;
}

.rounded-lg {
  border-radius: $border-radius-lg;
}

.shadow-sm {
  box-shadow: $shadow-sm;
}

.mb-20 {
  margin-bottom: $spacing-20;
}

.mt-20 {
  margin-top: $spacing-20;
}

.mx-20 {
  margin-left: $spacing-20;
  margin-right: $spacing-20;
}

.text-xl {
  font-size: $font-size-xl;
}

.font-bold {
  font-weight: $font-weight-bold;
}

.text-primary {
  color: $text-primary;
}

.flex-wrap {
  flex-wrap: wrap;
}

.justify-between {
  justify-content: space-between;
}

.w-22 {
  width: 22%;
}

.flex-col-center {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.w-64 {
  width: 64rpx;
}

.h-64 {
  height: 64rpx;
}

.text-sm {
  font-size: $font-size-sm;
}

.text-secondary {
  color: $text-secondary;
}

.mt-10 {
  margin-top: $spacing-10;
}

.flex-col {
  flex-direction: column;
}

.pb-20 {
  padding-bottom: $spacing-20;
}

.text-base {
  font-size: $font-size-base;
}

.text-main {
  color: $primary;
}

.text-xs {
  font-size: $font-size-xs;
}

.flex-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.font-medium {
  font-weight: $font-weight-medium;
}

.w-120 {
  width: 120rpx;
}

.h-120 {
  height: 120rpx;
}

.rounded-md {
  border-radius: $border-radius-md;
}

.justify-between {
  justify-content: space-between;
}

.p-50 {
  padding: $spacing-50;
}

.text-error {
  color: $error-color;
}

.px-24 {
  padding-left: $spacing-24;
  padding-right: $spacing-24;
}

.py-12 {
  padding-top: $spacing-12;
  padding-bottom: $spacing-12;
}

.gap-16 {
  gap: $spacing-16;
}

.hover\:bg-primary:hover {
  background-color: $primary;
}

.hover\:text-white:hover {
  color: $text-white;
}

.transition {
  transition: all 0.3s ease;
}

/* 动画 */
.hover-shadow:hover {
  box-shadow: $shadow-md;
  transform: translateY(-2rpx);
  transition: all 0.3s ease;
}
</style>
