<template>
  <view class="page-container p-20 bg-gray">
    <!-- 加载状态 -->
    <view v-if="userStore.isLoading" class="loading-container">
      <text>加载中...</text>
    </view>

    <view v-else>
      <!-- 用户信息卡片 -->
      <view class="card mb-20 p-30 rounded-lg">
        <view class="user-info flex items-center">
          <view class="avatar-box">
            <image
              class="user-avatar"
              :src="userInfo?.avatar || '/static/icons/avatar.png'"
              mode="aspectFill"
            ></image>
          </view>
          <view class="user-text flex-1 ml-24 flex flex-column justify-center">
            <text class="text-title">{{ userInfo?.nickname || "加载中" }}</text>
            <text class="text-desc mt-10"
              >学号：{{ userInfo?.student_id || "加载中" }} |
              {{ userInfo?.college || "加载中" }}</text
            >
            <text class="auth-tag text-main mt-10" @click="goToIdentify">{{
              userInfo?.is_verified ? "已实名" : "未实名"
            }}</text>
          </view>
        </view>
      </view>

      <!-- 数据统计 -->
      <view class="card mb-20 p-30 rounded-lg">
        <view class="stat-box flex text-center">
          <view
            class="stat-item flex-1 flex flex-column gap-12"
            v-for="item in statList"
            :key="item.id"
          >
            <text class="text-title text-main">{{ item.num }}</text>
            <text class="text-desc mt-10">{{ item.name }}</text>
          </view>
        </view>
      </view>

      <!-- 功能菜单 -->
      <view class="card mb-20 rounded-lg">
        <view
          class="menu-item flex items-center justify-between p-24 border-bottom"
          v-for="item in menuList"
          :key="item.id"
          @click="goPage(item.path)"
        >
          <view class="menu-left flex items-center">
            <view class="menu-icon bg-light rounded-md flex-center">
              <image
                :src="item.icon"
                class="icon-inner"
                mode="aspectFit"
              ></image>
            </view>
            <text class="text-content ml-20">{{ item.name }}</text>
          </view>
        </view>
      </view>

      <!-- 帮助客服 -->
      <view class="card mb-20 rounded-lg">
        <view class="menu-item flex items-center justify-between p-24">
          <view class="menu-left flex items-center">
            <view class="menu-icon bg-light rounded-md flex-center">
              <image
                src="/static/icons/functionIcon/帮助中心.png"
                class="icon-inner"
                mode="aspectFit"
              ></image>
            </view>
            <text class="text-content ml-20">帮助中心</text>
          </view>
        </view>
      </view>

      <!-- 退出登录 -->
      <view class="logout-box mt-40">
        <view
          class="btn-logout flex items-center justify-center h-88 rounded-full bg-error"
          @click="logout"
        >
          <text class="text-logout text-white font-content">退出登录</text>
        </view>
      </view>

      <!-- 版本 -->
      <view class="text-tip text-center mt-30">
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
  padding-bottom: 120rpx;
}

.user-avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: $border-radius-full;
  box-shadow: $shadow-sm;
}

.menu-icon {
  width: 80rpx;
  height: 80rpx;
  transition: all 0.3s ease;
}

.menu-icon:hover {
  transform: scale(1.05);
}

.icon-inner {
  width: 40rpx;
  height: 40rpx;
}

.icon-arrow {
  width: 24rpx;
  height: 24rpx;
  transition: transform 0.3s ease;
}

.menu-item {
  transition: all 0.3s ease;
}

.menu-item:hover {
  background-color: $bg-light;
}

.menu-item:hover .icon-arrow {
  transform: translateX(8rpx);
}

.service-avatar {
  width: 60rpx;
  height: 60rpx;
  border-radius: $border-radius-full;
  box-shadow: $shadow-sm;
}

.logout-box {
  padding: 0 $spacing-30;
}

.btn-logout {
  background: $error-color;
  color: $text-white;
  border-radius: $border-radius-full;
  font-size: $font-content;
  font-weight: $font-weight-bold;
  transition: all 0.3s ease;
  box-shadow: $shadow-sm;
}

.btn-logout:active {
  transform: translateY(0);
  box-shadow: $shadow-sm;
}

.card {
  transition: all 0.3s ease;
}

.card:hover {
  box-shadow: $shadow-md;
  transform: translateY(-2rpx);
}
</style>
