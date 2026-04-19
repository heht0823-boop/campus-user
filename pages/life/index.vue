<template>
  <view class="min-h-screen bg-page">
    <!-- 顶部导航栏 -->
    <view
      class="flex border-b border-light bg-white shadow-sm sticky top-0 z-10"
    >
      <view
        class="flex-1 flex-center py-20 text-base text-regular relative transition min-w-25"
        :class="activeTab === 0 ? 'text-primary font-medium' : ''"
        @click="switchTab"
        :data-index="0"
      >
        全部
        <view
          v-if="activeTab === 0"
          class="absolute bottom-0 left-half transform translate-x-negative-half w-40 h-4 bg-primary rounded-full"
        ></view>
      </view>
      <view
        class="flex-1 flex-center py-20 text-base text-regular relative transition min-w-25"
        :class="activeTab === 1 ? 'text-primary font-medium' : ''"
        @click="switchTab"
        :data-index="1"
      >
        失物招领
        <view
          v-if="activeTab === 1"
          class="absolute bottom-0 left-half transform translate-x-negative-half w-40 h-4 bg-primary rounded-full"
        ></view>
      </view>
      <view
        class="flex-1 flex-center py-20 text-base text-regular relative transition min-w-25"
        :class="activeTab === 2 ? 'text-primary font-medium' : ''"
        @click="switchTab"
        :data-index="2"
      >
        校园跑腿
        <view
          v-if="activeTab === 2"
          class="absolute bottom-0 left-half transform translate-x-negative-half w-40 h-4 bg-primary rounded-full"
        ></view>
      </view>
      <view
        class="flex-1 flex-center py-20 text-base text-regular relative transition min-w-25"
        :class="activeTab === 3 ? 'text-primary font-medium' : ''"
        @click="switchTab"
        :data-index="3"
      >
        二手交易
        <view
          v-if="activeTab === 3"
          class="absolute bottom-0 left-half transform translate-x-negative-half w-40 h-4 bg-primary rounded-full"
        ></view>
      </view>
    </view>

    <!-- 加载状态 -->
    <view class="px-24 py-32" v-if="isLoading">
      <view class="flex-center py-100">
        <text class="text-secondary">加载中...</text>
      </view>
    </view>

    <!-- 内容区域 -->
    <view class="px-24 py-16" v-else>
      <view v-if="combineList.length === 0">
        <empty content="暂未更多内容推荐" />
      </view>

      <view v-else>
        <!-- 统一渲染所有数据，通过条件判断显示 -->
        <view
          v-for="(item, index) in combineList"
          :key="item.id || index"
          v-show="
            activeTab === 0 ||
            (activeTab === 1 && item.source_type === 'lost_found') ||
            (activeTab === 2 && item.source_type === 'errand') ||
            (activeTab === 3 && item.source_type === 'secondhand')
          "
          class="mb-20"
        >
          <card :item="item" @click="goDetail" class="rounded-xl shadow-sm" />
        </view>
      </view>
    </view>

    <!-- 发布按钮 -->
    <view
      class="fixed right-24 bottom-160 w-100 h-100 bg-primary rounded-full z-999 shadow-lg transition flex-center"
      @click="goPublish"
    >
      <image
        src="/static/icons/add.png"
        class="w-48 h-48 icon-white"
        mode="aspectFit"
      ></image>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";
import empty from "@/components/empty.vue";
import card from "@/components/card.vue";
import { useHomeStore } from "@/store/home";

const homeStore = useHomeStore();
const activeTab = ref(0);
const isLoading = ref(false);

// 计算属性获取综合流数据
const combineList = computed(() => {
  return homeStore.combineList;
});

// 切换标签
const switchTab = (e) => {
  const index = parseInt(e.currentTarget.dataset.index);
  activeTab.value = index;
};

// 跳转到详情页
const goDetail = (e) => {
  const id = e.currentTarget.dataset.id;
  switch (activeTab.value) {
    case 1:
      uni.navigateTo({ url: `/pages/lost/detail?id=${id}` });
      break;
    case 2:
      uni.navigateTo({ url: `/pages/errand/detail?id=${id}` });
      break;
    case 3:
      uni.navigateTo({ url: `/pages/secondhand/detail?id=${id}` });
      break;
    default:
      // 尝试判断类型并跳转
      const item = combineList.value.find((item) => item.data.id === id);
      if (item) {
        if (item.source_type === "lost_found") {
          uni.navigateTo({ url: `/pages/lost/detail?id=${id}` });
        } else if (item.source_type === "errand") {
          uni.navigateTo({ url: `/pages/errand/detail?id=${id}` });
        } else if (item.source_type === "secondhand") {
          uni.navigateTo({ url: `/pages/secondhand/detail?id=${id}` });
        }
      } else {
        uni.showToast({
          title: "数据异常，请稍后重试",
          icon: "none",
        });
      }
  }
};

// 跳转到发布页
const goPublish = () => {
  uni.navigateTo({
    url: "/pages/life/publish",
  });
};

// 页面加载时不需要再次获取数据，直接使用首页已经加载的数据
onMounted(() => {
  // 直接使用首页已经加载的数据，无需再次调用接口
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

.border-b {
  border-bottom: $border-width solid $border-light;
}

.border-light {
  border-color: $border-light;
}

.sticky {
  position: sticky;
}

.top-0 {
  top: 0;
}

.z-10 {
  z-index: 10;
}

.py-20 {
  padding-top: $spacing-20;
  padding-bottom: $spacing-20;
}

.text-base {
  font-size: $font-size-base;
}

.text-regular {
  color: $text-regular;
}

.relative {
  position: relative;
}

.min-w-25 {
  min-width: 25%;
}

.text-primary {
  color: $text-primary;
}

.font-medium {
  font-weight: $font-weight-medium;
}

.absolute {
  position: absolute;
}

.bottom-0 {
  bottom: 0;
}

.left-half {
  left: 50%;
}

.transform {
  transform: translateX(-50%);
}

.translate-x-negative-half {
  transform: translateX(-50%);
}

.w-40 {
  width: 40rpx;
}

.h-4 {
  height: 4rpx;
}

.bg-primary {
  background-color: $primary;
}

.rounded-full {
  border-radius: $border-radius-xl;
}

.px-24 {
  padding-left: $spacing-24;
  padding-right: $spacing-24;
}

.py-32 {
  padding-top: $spacing-32;
  padding-bottom: $spacing-32;
}

.flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

.py-100 {
  padding-top: $spacing-96;
  padding-bottom: $spacing-96;
}

.text-secondary {
  color: $text-secondary;
}

.py-16 {
  padding-top: $spacing-16;
  padding-bottom: $spacing-16;
}

.mb-20 {
  margin-bottom: $spacing-20;
}

.fixed {
  position: fixed;
}

.right-24 {
  right: $spacing-24;
}

.bottom-160 {
  bottom: $spacing-160;
}

.w-100 {
  width: 100rpx;
}

.h-100 {
  height: 100rpx;
}

.z-999 {
  z-index: 999;
}

.shadow-lg {
  box-shadow: $shadow-lg;
}

.w-48 {
  width: 48rpx;
}

.h-48 {
  height: 48rpx;
}

.icon-white {
  filter: brightness(0) invert(1);
}

/* 交互样式 */
.fixed:active {
  transform: scale(0.95);
  box-shadow: $shadow-md;
}
</style>
