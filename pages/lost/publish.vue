<template>
  <view class="lost-publish-page">
    <!-- 顶部二级标签：捡到物品 / 丢失物品 -->
    <view class="lost-publish-page__top-tabs">
      <view
        v-for="(item, index) in tabs"
        :key="index"
        class="lost-publish-page__top-tab"
        :class="{ 'lost-publish-page__top-tab--active': activeType === index }"
        @click="activeType = index"
      >
        {{ item }}
      </view>
    </view>

    <!-- 表单卡片 -->
    <view class="lost-publish-page__card">
      <!-- 物品名称 -->
      <view class="lost-publish-page__form-item">
        <text class="lost-publish-page__text-title">物品名称</text>
        <input
          class="lost-publish-page__input"
          v-model="form.title"
          placeholder="请输入物品名称"
        />
      </view>

      <!-- 丢失/捡到地点 -->
      <view class="lost-publish-page__form-item">
        <text class="lost-publish-page__text-title">事发地点</text>
        <input
          class="lost-publish-page__input"
          v-model="form.place"
          placeholder="请输入详细地点"
        />
      </view>

      <!-- 详情描述 -->
      <view class="lost-publish-page__form-item">
        <text class="lost-publish-page__text-title">物品描述</text>
        <textarea
          class="lost-publish-page__textarea"
          v-model="form.desc"
          placeholder="填写物品特征、颜色、记号、特殊标识等"
          auto-height
        ></textarea>
      </view>

      <!-- 上传图片占位 -->
      <view class="lost-publish-page__form-item">
        <text class="lost-publish-page__text-title">上传图片（可选）</text>
        <view class="lost-publish-page__flex">
          <view class="lost-publish-page__upload-box">
            <image
              src="/static/icons/add.png"
              class="lost-publish-page__icon-add"
            ></image>
          </view>
        </view>
        <text class="lost-publish-page__text-tip"
          >支持实拍图，方便他人辨认</text
        >
      </view>
    </view>

    <!-- 提交按钮 -->
    <view class="lost-publish-page__btn-container">
      <view class="lost-publish-page__btn" @click="submitPublish">
        立即发布
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from "vue";

// 顶部类型标签
const tabs = ref(["捡到物品", "丢失物品"]);
const activeType = ref(0);

// 表单数据（预留字段，后端/云开发直接对接）
const form = ref({
  type: 0, // 0捡到 1丢失
  title: "", // 物品名
  place: "", // 地点
  desc: "", // 描述
  imgList: [], // 图片数组
  time: "", // 发布时间（接口回填）
});

// 提交发布
const submitPublish = () => {
  // 同步当前选中类型
  form.value.type = activeType.value;

  // 基础校验（极简）
  if (!form.value.title) {
    uni.showToast({ title: "请输入物品名称", icon: "none" });
    return;
  }
  if (!form.value.place) {
    uni.showToast({ title: "请输入事发地点", icon: "none" });
    return;
  }

  // 后续：这里直接对接云开发/后端接口，视图完全不用改
  console.log("提交表单数据：", form.value);
  uni.showToast({ title: "发布成功" });

  // 发布后清空/返回可自行加
};
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.lost-publish-page {
  min-height: 100vh;
  background-color: $bg-page;

  &__top-tabs {
    display: flex;
    background-color: $bg-white;
    border-bottom: $border-width solid $border-light;
  }

  &__top-tab {
    flex: 1;
    text-align: center;
    padding: $spacing-20 0;
    font-size: $font-size-base;
    color: $text-secondary;
    position: relative;
    transition: color $transition-base;

    &--active {
      color: $primary;
      font-weight: $font-weight-medium;

      &::after {
        content: "";
        position: absolute;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 40rpx;
        height: 6rpx;
        background-color: $primary;
        border-radius: 3rpx;
      }
    }
  }

  &__card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    padding: $spacing-24;
    margin: $spacing-32 $spacing-24;
    box-shadow: $shadow-sm;
  }

  &__form-item {
    margin-bottom: $spacing-24;

    &:last-child {
      margin-bottom: 0;
    }
  }

  &__text-title {
    font-size: $font-size-sm;
    font-weight: $font-weight-medium;
    color: $text-primary;
    display: block;
  }

  &__input {
    width: 100%;
    height: 80rpx;
    padding: 0 $spacing-20;
    border: $border-width solid $border-light;
    border-radius: $border-radius-md;
    font-size: $font-size-base;
    color: $text-primary;
    margin-top: $spacing-12;
    background-color: $bg-light;
    box-sizing: border-box;
  }

  &__textarea {
    width: 100%;
    padding: $spacing-16;
    border: $border-width solid $border-light;
    border-radius: $border-radius-md;
    font-size: $font-size-base;
    color: $text-primary;
    margin-top: $spacing-12;
    background-color: $bg-light;
    min-height: 120rpx;
  }

  &__flex {
    display: flex;
    margin-top: $spacing-12;
  }

  &__upload-box {
    width: 160rpx;
    height: 160rpx;
    background-color: $bg-light;
    border-radius: $border-radius-lg;
    border: 1rpx dashed $border-light;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__icon-add {
    width: 40rpx;
    height: 40rpx;
    opacity: 0.6;
  }

  &__text-tip {
    font-size: $font-size-xs;
    color: $text-placeholder;
    margin-top: $spacing-12;
    display: block;
  }

  &__btn-container {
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
  }
}
</style>
