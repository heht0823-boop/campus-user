<template>
  <view class="life-page">
    <!-- 顶部导航栏 -->
    <view class="life-page__tab-header">
      <view
        class="life-page__tab-item"
        :class="activeTab === 0 ? 'life-page__tab-item--active' : ''"
        @click="switchTab"
        :data-index="0"
      >
        <text class="life-page__tab-text">全部</text>
        <view v-if="activeTab === 0" class="life-page__tab-indicator"></view>
      </view>
      <view
        class="life-page__tab-item"
        :class="activeTab === 1 ? 'life-page__tab-item--active' : ''"
        @click="switchTab"
        :data-index="1"
      >
        <text class="life-page__tab-text">失物招领</text>
        <view v-if="activeTab === 1" class="life-page__tab-indicator"></view>
      </view>
      <view
        class="life-page__tab-item"
        :class="activeTab === 2 ? 'life-page__tab-item--active' : ''"
        @click="switchTab"
        :data-index="2"
      >
        <text class="life-page__tab-text">校园跑腿</text>
        <view v-if="activeTab === 2" class="life-page__tab-indicator"></view>
      </view>
      <view
        class="life-page__tab-item"
        :class="activeTab === 3 ? 'life-page__tab-item--active' : ''"
        @click="switchTab"
        :data-index="3"
      >
        <text class="life-page__tab-text">二手交易</text>
        <view v-if="activeTab === 3" class="life-page__tab-indicator"></view>
      </view>
    </view>

    <!-- 加载状态 -->
    <view class="life-page__loading-wrap" v-if="isLoading">
      <text class="life-page__loading-text">加载中...</text>
    </view>

    <!-- 内容区域 -->
    <view class="life-page__content-wrap" v-else>
      <view v-if="combineList.length === 0">
        <empty content="暂未更多内容推荐" />
      </view>

      <view v-else>
        <view
          v-for="(item, index) in combineList"
          :key="item.id || index"
          v-show="
            activeTab === 0 ||
            (activeTab === 1 && item.source_type === 'lost_found') ||
            (activeTab === 2 && item.source_type === 'errand') ||
            (activeTab === 3 && item.source_type === 'secondhand')
          "
          class="life-page__card-wrap"
        >
          <card :item="item" @click="goDetail" class="life-page__card-item" />
        </view>
      </view>
    </view>

    <!-- 发布按钮 -->
    <view class="life-page__publish-btn" @click="goPublish">
      <image
        src="/static/icons/add.png"
        class="life-page__publish-icon"
        mode="aspectFit"
      ></image>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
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
      const item = combineList.value.find((item) => item.data.id === id);
      if (item) {
        if (item.source_type === "lost_found") {
          uni.navigateTo({ url: `/pages/lost/detail?id=${id}` });
        } else if (item.source_type === "errand") {
          uni.navigateTo({ url: `/pages/errand/detail?id=${id}` });
        } else if (item.source_type === "secondhand") {
          uni.navigateTo({ url: `/pages/secondhand/detail?id=${id}` });
        }
      }
  }
};

// 跳转到发布页
const goPublish = () => {
  uni.navigateTo({
    url: "/pages/life/publish",
  });
};
</script>

<style scoped lang="scss">
@import '@/styles/variables.scss';

.life-page {
  min-height: 100vh;
  background-color: $bg-page;

  &__tab-header {
    display: flex;
    background-color: $bg-white;
    border-bottom: $border-width solid $border-light;
  }

  &__tab-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: $spacing-20 0;
    position: relative;

    &--active {
      .life-page__tab-text {
        color: $primary;
        font-weight: $font-weight-medium;
      }
    }
  }

  &__tab-text {
    font-size: $font-size-sm;
    color: $text-secondary;
  }

  &__tab-indicator {
    width: 40rpx;
    height: 6rpx;
    background-color: $primary;
    border-radius: 3rpx;
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
  }

  &__loading-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 100rpx;
  }

  &__loading-text {
    color: $text-tertiary;
    font-size: $font-size-sm;
  }

  &__content-wrap {
    padding: $spacing-24;
  }

  &__card-wrap {
    margin-bottom: $spacing-20;
  }

  &__card-item {
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
  }

  &__publish-btn {
    position: fixed;
    right: $spacing-24;
    bottom: 160rpx;
    width: 100rpx;
    height: 100rpx;
    background-color: $primary;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: $shadow-md;
    z-index: 999;
    transition: $transition-base;

    &:active {
      opacity: 0.9;
      transform: scale(0.95);
    }
  }

  &__publish-icon {
    width: 48rpx;
    height: 48rpx;
    filter: brightness(0) invert(1);
  }
}
</style>
