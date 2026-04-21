<template>
  <view class="bg-page">
    <!-- 分类标签 -->
    <view class="">
      <view
        v-for="(category, index) in categories"
        :key="index"
        class=""
        :class=""
        @click="switchCategory(index)"
      >
        <text class="">{{ category.name }}</text>
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="isLoading" class="">
      <text class="">加载中...</text>
    </view>

    <!-- 订单列表 -->
    <view v-else class="">
      <view v-if="filteredOrders.length === 0" class="">
        <text class="">暂无订单</text>
      </view>

      <view v-else>
        <order-card
          v-for="item in filteredOrders"
          :key="item.id"
          :order="item"
          @click="goToDetail(item.id)"
        />
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useUserStore } from "@/store/user";
import orderCard from "@/components/orderCard.vue";

const userStore = useUserStore();
const isLoading = ref(false);
const activeCategory = ref(0);

const categories = ref([
  { name: "全部", type: "all" },
  { name: "校园跑腿", type: "errands" },
  { name: "二手交易", type: "secondhand" }
]);

const orderList = computed(() => {
  return userStore.orders || [];
});

const filteredOrders = computed(() => {
  if (activeCategory.value === 0) {
    return orderList.value;
  }
  const categoryType = categories.value[activeCategory.value].type;
  return orderList.value.filter(item => item.orderType === categoryType);
});

const switchCategory = (index) => {
  activeCategory.value = index;
};
const goToDetail = (id) => {
  uni.navigateTo({
    url: `/pages/mine/orderDetail?id=${id}`,
  });
};

onMounted(async () => {
  isLoading.value = true;
  try {
    await userStore.fetchOrders();
  } catch (error) {
    console.error("获取订单列表失败:", error);
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped>

@import "@/styles/variables.scss";

  min-height: 100vh;
}

  display: flex;
  background-color: $bg-white;
  border-bottom: $border-width solid $border-light;
  position: sticky;
  top: 0rpx;
  z-index: 9;
}

  flex: 1;
  padding: $spacing-20 0;
  text-align: center;
  position: relative;
  transition: $transition-base;

  &--active {
      color: $primary;
      font-weight: $font-weight-medium;
    }
    &::after {
      content: "";
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 40rpx;
      height: 4rpx;
      background-color: $primary;
      border-radius: $border-radius-full;
    }
  }
}

  font-size: $font-size-base;
  color: $text-secondary;
  transition: $transition-base;
}

  display: flex;
  align-items: center;
  justify-content: center;
  height: 400rpx;
  color: $text-secondary;
  opacity: 0.8;
}

  font-size: $font-size-base;
}

  padding: $spacing-24;
}

  display: flex;
  align-items: center;
  justify-content: center;
  height: 400rpx;
}

  font-size: $font-size-base;
  color: $text-secondary;
}

</style>
