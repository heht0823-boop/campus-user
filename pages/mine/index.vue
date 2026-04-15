<template>
  <view class="mine-page">
    <!-- 加载状态 -->
    <view v-if="userStore.isLoading" class="mine-page__loading-wrap">
      <text class="mine-page__loading-text">加载中...</text>
    </view>

    <view v-else class="mine-page__content-wrap">
      <!-- 用户信息卡片 -->
      <view class="mine-page__card-wrap">
        <user-card :user-info="userInfo" @auth-click="goToIdentify" />
      </view>

      <!-- 数据统计 -->
      <view class="mine-page__card-wrap">
        <stat-card :stats="statList" />
      </view>

      <!-- 功能菜单 -->
      <view class="mine-page__card-wrap">
        <menu-list :menu-items="menuList" @item-click="goPage" />
      </view>

      <!-- 帮助客服 -->
      <view class="mine-page__card-wrap">
        <menu-list :menu-items="helpList" @item-click="goPage" />
      </view>

      <!-- 退出登录 -->
      <view class="mine-page__logout-wrap">
        <view class="mine-page__logout-btn" @click="logout">
          退出登录
        </view>
      </view>

      <!-- 版本 -->
      <view class="mine-page__version-text">加里敦大学 · Version 1.0.0</view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useUserStore } from "@/store/user";
import { useAuthStore } from "@/store/auth";
import userCard from "@/components/userCard.vue";
import statCard from "@/components/statCard.vue";
import MenuList from "@/components/menuList.vue";

// 用户 store
const userStore = useUserStore();
const authStore = useAuthStore();

// 计算属性获取用户信息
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

<style scoped lang="scss">
@import '@/styles/variables.scss';

.mine-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding-bottom: 96rpx;

  &__loading-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 400rpx;
    color: $text-tertiary;
  }

  &__loading-text {
    font-size: $font-size-sm;
  }

  &__content-wrap {
    padding: $spacing-16 $spacing-24;
  }

  &__card-wrap {
    margin-bottom: $spacing-24;
    border-radius: $border-radius-lg;
    overflow: hidden;
    box-shadow: $shadow-sm;
  }

  &__logout-wrap {
    margin-bottom: $spacing-32;
  }

  &__logout-btn {
    background-color: #d74258;
    border-radius: $border-radius-lg;
    text-align: center;
    padding: $spacing-24;
    font-size: $font-size-lg;
    font-weight: $font-weight-medium;
    color: $text-white;
    transition: opacity $transition-base;

    &:active {
      opacity: 0.9;
    }
  }

  &__version-text {
    color: $text-tertiary;
    text-align: center;
    padding: $spacing-24;
    margin-bottom: $spacing-48;
    font-size: $font-size-xs;
  }
}
</style>
