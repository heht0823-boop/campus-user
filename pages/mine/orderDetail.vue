<template>
  <view class="">
    <!-- 加载状态 -->
    <view v-if="isLoading" class="">
      <text class="">加载中...</text>
    </view>

    <!-- 订单内容 -->
    <view v-else class="">
      <view class="">
        <view class="">
          <text class="">{{ orderDetail.title }}</text>
          <text
            class=""
            :class=""
          >
            {{ orderDetail.statusText || getStatusText(orderDetail.status) }}
          </text>
        </view>

        <view v-if="orderDetail.coverImage" class="">
          <image
            :src="orderDetail.coverImage"
            mode="aspectFill"
            class=""
          ></image>
        </view>

        <view class="">
          <view class="">
            <text class="">订单类型</text>
            <text class="">{{
              orderDetail.orderTypeText ||
              getOrderTypeText(orderDetail.orderType)
            }}</text>
          </view>
          <view class="">
            <text class="">订单时间</text>
            <text class="">{{
              formatTime(orderDetail.createTime)
            }}</text>
          </view>
          <view class="">
            <text class="">订单金额</text>
            <text class="">¥{{ orderDetail.price }}</text>
          </view>

          <!-- 跑腿订单特有字段 -->
          <view
            v-if="orderDetail.orderType === 'errands' || orderDetail.errandType"
            class=""
          >
            <text class="">跑腿类型</text>
            <text class="">{{
              orderDetail.errandType || "普通跑腿"
            }}</text>
          </view>
          <view v-if="orderDetail.address" class="">
            <text class="">服务地址</text>
            <text class="">{{ orderDetail.address }}</text>
          </view>
          <view v-if="orderDetail.deadline" class="">
            <text class="">截止时间</text>
            <text class="">{{
              formatTime(orderDetail.deadline)
            }}</text>
          </view>

          <!-- 订单描述 -->
          <view
            v-if="orderDetail.content || orderDetail.remark"
            class=""
          >
            <text class="">订单描述</text>
            <text class="">{{
              orderDetail.content || orderDetail.remark
            }}</text>
          </view>
        </view>

        <!-- 交易双方信息 -->
        <view
          class=""
          v-if="
            orderDetail.employerInfo ||
            orderDetail.runnerInfo ||
            orderDetail.otherSideInfo
          "
        >
          <text class="">交易信息</text>
          <view class="" v-if="orderDetail.employerInfo">
            <text class="">雇主信息</text>
            <view class="">
              <image
                v-if="orderDetail.employerInfo.avatar"
                :src="orderDetail.employerInfo.avatar"
                class=""
              ></image>
              <text class="">{{
                orderDetail.employerInfo.nickname || "未知"
              }}</text>
            </view>
          </view>
          <view class="" v-if="orderDetail.runnerInfo">
            <text class="">跑腿信息</text>
            <view class="">
              <image
                v-if="orderDetail.runnerInfo.avatar"
                :src="orderDetail.runnerInfo.avatar"
                class=""
              ></image>
              <text class="">{{
                orderDetail.runnerInfo.nickname || "未接单"
              }}</text>
            </view>
          </view>
          <view class="" v-if="orderDetail.otherSideInfo">
            <text class="">对方信息</text>
            <view class="">
              <image
                v-if="orderDetail.otherSideInfo.avatar"
                :src="orderDetail.otherSideInfo.avatar"
                class=""
              ></image>
              <text class="">{{
                orderDetail.otherSideInfo.nickname || "未知"
              }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useUserStore } from "@/store/user";

const userStore = useUserStore();
const isLoading = ref(true);

const orderDetail = computed(() => {
  return userStore.orderDetail || {};
});

const getStatusText = (status) => {
  const statusMap = {
    pending: "待接单",
    on_sale: "在售中",
    sold: "已售出",
    off_shelf: "已下架",
    completed: "已完成",
    cancelled: "已取消",
  };
  return statusMap[status] || "未知";
};

const getOrderTypeText = (type) => {
  const typeMap = {
    secondhand: "二手交易",
    errands: "校园跑腿",
    recharge: "校园卡充值",
  };
  return typeMap[type] || "其他";
};

const formatTime = (time) => {
  if (!time) return "";
  const date = new Date(time);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")} ${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
};

onMounted(async () => {
  try {
    const { id } = getCurrentPages()[getCurrentPages().length - 1].options;
    if (id) {
      await userStore.fetchOrderDetail(id);
    }
  } catch (error) {
    console.error("获取订单详情失败:", error);
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped>

@import "@/styles/variables.scss";

  min-height: 100vh;
  background-color: $bg-page;
  padding-bottom: $spacing-40;

    display: flex;
    align-items: center;
    justify-content: center;
    height: 400rpx;
    color: $text-secondary;
    opacity: 0.8;
  }

    font-size: $font-size-base;
  }

    padding: $spacing-32;
  }

    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    padding: $spacing-24;
  }

    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: $spacing-24;
    padding-bottom: $spacing-16;
    border-bottom: $border-width solid $border-light;
  }

    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
    flex: 1;
    margin-right: $spacing-16;
  }

    font-size: $font-size-sm;
    padding: $spacing-8 $spacing-16;
    border-radius: $border-radius-md;
  }

    background-color: $bg-warning;
  }

    background-color: $bg-info;
  }

    background-color: $bg-success;
  }

    background-color: $bg-gray;
    color: $text-secondary;
  }

    background-color: $bg-success;
  }

    background-color: $bg-gray;
    color: $text-secondary;
  }

    width: 100%;
    height: 200rpx;
    border-radius: $border-radius-md;
    overflow: hidden;
    margin-bottom: $spacing-24;

      width: 100%;
      height: 100%;
    }
  }

    margin-bottom: $spacing-24;
    padding-bottom: $spacing-24;
    border-bottom: $border-width solid $border-light;

      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: $spacing-16;

      &:last-child {
        margin-bottom: 0;
      }
    }

      font-size: $font-size-base;
      color: $text-secondary;
      flex-shrink: 0;
      width: 120rpx;
    }

      font-size: $font-size-base;
      color: $text-primary;
      font-weight: $font-weight-medium;
      flex: 1;
      text-align: right;

        color: $primary;
        font-weight: $font-weight-bold;
      }
    }
  }

      font-size: $font-size-base;
      font-weight: $font-weight-bold;
      color: $text-primary;
      margin-bottom: $spacing-16;
    }

      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: $spacing-16;

      &:last-child {
        margin-bottom: 0;
      }
    }

      font-size: $font-size-base;
      color: $text-secondary;
    }

      display: flex;
      align-items: center;
    }

      width: 48rpx;
      height: 48rpx;
      border-radius: $border-radius-xl;
      margin-right: $spacing-12;
    }

      font-size: $font-size-base;
      color: $text-primary;
      font-weight: $font-weight-medium;
    }
  }
}

</style>
