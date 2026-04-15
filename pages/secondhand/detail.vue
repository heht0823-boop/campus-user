<template>
  <view class="secondhand-detail-page">
    <!-- 加载状态 -->
    <view
      v-if="secondhandStore.isLoading"
      class="secondhand-detail-page__loading-container"
    >
      <text>加载中...</text>
    </view>

    <view v-else>
      <!-- 商品图片 -->
      <view
        class="secondhand-detail-page__card secondhand-detail-page__card--no-padding"
      >
        <image
          class="secondhand-detail-page__detail-banner"
          :src="info.cover"
          mode="aspectFill"
        ></image>
      </view>

      <!-- 商品信息 -->
      <view class="secondhand-detail-page__card">
        <text class="secondhand-detail-page__price-text"
          >¥{{ info.price }}</text
        >
        <text class="secondhand-detail-page__title-text">{{ info.name }}</text>
        <view class="secondhand-detail-page__desc-text"
          >{{ info.time }} · {{ info.statusText }}</view
        >
      </view>

      <!-- 商品描述 -->
      <view class="secondhand-detail-page__card">
        <text class="secondhand-detail-page__section-title">商品描述</text>
        <view class="secondhand-detail-page__divider"></view>
        <text class="secondhand-detail-page__content-text">{{
          info.desc_content
        }}</text>
      </view>

      <!-- 卖家信息 -->
      <view class="secondhand-detail-page__card">
        <text class="secondhand-detail-page__section-title">卖家信息</text>
        <view class="secondhand-detail-page__divider"></view>
        <view class="secondhand-detail-page__user-row">
          <image
            :src="info.User?.avatar || '/static/avatar/default.png'"
            class="secondhand-detail-page__user-avatar"
          ></image>
          <view class="secondhand-detail-page__user-info">
            <text class="secondhand-detail-page__content-text">{{
              info.User?.nickname || "匿名用户"
            }}</text>
            <view class="secondhand-detail-page__user-status"
              >实名认证用户</view
            >
          </view>
        </view>
      </view>

      <!-- 底部按钮 -->
      <view class="secondhand-detail-page__btn-wrap">
        <view
          class="secondhand-detail-page__btn"
          v-if="info.status === 'on_sale'"
          @click="contact"
        >
          立即联系
        </view>
        <view
          class="secondhand-detail-page__btn secondhand-detail-page__btn--disabled"
          v-else
        >
          已售出
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import { useSecondhandStore } from "@/store/secondhand";

const secondhandStore = useSecondhandStore();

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

// 计算属性获取商品详情数据
const info = computed(() => {
  // 从 secondhand store 中获取数据
  const data = secondhandStore.secondhandDetail;
  if (!data) {
    return {
      id: "",
      name: "加载中...",
      cover: "/static/goods/default.png",
      price: 0,
      status: "on_sale",
      statusText: "可出售",
      time: "",
      desc_content: "加载中...",
      User: {},
      contact_info: "",
      images: [],
    };
  }
  return {
    id: data.id || "",
    name: data.name || "加载中...",
    cover: data.cover || "/static/goods/default.png",
    price: data.price || 0,
    status: data.status || "on_sale",
    statusText: data.status === "on_sale" ? "可出售" : "已售出",
    time: data.time || data.create_time || "",
    desc_content: data.desc_content || data.desc || "",
    User: data.User || data.user_info || {},
    contact_info: data.contact_info || "",
    images: data.images || [],
  };
});

// 获取二手商品详情
const fetchDetail = async (id) => {
  try {
    await secondhandStore.fetchSecondhandDetail(id);
  } catch (error) {
    console.error("获取二手商品详情失败:", error);
    uni.showToast({
      title: "获取商品详情失败",
      icon: "none",
    });
  }
};

const contact = () => {
  uni.showModal({
    title: "联系卖家",
    content: info.value.contact_info || "卖家联系方式：请通过平台联系",
    showCancel: false,
  });
};
</script>

<style scoped lang="scss">
@import "@/styles/variables.scss";

.secondhand-detail-page {
  min-height: 100vh;
  background-color: $bg-page;

  &__loading-container {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 400rpx;
    color: $text-secondary;
  }

  &__card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    padding: $spacing-24;
    margin: $spacing-20;

    &--no-padding {
      padding: 0;
      margin: $spacing-20;
    }
  }

  &__detail-banner {
    width: 100%;
    height: 400rpx;
    border-radius: $border-radius-lg;
  }

  &__price-text {
    font-size: 44rpx;
    font-weight: $font-weight-bold;
    color: $primary;
    display: block;
  }

  &__title-text {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
    display: block;
    margin-top: $spacing-20;
  }

  &__desc-text {
    font-size: $font-size-sm;
    color: $text-secondary;
    margin-top: $spacing-20;
  }

  &__section-title {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
    display: block;
  }

  &__divider {
    height: $border-width;
    background-color: $border-light;
    margin-top: $spacing-20;
  }

  &__content-text {
    font-size: $font-size-base;
    color: $text-primary;
    display: block;
    margin-top: $spacing-20;
    line-height: 1.6;
  }

  &__user-row {
    display: flex;
    align-items: center;
    margin-top: $spacing-20;
  }

  &__user-avatar {
    width: 80rpx;
    height: 80rpx;
    border-radius: 50%;
    margin-right: $spacing-32;
  }

  &__user-info {
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  &__user-status {
    font-size: $font-size-sm;
    color: $text-secondary;
    margin-top: $spacing-10;
  }

  &__btn-wrap {
    padding: $spacing-32;
  }

  &__btn {
    background-color: $primary;
    border-radius: $border-radius-lg;
    padding: $spacing-24;
    color: $text-white;
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    text-align: center;
    transition: opacity $transition-base;

    &:active {
      opacity: 0.9;
    }

    &--disabled {
      background-color: $text-placeholder;
    }
  }
}
</style>
