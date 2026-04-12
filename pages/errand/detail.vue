<template>
  <view class="page-container">
    <!-- 顶部状态卡片 -->
    <view class="card">
      <view class="flex-between">
        <text class="text-title">订单状态</text>
        <text class="tag">{{ orderInfo.status }}</text>
      </view>
      <view class="divider"></view>
      <view class="mt-20">
        <text class="text-main" style="font-size: 40rpx; font-weight: bold"
          >¥{{ orderInfo.price }}</text
        >
        <text class="text-desc ml-20">预计酬金</text>
      </view>
    </view>

    <!-- 任务详情卡片 -->
    <view class="card">
      <text class="text-title">任务详情</text>
      <view class="divider mt-20"></view>

      <view class="mt-30">
        <view class="flex-between mb-20">
          <text class="text-desc">任务标题</text>
          <text
            class="text-content"
            style="text-align: right; flex: 1; margin-left: 20rpx"
            >{{ orderInfo.title }}</text
          >
        </view>
        <view class="flex-between mb-20">
          <text class="text-desc">下单时间</text>
          <text class="text-content">{{ orderInfo.time }}</text>
        </view>
        <view class="flex-between mb-20">
          <text class="text-desc">取/送地址</text>
          <text
            class="text-content"
            style="text-align: right; flex: 1; margin-left: 20rpx"
            >{{ orderInfo.address }}</text
          >
        </view>
      </view>
    </view>

    <!-- 需求描述卡片 -->
    <view class="card">
      <text class="text-title">需求备注</text>
      <view class="divider mt-20"></view>
      <text class="text-content mt-20">{{
        orderInfo.remark || "暂无额外备注"
      }}</text>
    </view>

    <!-- 发布人信息卡片 -->
    <view class="card">
      <text class="text-title">发布人信息</text>
      <view class="divider mt-20"></view>
      <view class="flex mt-30">
        <image
          :src="
            errandStore.errandDetail?.User?.avatar ||
            errandStore.errandDetail?.user_info?.avatar ||
            '/static/icons/avatar.png'
          "
          class="user-avatar"
        ></image>
        <view class="ml-30 flex-1">
          <text class="text-content">{{ orderInfo.nickName }}</text>
          <view class="text-desc mt-10">校园实名认证用户</view>
        </view>
      </view>
    </view>

    <!-- 底部操作按钮区（根据状态显示不同按钮） -->
    <view class="p-30">
      <!-- 待接单 -->
      <view
        v-if="orderInfo.status === '待接单'"
        class="btn"
        @click="acceptOrder"
      >
        立即接单
      </view>
      <!-- 进行中 -->
      <view
        v-if="orderInfo.status === '进行中'"
        class="btn"
        style="background: #666"
        @click="finishOrder"
      >
        确认完成
      </view>
      <!-- 已完成/已关闭 无操作按钮 -->
      <view
        v-if="orderInfo.status === '已完成' || orderInfo.status === '已关闭'"
        class="btn"
        style="background: #999"
      >
        订单已结束
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import { useErrandStore } from "@/store/errand";
import { useHomeStore } from "@/store/home";

const errandStore = useErrandStore();
const homeStore = useHomeStore();

// 页面参数
const pageId = ref("");

// 页面加载时获取参数
onLoad((options) => {
  const { id } = options;
  if (id) {
    pageId.value = id;
    fetchDetail(id);
  }
});

// 计算属性获取订单详情数据
const orderInfo = computed(() => {
  // 从 errand store 中获取数据
  const data = errandStore.errandDetail;
  if (!data) {
    return {
      id: "",
      title: "加载中...",
      price: 0,
      status: "待接单",
      time: "",
      address: "",
      remark: "",
      nickName: "匿名同学",
    };
  }
  // 状态文本映射
  const statusMap = {
    pending: "待接单",
    accepted: "进行中",
    completed: "已完成",
    cancelled: "已关闭",
  };
  return {
    id: data.id || "",
    title: data.title || "加载中...",
    price: data.price || 0,
    status: statusMap[data.status] || "待接单",
    time: data.time || data.create_time || "",
    address: data.address || "",
    remark: data.remark || "",
    nickName: data.User?.nickname || data.user_info?.nickname || "匿名同学",
  };
});

// 获取跑腿详情
const fetchDetail = async (id) => {
  try {
    await errandStore.fetchErrandDetail(id);
  } catch (error) {
    console.error("获取跑腿订单详情失败:", error);
    uni.showToast({
      title: "获取订单详情失败",
      icon: "none",
    });
  }
};

// 接单操作
const acceptOrder = async () => {
  uni.showModal({
    title: "确认接单",
    content: "确定要承接该跑腿任务吗？",
    success: async (res) => {
      if (res.confirm) {
        try {
          await errandStore.accept(orderInfo.value.id);
          uni.showToast({ title: "接单成功" });
        } catch (error) {
          console.error("接单失败:", error);
          uni.showToast({
            title: "接单失败",
            icon: "none",
          });
        }
      }
    },
  });
};

// 完成订单
const finishOrder = async () => {
  uni.showModal({
    title: "确认完成",
    content: "确定任务已经完成？",
    success: async (res) => {
      if (res.confirm) {
        try {
          await errandStore.finish(orderInfo.value.id);
          uni.showToast({ title: "订单已完成" });
        } catch (error) {
          console.error("确认完成失败:", error);
          uni.showToast({
            title: "确认完成失败",
            icon: "none",
          });
        }
      }
    },
  });
};
</script>

<style lang="scss" scoped>
@import "@/styles/common.scss";
@import "@/styles/variables.scss";

.ml-20 {
  margin-left: $spacing-20;
}
.ml-30 {
  margin-left: $spacing-30;
}
.mt-10 {
  margin-top: 10rpx;
}

.btn {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 88rpx;
  padding: 0;
  border-radius: 50rpx;
  font-size: 32rpx;
  font-weight: bold;
}
</style>
