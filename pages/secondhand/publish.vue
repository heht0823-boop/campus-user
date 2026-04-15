<template>
  <view class="secondhand-publish-page">
    <view class="secondhand-publish-page__card">
      <!-- 商品名称 -->
      <view class="secondhand-publish-page__form-item">
        <text class="secondhand-publish-page__form-label">商品名称</text>
        <input
          class="secondhand-publish-page__form-input"
          v-model="form.name"
          placeholder="请输入商品名称"
        />
      </view>

      <!-- 价格 -->
      <view class="secondhand-publish-page__form-item">
        <text class="secondhand-publish-page__form-label">出售价格</text>
        <input
          class="secondhand-publish-page__form-input"
          v-model="form.price"
          type="digit"
          placeholder="请输入价格"
        />
      </view>

      <!-- 商品描述 -->
      <view class="secondhand-publish-page__form-item">
        <text class="secondhand-publish-page__form-label">商品描述</text>
        <textarea
          class="secondhand-publish-page__form-textarea"
          v-model="form.desc"
          placeholder="成色/使用情况/配件等"
          auto-height
        ></textarea>
      </view>

      <!-- 上传图片 -->
      <view class="secondhand-publish-page__form-item">
        <text class="secondhand-publish-page__form-label">上传图片</text>
        <view class="secondhand-publish-page__upload-box">
          <image
            src="/static/icons/add.png"
            class="secondhand-publish-page__icon-add"
          ></image>
        </view>
      </view>
    </view>

    <view class="secondhand-publish-page__btn-wrap">
      <view class="secondhand-publish-page__btn" @click="submit">发布商品</view>
    </view>
  </view>
</template>

<script setup>
import { ref } from "vue";

const form = ref({
  name: "",
  price: "",
  desc: "",
  cover: "/static/goods/default.png",
});

const submit = () => {
  if (!form.value.name || !form.value.price || !form.value.desc) {
    uni.showToast({ title: "请完善信息", icon: "none" });
    return;
  }
  console.log("发布：", form.value);
  uni.showToast({ title: "发布成功" });
  setTimeout(() => uni.navigateBack(), 1500);
};
</script>

<style scoped lang="scss">
@import "@/styles/variables.scss";

.secondhand-publish-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding: $spacing-32 $spacing-32 0;

  &__card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    padding: $spacing-24;
  }

  &__form-item {
    margin-bottom: $spacing-32;

    &:last-child {
      margin-bottom: 0;
    }
  }

  &__form-label {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
    display: block;
  }

  &__form-input {
    width: 100%;
    height: 80rpx;
    background-color: $bg-light;
    border-radius: $border-radius-md;
    padding: 0 $spacing-20;
    font-size: $font-size-base;
    color: $text-primary;
    margin-top: $spacing-20;
    border: $border-width solid $border-light;
  }

  &__form-textarea {
    width: 100%;
    min-height: 160rpx;
    background-color: $bg-light;
    border-radius: $border-radius-md;
    padding: $spacing-20;
    font-size: $font-size-base;
    color: $text-primary;
    margin-top: $spacing-20;
    border: $border-width solid $border-light;
    line-height: 1.6;
  }

  &__upload-box {
    width: 160rpx;
    height: 160rpx;
    background-color: $bg-light;
    border-radius: $border-radius-lg;
    border: $border-width dashed $text-placeholder;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: $spacing-20;
  }

  &__icon-add {
    width: 48rpx;
    height: 48rpx;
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
  }
}
</style>
