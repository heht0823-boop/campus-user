<template>
  <view class="page-container">
    <!-- 用户信息卡片 -->
    <view class="card">
      <view class="user-info">
        <view class="avatar-box">
          <image
            class="user-avatar"
            :src="userInfo.avatar"
            mode="aspectFill"
          ></image>
        </view>
        <view class="user-text">
          <text class="text-title">{{ userInfo.nickname }}</text>
          <text class="text-desc mt-10"
            >学号：{{ userInfo.stuId }} | {{ userInfo.college }}</text
          >
          <text class="auth-tag mt-10" @click="goToIdentify">{{ userInfo.authText }}</text>
        </view>
      </view>
    </view>

    <!-- 数据统计 -->
    <view class="card stat-box">
      <view class="stat-item" v-for="item in statList" :key="item.id">
        <text class="text-title text-main">{{ item.num }}</text>
        <text class="text-desc mt-10">{{ item.name }}</text>
      </view>
    </view>

    <!-- 功能菜单 -->
    <view class="card">
      <view
        class="menu-item"
        v-for="item in menuList"
        :key="item.id"
        @click="goPage(item.path)"
      >
        <view class="menu-left">
          <view class="menu-icon bg-light">
            <image :src="item.icon" class="icon-inner" mode="aspectFit"></image>
          </view>
          <text class="text-content ml-20">{{ item.name }}</text>
        </view>
        <image src="/static/icons/arrow-down.png" class="icon-arrow"></image>
      </view>
    </view>

    <!-- 帮助客服 -->
    <view class="card">
      <view class="menu-item" @click="goHelp">
        <view class="menu-left">
          <view class="menu-icon bg-light">
            <image
              src="/static/icons/functionIcon/帮助中心.png"
              class="icon-inner"
              mode="aspectFit"
            ></image>
          </view>
          <text class="text-content ml-20">帮助中心</text>
        </view>
        <image :src="userInfo.service" class="service-avatar"></image>
      </view>
    </view>

    <!-- 退出登录 -->
    <view class="logout-box">
      <view class="btn-logout" @click="logout">
        <text class="text-logout">退出登录</text>
      </view>
    </view>

    <!-- 版本 -->
    <view class="text-tip text-center mt-30"> 加里敦大学 · Version 1.0.0 </view>
  </view>
</template>

<script setup>
// Vue3 组合式API 写法
import { ref } from "vue";

// 响应式数据
const userInfo = ref({
  avatar: "/static/icons/avatar.png",
  nickname: "死狗王孝飞",
  stuId: "2023001001",
  college: "计算机学院",
  authText: "未实名",
  service: "/static/icons/functionIcon/帮助中心.png",
});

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
    path: "",
  },
  {
    id: 4,
    name: "意见反馈",
    icon: "/static/icons/functionIcon/意见反馈.png",
    path: "",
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
  uni.navigateTo({ url: path });
};
//去实名
const goToIdentify=()=>{
	if(userInfo.value.authText==='未实名')
	uni.navigateTo({
		url:'/pages/mine/identify'
	})
}
// 帮助中心
const goHelp = () => {
  uni.navigateTo({ url: "/pages/help/help" });
};

// 退出登录
const logout = () => {
  uni.showModal({
    title: "提示",
    content: "确定退出登录？",
    success: (res) => {
      if (res.confirm) {
        uni.removeStorageSync("token");
        uni.redirectTo({ url: "/pages/login/login" });
      }
    },
  });
};
</script>

<style scoped>
/* 基础卡片样式（补充原代码缺失样式） */
.card {
  background: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}
.page-container {
  padding: 20rpx;
  background: #f5f5f5;
  min-height: 100vh;
}
.user-avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
}

/* 用户信息 */
.user-info {
  display: flex;
  align-items: center;
}
.avatar-box {
  flex-shrink: 0;
}
.user-text {
  flex: 1;
  margin-left: 24rpx;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.auth-tag {
  font-size: 24rpx;
  color: #1296db;
}

/* 统计 */
.stat-box {
  display: flex;
  text-align: center;
}
.stat-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}

/* 菜单项 */
.menu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
}
.menu-item:last-child {
  border-bottom: none;
}
.menu-left {
  display: flex;
  align-items: center;
}
.menu-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: #f5f7fa;
}
.icon-inner {
  width: 40rpx;
  height: 40rpx;
}
.icon-arrow {
  width: 24rpx;
  height: 24rpx;
}
.service-avatar {
  width: 60rpx;
  height: 60rpx;
  border-radius: 50%;
}

/* 退出按钮 */
.logout-box {
  margin-top: 40rpx;
  padding: 0 20rpx;
}
.btn-logout {
  background: #eb5858;
  height: 88rpx;
  border-radius: 44rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}
.text-logout {
  color: #ffffff;
  font-size: 32rpx;
}

/* 文字样式 */
.text-title {
  font-size: 32rpx;
  color: #333;
  font-weight: 500;
}
.text-desc {
  font-size: 26rpx;
  color: #666;
}
.text-tip {
  font-size: 24rpx;
  color: #999;
}

/* 全局工具 */
.flex {
  display: flex;
}
.align-center {
  align-items: center;
}
.justify-between {
  justify-content: space-between;
}
.text-center {
  text-align: center;
}
.mt-10 {
  margin-top: 10rpx;
}
.mt-30 {
  margin-top: 30rpx;
}
.ml-20 {
  margin-left: 20rpx;
}
</style>
