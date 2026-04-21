<template>
  <view class="bg-page">
    <!-- 加载状态 -->
    <view
      v-if="cardStore.isLoading"
      class="flex-center flex-col"
    >
      <view
        class="rounded-full mb-16"
      ></view>
      <text class="text-secondary text-base">加载中...</text>
    </view>

    <view v-else class="p-24">
      <view
        class="bg-white rounded-lg shadow-sm p-24 mb-16"
        v-for="(item, index) in cardStore.records"
        :key="item.id || index"
      >
        <view class="flex">
          <view
            class="w-56 h-56 rounded-xl flex-center mr-16"
          >
            <image
              :src="
                item.type !== 0
                  ? '/static/icons/income.png'
                  : '/static/icons/expense.png'
              "
              class=""
              mode="aspectFit"
            ></image>
          </view>
          <view class="flex-1">
            <text class="text-base text-primary font-medium mb-8">{{
              item.description || item.title
            }}</text>
            <view class="text-sm text-secondary">{{
              item.created_at || item.time
            }}</view>
          </view>
          <text
            class="text-lg font-bold text-primary text-right"
          >
            {{ item.type == 0 ? "-" : "+" }}¥{{ item.amount || item.money }}
          </text>
        </view>
      </view>

      <empty
        v-if="cardStore.records.length === 0"
        content="暂无交易记录"
        class=""
      />
    </view>
  </view>
</template>

<script setup>
import { onMounted } from "vue";
import empty from "@/components/empty.vue";
import { useCardStore } from "@/store/card";

// 校园卡 store
const cardStore = useCardStore();

// 页面加载时获取数据
onMounted(async () => {
  try {
    await cardStore.fetchCardRecords({ page: 1, limit: 20 });
  } catch (error) {
    console.error("获取交易记录失败:", error);
  }
});
</script>

<style scoped>

@import "@/styles/variables.scss";

/* 页面个性化样式 */
  min-height: 100vh;
}

  width: 40rpx;
}

  height: 40rpx;
}

  border-width: 4rpx;
}

  border-top-color: $primary;
}

.w-56 {
  width: 56rpx;
}

.h-56 {
  height: 56rpx;
}

.mr-16 {
  margin-right: $spacing-16;
}

  width: 32rpx;
}

  height: 32rpx;
}

  min-width: 120rpx;
}

  padding: 100rpx 0;
}

  padding: $spacing-64 0;
}

/* 交互样式 */
  transition: $transition-base;
}

  transform: translateY(2rpx);
  box-shadow: $shadow-sm;
}

</style>
