<template>
  <view class="page-container bg-gray">
    <!-- 加载状态 -->
    <view v-if="userStore.isLoading" class="loading-container">
      <text>加载中...</text>
    </view>

    <view v-else class="content-wrapper p-16">
      <!-- 用户信息卡片 -->
      <user-card :user-info="userInfo" @auth-click="goToIdentify" />

      <!-- 数据统计 -->
      <stat-card :stats="statList" />

      <!-- 功能菜单 -->
      <menu-list :menu-items="menuList" @item-click="goPage" />

      <!-- 帮助客服 -->
      <menu-list :menu-items="helpList" @item-click="goPage" />

      <!-- 退出登录 -->
      <view class="logout-box mt-32">
        <view class="btn btn-error" @click="logout">退出登录</view>
      </view>

      <!-- 版本 -->
      <view class="text-tip text-center mt-24 mb-48">
        加里敦大学 · Version 1.0.0
      </view>
    </view>
  </view>
</template>

<script setup>
// Vue3 组合式API 写法
import { ref, computed, onMounted } from "vue";
import { useUserStore } from "@/store/user";
import { useAuthStore } from "@/store/auth";
import userCard from "@/components/userCard.vue";
import statCard from "@/components/statCard.vue";
import menuList from "@/components/menuList.vue";

// 用户 store
const userStore = useUserStore();
const authStore = useAuthStore();

// 计算属性获取用户信息，兼容模板中的userInfo引用
const userInfo = computed(() => userStore.profile);

// 响应式数据
const statList = ref([
  { id: 1, name: "我的发布", num: 8 },
  { id: 2, name: "我的收藏", num: 24 },
  { id: 3, name: "我的浏览", num: 169 },
]);

const menuList = ref([
  {
    id: 1,
    name: "实名认证",
    icon: "/static/icons/functionIcon/实名认证.png",
    path: "/pages/mine/queryIdentify",
  },
  {
    id: 2,
    name: "我的订单",
    icon: "/static/icons/functionIcon/我的订单.png",
    path: "",
  },
  {
    id: 3,
    name: "我的消息",
    icon: "/static/icons/functionIcon/我的消息.png",
    path: "/pages/message/index",
  },
  {
    id: 4,
    name: "意见反馈",
    icon: "/static/icons/functionIcon/意见反馈.png",
    path: "/pages/feedback/index",
  },
  {
    id: 5,
    name: "关于我们",
    icon: "/static/icons/functionIcon/关于我们.png",
    path: "",
  },
]);

const helpList = ref([
  {
    id: 1,
    name: "帮助中心",
    icon: "/static/icons/functionIcon/帮助中心.png",
    path: "",
  },
]);

// 页面跳转
const goPage = (path) => {
  if (path) {
    uni.navigateTo({ url: path });
  }
};

// 去实名
const goToIdentify = () => {
  if (!userInfo.value?.is_verified) {
    uni.navigateTo({
      url: "/pages/mine/identify",
    });
  }
};

// 退出登录
const logout = () => {
  uni.showModal({
    title: "提示",
    content: "确定退出登录？",
    success: async (res) => {
      if (res.confirm) {
        try {
          await authStore.logout();
          uni.redirectTo({ url: "/pages/login/index" });
        } catch (error) {
          console.error("退出登录失败:", error);
          uni.removeStorageSync("token");
          uni.redirectTo({ url: "/pages/login/index" });
        }
      }
    },
  });
};

// 页面加载时获取数据
onMounted(async () => {
  try {
    await userStore.fetchProfile();
  } catch (error) {
    console.error("获取用户信息失败:", error);
  }
});
</script>

<style lang="scss" scoped>
@import "@/styles/common.scss";
@import "@/styles/variables.scss";

.page-container {
  min-height: 100vh;
  padding-bottom: 96rpx;
}

.logout-box {
  padding: 0 $spacing-24;
}

.logout-box .btn {
  transition: all 0.3s ease;
}

.logout-box .btn:active {
  transform: scale(0.98);
  opacity: 0.9;
}

.loading-container {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 200rpx;
  color: $text-tip;
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0% {
    opacity: 0.6;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0.6;
  }
}
</style>
