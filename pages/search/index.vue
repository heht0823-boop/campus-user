<template>
  <view class="min-h-screen bg-page">
    <view class="flex bg-white p-32 border-b border-light">
      <!-- AI搜索按钮 -->
      <view
        class="ai-search-btn rounded-full flex items-center justify-center px-32 py-20 mr-20"
        :class="{ 'ai-search-btn--active': isAiSearchActive }"
        @click="toggleAiSearch"
      >
        <text class="text-sm" :class="{ 'text-white': isAiSearchActive }"
          >AI搜索</text
        >
      </view>
      <view class="flex flex-1 bg-gray rounded-lg p-20">
        <image src="/static/icons/search.png" class="icon-size mr-16"></image>
        <input
          class="flex-1"
          v-model="keyword"
          placeholder="搜索校内服务、资讯..."
          @confirm="onSearch"
          confirm-type="search"
        />
      </view>
    </view>

    <!-- AI搜索结果/加载状态 -->
    <view
      v-if="isAiSearching"
      class="bg-white rounded-lg shadow-sm p-20 mb-20 mt-20 mx-20"
    >
      <view class="flex items-center">
        <view v-if="isAiLoading" class="ai-loading mr-20">
          <view class="ai-loading__spinner"></view>
        </view>
        <text class="text-secondary" v-if="isAiLoading">正在输入...</text>
        <text class="text-main" v-else-if="aiSearchResult.description">{{
          aiSearchResult.description
        }}</text>
        <text class="text-main" v-else-if="aiSearchResult.content">{{
          aiSearchResult.content
        }}</text>
      </view>
    </view>

    <!-- 确认提示框 -->
    <confirm-dialog
      :visible="confirmDialogData.visible"
      :title="confirmDialogData.title"
      :message="confirmDialogData.message"
      :confirm-text="confirmDialogData.confirmText"
      :cancel-text="confirmDialogData.cancelText"
      @confirm="handleConfirm"
      @cancel="handleCancel"
      @close="handleClose"
    />

    <!-- 搜索结果展示 -->
    <view v-if="hasSearched">
      <!-- 加载状态 -->
      <view v-if="isLoading" class="flex justify-center items-center p-48">
        <text class="text-secondary">搜索中...</text>
      </view>

      <view v-else>
        <!-- 服务 -->
        <view
          v-if="resultData.services?.length > 0"
          class="bg-white rounded-lg shadow-sm p-20 mb-20 mt-20 mx-20"
        >
          <text class="text-xl font-bold text-primary">相关服务</text>
          <view class="flex flex-wrap justify-between mt-20">
            <view
              class="flex-1 flex flex-col mx-8"
              v-for="item in resultData.services"
              :key="item.id"
              @click="goToService(item.path)"
            >
              <image :src="getServiceIcon(item.icon)" class="w-64 h-64"></image>
              <text class="text-sm text-secondary mt-8">{{ item.name }}</text>
            </view>
          </view>
        </view>

        <!-- 公告文章 -->
        <view
          v-if="resultData.articles?.length > 0"
          class="bg-white rounded-lg shadow-sm p-20 mb-20 mt-20 mx-20"
        >
          <view class="flex justify-between items-center">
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
              <text class="text-xs text-secondary mt-8">{{ item.time }}</text>
            </view>
          </view>
        </view>

        <!-- 失物招领 -->
        <view
          v-if="resultData.lostFound?.length > 0"
          class="bg-white rounded-lg shadow-sm p-20 mb-20 mt-20 mx-20"
        >
          <view class="flex justify-between items-center">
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
              <view class="flex mt-8">
                <text class="text-xs text-secondary">{{ item.time }}</text>
                <text class="text-xs text-secondary ml-20">{{
                  item.place
                }}</text>
              </view>
            </view>
          </view>
        </view>

        <!-- 跑腿 -->
        <view
          v-if="resultData.errands?.length > 0"
          class="bg-white rounded-lg shadow-sm p-20 mb-20 mt-20 mx-20"
        >
          <view class="flex justify-between items-center">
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
              <view class="flex justify-between items-center mt-8">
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
          class="bg-white rounded-lg shadow-sm p-20 mb-20 mt-20 mx-20"
        >
          <view class="flex justify-between items-center">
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
              <view class="flex-1">
                <text class="text-base text-main">{{ item.name }}</text>
                <view class="flex justify-between items-center mt-8">
                  <text class="text-primary font-medium"
                    >¥{{ item.price }}</text
                  >
                  <text class="text-xs text-secondary">{{ item.time }}</text>
                </view>
              </view>
            </view>
          </view>
        </view>

        <!-- 无结果提示 -->
        <view v-if="isEmptyResult" class="p-48">
          <empty content="暂无搜索结果" />
        </view>
      </view>
    </view>

    <!-- 默认展示：搜索历史 + 推荐 -->
    <view v-else>
      <view class="bg-white rounded-lg shadow-sm p-20 mb-20 mt-20 mx-20">
        <view class="flex justify-between items-center">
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
            class="px-24 py-12 bg-gray rounded-full text-sm text-secondary"
            v-for="(item, index) in historyList"
            :key="index"
            @click="searchByKeyword(item)"
            >{{ item }}</text
          >
        </view>
        <empty v-else content="暂无搜索历史" />
      </view>

      <view class="bg-white rounded-lg shadow-sm p-20 mb-20 mt-20 mx-20">
        <text class="text-xl font-bold text-primary">服务推荐</text>
        <view class="flex flex-wrap justify-between mt-20">
          <view
            class="flex-1 flex flex-col mx-8"
            v-for="item in recommendServices"
            :key="item.id"
            @click="goToService(item.path)"
          >
            <image :src="item.icon" class="w-64 h-64"></image>
            <text class="text-sm text-secondary mt-8">{{ item.name }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import empty from "@/components/empty.vue";
import confirmDialog from "@/components/confirmDialog.vue";
import { useSearchStore } from "@/store/search";
import { useAuthStore } from "@/store/auth";

const keyword = ref("");
const historyList = ref([]);
const hasSearched = ref(false);
const resultData = ref({});
const isLoading = ref(false);

// AI搜索相关
const isAiSearchActive = ref(false);
const isAiSearching = ref(false);
const isAiLoading = ref(false);
const aiSearchResult = ref({});

// 认证状态
const authStore = useAuthStore();

// 确认提示框
const confirmDialogData = ref({
  visible: false,
  title: "提示",
  message: "确定清空搜索历史？",
  confirmText: "确定",
  cancelText: "取消",
});

// 处理确认
const handleConfirm = () => {
  confirmDialogData.value.visible = false;
  historyList.value = [];
  uni.removeStorageSync("searchHistory");
  uni.showToast({ title: "已清空", icon: "success" });
};

// 处理取消
const handleCancel = () => {
  confirmDialogData.value.visible = false;
};

// 处理关闭
const handleClose = () => {
  confirmDialogData.value.visible = false;
};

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

// 切换AI搜索状态
const toggleAiSearch = () => {
  isAiSearchActive.value = !isAiSearchActive.value;
  if (!isAiSearchActive.value) {
    isAiSearching.value = false;
    aiSearchResult.value = {};
  }
};

// 调用AI搜索API
const callAiSearch = async (input) => {
  // 检查是否登录
  if (!authStore.token) {
    uni.showToast({
      title: "请先登录",
      icon: "none",
    });
    uni.navigateTo({ url: "/pages/login/index" });
    return;
  }

  isAiLoading.value = true;
  isAiSearching.value = true;
  aiSearchResult.value = {};

  try {
    const response = await uni.request({
      url: "http://localhost:3000/api/llm/chat",
      method: "POST",
      data: { input: input },
      header: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authStore.token}`,
      },
    });
    console.log(response);
    if (response.code === 200) {
      const result = response.data;
      aiSearchResult.value = result;

      // 处理路由跳转
      if (result.type === "route" && result.target) {
        setTimeout(() => {
          uni.navigateTo({ url: result.target });
          isAiSearching.value = false;
        }, 1000);
      }
    } else if (response.statusCode === 401) {
      // 未授权，需要重新登录
      uni.showToast({
        title: "登录已过期，请重新登录",
        icon: "none",
      });
      uni.navigateTo({ url: "/pages/login/index" });
    } else {
      throw new Error("AI搜索失败");
    }
  } catch (error) {
    console.error("AI搜索失败:", error);
    uni.showToast({
      title: "AI搜索失败",
      icon: "none",
    });
  } finally {
    isAiLoading.value = false;
  }
};

const onSearch = async () => {
  const key = keyword.value.trim();
  if (!key) {
    uni.showToast({ title: "请输入搜索内容", icon: "none" });
    return;
  }

  if (isAiSearchActive.value) {
    // 使用AI搜索
    await callAiSearch(key);
  } else {
    // 使用普通搜索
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
  confirmDialogData.value.visible = true;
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

<style scoped lang="scss">
@import "@/styles/variables.scss";

.min-h-screen {
  min-height: 100vh;
}

.w-60 {
  width: 60rpx;
}

.w-64 {
  width: 64rpx;
}

.h-64 {
  height: 64rpx;
}

.w-120 {
  width: $spacing-120;
}

.h-120 {
  height: $spacing-120;
}

.p-48 {
  padding: $spacing-48;
}

/* AI搜索按钮样式 */
.ai-search-btn {
  background-color: $bg-gray;
  color: $text-secondary;
  transition: $transition-base;
  min-width: 120rpx;
  text-align: center;

  &--active {
    background-color: $primary;
    color: $text-white;
  }
}

/* AI加载动画 */
.ai-loading {
  width: 32rpx;
  height: 32rpx;

  &__spinner {
    width: 100%;
    height: 100%;
    border: 3rpx solid $border-light;
    border-top-color: $primary;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
