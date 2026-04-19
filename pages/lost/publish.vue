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
          <view
            v-for="(img, index) in form.imgList"
            :key="index"
            class="lost-publish-page__image-item"
          >
            <image :src="img" class="lost-publish-page__uploaded-img"></image>
            <view
              class="lost-publish-page__delete-btn"
              @click="removeImage(index)"
              >×</view
            >
          </view>

          <view
            v-if="form.imgList.length < 3"
            class="lost-publish-page__upload-box"
            @click="chooseImage"
          >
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
import { onLoad } from "@dcloudio/uni-app";
import { useLostFoundStore } from "@/store/lostFound";
import { requireLogin } from "@/utils/auth";
import { uploadImage } from "@/apis/upload";

const lostFoundStore = useLostFoundStore();

// 顶部类型标签
const tabs = ref(["捡到物品", "丢失物品"]);
const activeType = ref(0);

// 编辑模式相关
const isEditMode = ref(false);
const lostId = ref("");

// 表单数据（预留字段，后端/云开发直接对接）
const form = ref({
  type: 0, // 0捡到 1丢失
  title: "", // 物品名
  place: "", // 地点
  desc: "", // 描述
  imgList: [], // 图片数组
  time: "", // 发布时间（接口回填）
});

// 获取路由参数并加载数据
onLoad(async (options) => {
  if (options.id && options.mode === "edit") {
    isEditMode.value = true;
    lostId.value = options.id;
    try {
      const detail = await lostFoundStore.fetchLostFoundDetail(options.id);
      // 回显表单数据
      form.value.title = detail.title;
      form.value.place = detail.location;
      form.value.desc = detail.content;
      form.value.imgList = detail.images || [];
      form.value.type = detail.type;
      activeType.value = detail.type;
    } catch (error) {
      console.error("获取物品详情失败:", error);
      uni.showToast({ title: "加载失败", icon: "none" });
    }
  }
});

// 选择图片
const chooseImage = () => {
  uni.chooseImage({
    count: 3 - form.value.imgList.length,
    sizeType: ["compressed"],
    success: (res) => {
      form.value.imgList.push(...res.tempFilePaths);
    },
  });
};

// 删除图片
const removeImage = (index) => {
  form.value.imgList.splice(index, 1);
};

// 提交发布
const submitPublish = async () => {
  if (!requireLogin()) return;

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
  if (!form.value.desc) {
    uni.showToast({ title: "请输入物品描述", icon: "none" });
    return;
  }

  uni.showLoading({ title: isEditMode.value ? "更新中..." : "发布中..." });
  try {
    // 上传图片获取URL
    let imageUrls = [];
    if (form.value.imgList.length > 0) {
      for (const img of form.value.imgList) {
        // 只上传本地图片，跳过已上传的网络图片
        if (img.startsWith("http")) {
          imageUrls.push(img);
        } else {
          const res = await uploadImage(img);
          if (res && res.url) {
            imageUrls.push(res.url);
          }
        }
      }
    }

    const formData = {
      title: form.value.title,
      content: form.value.desc,
      location: form.value.place,
      images: imageUrls,
      type: form.value.type,
    };

    if (isEditMode.value) {
      await lostFoundStore.update({
        id: lostId.value,
        ...formData,
      });
      uni.showToast({ title: "更新成功", icon: "success" });
    } else {
      await lostFoundStore.publish(formData);
      uni.showToast({ title: "发布成功", icon: "success" });
    }

    // 发布后返回上一页
    setTimeout(() => {
      uni.navigateBack();
    }, 1500);
  } catch (error) {
    console.error(isEditMode.value ? "更新失败:" : "发布失败:", error);
    uni.showToast({
      title: isEditMode.value ? "更新失败" : "发布失败",
      icon: "none",
    });
  } finally {
    uni.hideLoading();
  }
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
    height: 72rpx;
    padding: 0 $spacing-16;
    border: $border-width solid $border-light;
    border-radius: $border-radius-md;
    font-size: $font-size-base;
    color: $text-primary;
    margin-top: $spacing-12;
    background-color: $bg-light;
    box-sizing: border-box;
    display: flex;
    align-items: center;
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
    line-height: $line-height;
    box-sizing: border-box;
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

  &__uploaded-img {
    width: 100%;
    height: 100%;
  }

  &__delete-btn {
    position: absolute;
    top: -10rpx;
    right: -10rpx;
    width: 36rpx;
    height: 36rpx;
    background: rgba(0, 0, 0, 0.6);
    border-radius: $border-radius-xl;
    color: $text-white;
    text-align: center;
    line-height: 36rpx;
    font-size: $font-size-lg;
  }

  &__image-item {
    width: 160rpx;
    height: 160rpx;
    border-radius: $border-radius-lg;
    overflow: hidden;
    position: relative;
    margin-right: $spacing-20;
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
