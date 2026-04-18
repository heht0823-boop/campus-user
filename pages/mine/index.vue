<template>
  <view class="min-h-screen bg-page pb-96">
    <!-- 加载状态 -->
    <view
      v-if="userStore.isLoading"
      class="flex-center h-200 text-secondary pulse"
    >
      <text>加载中...</text>
    </view>

    <view v-else class="px-24 py-16">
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
      <!-- 用户信息卡片 -->
      <view class="mb-24">
        <user-card :user-info="userInfo" @auth-click="goToIdentify" />
      </view>

      <!-- 数据统计 -->
      <view class="mb-24">
        <stat-card :stats="statList" />
      </view>

      <!-- 功能菜单 -->
      <view class="mb-24">
        <menu-list :menu-items="menuList" @item-click="goPage" />
      </view>

      <!-- 帮助客服 -->
      <view class="mb-32">
        <menu-list :menu-items="helpList" @item-click="goPage" />
      </view>

      <!-- 退出登录 -->
      <view class="mb-32">
        <view
          class="bg-error rounded-xl text-center py-24 text-lg font-medium text-white"
          @click="logout"
        >
          退出登录
        </view>
      </view>

      <!-- 版本 -->
      <view class="text-secondary text-center mb-48">
        加里敦大学 · Version 1.0.0
      </view>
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
import confirmDialog from "@/components/confirmDialog.vue";

// 用户 store
const userStore = useUserStore();
const authStore = useAuthStore();

// 计算属性获取用户信息，兼容模板中的userInfo引用
const userInfo = computed(() => userStore.profile);

// 动态绑定统计数据
const statList = computed(() => [
  { id: 1, name: "我的发布", num: userStore.stats?.publish_count || 0 },
  { id: 2, name: "我的收藏", num: userStore.stats?.collect_count || 0 },
  { id: 3, name: "我的浏览", num: userStore.stats?.view_count || 0 },
]);

// 确认提示框
const confirmDialogData = ref({
  visible: false,
  title: "提示",
  message: "确定退出登录？",
  confirmText: "确定",
  cancelText: "取消",
});

// 处理确认
const handleConfirm = async () => {
  confirmDialogData.value.visible = false;
  try {
    await authStore.logout();
    uni.redirectTo({ url: "/pages/login/index" });
  } catch (error) {
    console.error("退出登录失败:", error);
    uni.removeStorageSync("token");
    uni.redirectTo({ url: "/pages/login/index" });
  }
};

// 处理取消
const handleCancel = () => {
  confirmDialogData.value.visible = false;
};

// 处理关闭
const handleClose = () => {
  confirmDialogData.value.visible = false;
};

const menuList = ref([
  {
    id: 1,
    name: "个人资料",
    icon: "/static/icons/functionIcon/个人资料.png",
    path: "/pages/mine/profile",
  },
  {
    id: 2,
    name: "实名认证",
    icon: "/static/icons/functionIcon/实名认证.png",
    path: "/pages/mine/queryIdentify",
  },
  {
    id: 3,
    name: "我的订单",
    icon: "/static/icons/functionIcon/我的订单.png",
    path: "/pages/mine/orders",
  },
  {
    id: 4,
    name: "我的消息",
    icon: "/static/icons/functionIcon/我的消息.png",
    path: "/pages/message/index",
  },
  {
    id: 5,
    name: "我的评论",
    icon: "/static/icons/functionIcon/我的评论.png",
    path: "/pages/mine/comments",
  },
  {
    id: 6,
    name: "意见反馈",
    icon: "/static/icons/functionIcon/意见反馈.png",
    path: "/pages/feedback/index",
  },
  {
    id: 7,
    name: "关于我们",
    icon: "/static/icons/functionIcon/关于我们.png",
    path: "/pages/mine/about",
  },
]);

const helpList = ref([
  {
    id: 1,
    name: "帮助中心",
    icon: "/static/icons/functionIcon/帮助中心.png",
    path: "/pages/mine/help",
  },
]);

// 页面跳转
const goPage = (path) => {
  if (path) {
    uni.navigateTo({ url: path });
  } else {
    uni.showToast({
      title: "该功能正在开发中",
      icon: "none",
    });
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
  confirmDialogData.value.visible = true;
};

// 页面加载时获取数据
onMounted(async () => {
  try {
    await Promise.all([userStore.fetchProfile(), userStore.fetchStats()]);
  } catch (error) {
    console.error("初始化用户数据失败", error);
  }
});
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

.pb-96 {
  padding-bottom: $spacing-96;
}

.flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

.h-200 {
  height: $spacing-160;
}

.text-secondary {
  color: $text-secondary;
}

.px-24 {
  padding-left: $spacing-24;
  padding-right: $spacing-24;
}

.py-16 {
  padding-top: $spacing-16;
  padding-bottom: $spacing-16;
}

.mb-24 {
  margin-bottom: $spacing-24;
}

.mb-32 {
  margin-bottom: $spacing-32;
}

.rounded-xl {
  border-radius: $border-radius-xl;
}

.text-center {
  text-align: center;
}

.py-24 {
  padding-top: $spacing-24;
  padding-bottom: $spacing-24;
}

.text-lg {
  font-size: $font-size-lg;
}

.font-medium {
  font-weight: $font-weight-medium;
}

.text-white {
  color: $text-white;
}

.mb-48 {
  margin-bottom: $spacing-48;
}

.bg-error {
  background-color: $bg-error;
}

/* 动画 */
.pulse {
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
