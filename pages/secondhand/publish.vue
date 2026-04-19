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

      <!-- 地点 -->
      <view class="secondhand-publish-page__form-item">
        <text class="secondhand-publish-page__form-label">交易地点</text>
        <input
          class="secondhand-publish-page__form-input"
          v-model="form.location"
          placeholder="请输入交易地点"
        />
      </view>

      <!-- 上传图片 -->
      <view class="secondhand-publish-page__form-item">
        <text class="secondhand-publish-page__form-label">上传图片</text>
        <view class="secondhand-publish-page__image-list">
          <view
            v-for="(img, index) in form.images"
            :key="index"
            class="secondhand-publish-page__image-item"
          >
            <image
              :src="img"
              class="secondhand-publish-page__uploaded-img"
            ></image>
            <view
              class="secondhand-publish-page__delete-btn"
              @click="removeImage(index)"
              >×</view
            >
          </view>

          <view
            v-if="form.images.length < 3"
            class="secondhand-publish-page__upload-box"
            @click="chooseImage"
          >
            <image
              src="/static/icons/add.png"
              class="secondhand-publish-page__icon-add"
            ></image>
          </view>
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
import { onLoad } from "@dcloudio/uni-app";
import { useSecondhandStore } from "@/store/secondhand";
import { requireLogin } from "@/utils/auth";
import { uploadImage } from "@/apis/upload";

const secondhandStore = useSecondhandStore();
const form = ref({
  name: "",
  price: "",
  desc: "",
  cover: "/static/goods/default.png",
  images: [],
  location: "",
});
const isEditMode = ref(false);
const secondhandId = ref("");

// 获取路由参数并加载数据
onLoad(async (options) => {
  if (options.id && options.mode === "edit") {
    isEditMode.value = true;
    secondhandId.value = options.id;
    try {
      const detail = await secondhandStore.fetchSecondhandDetail(options.id);
      // 回显表单数据
      form.value.name = detail.name;
      form.value.price = detail.price;
      form.value.desc = detail.content;
      form.value.cover = detail.cover || "/static/goods/default.png";
      form.value.images = detail.images || [];
      form.value.location = detail.location;
    } catch (error) {
      console.error("获取商品详情失败:", error);
      uni.showToast({ title: "加载失败", icon: "none" });
    }
  }
});

// 选择图片
const chooseImage = () => {
  uni.chooseImage({
    count: 3 - form.value.images.length,
    sizeType: ["compressed"],
    success: (res) => {
      form.value.images.push(...res.tempFilePaths);
      if (form.value.images.length > 0 && !form.value.cover) {
        form.value.cover = form.value.images[0];
      }
    },
  });
};

// 删除图片
const removeImage = (index) => {
  form.value.images.splice(index, 1);
  if (index === 0 && form.value.images.length > 0) {
    form.value.cover = form.value.images[0];
  } else if (form.value.images.length === 0) {
    form.value.cover = "/static/goods/default.png";
  }
};

const submit = async () => {
  if (!requireLogin()) return;

  if (!form.value.name || !form.value.price || !form.value.desc) {
    uni.showToast({ title: "请完善信息", icon: "none" });
    return;
  }

  uni.showLoading({ title: isEditMode.value ? "更新中..." : "发布中..." });
  try {
    // 上传图片获取URL
    let imageUrls = [];
    let coverUrl = form.value.cover;

    if (form.value.images.length > 0) {
      for (const img of form.value.images) {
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
      // 更新封面图URL
      if (
        imageUrls.length > 0 &&
        form.value.cover !== "/static/goods/default.png"
      ) {
        coverUrl = imageUrls[0];
      }
    }

    const formData = {
      name: form.value.name,
      content: form.value.desc,
      price: form.value.price,
      location: form.value.location,
      cover: coverUrl,
      images: imageUrls,
    };

    if (isEditMode.value) {
      await secondhandStore.update(secondhandId.value, formData);
      uni.showToast({ title: "更新成功", icon: "success" });
    } else {
      await secondhandStore.publish(formData);
      uni.showToast({ title: "发布成功", icon: "success" });
    }

    setTimeout(() => uni.navigateBack(), 1500);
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
    height: 72rpx;
    background-color: $bg-light;
    border-radius: $border-radius-md;
    padding: 0 $spacing-16;
    font-size: $font-size-base;
    color: $text-primary;
    margin-top: $spacing-20;
    border: $border-width solid $border-light;
    box-sizing: border-box;
    display: flex;
    align-items: center;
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
    line-height: $line-height;
    box-sizing: border-box;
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

  &__image-list {
    display: flex;
    flex-wrap: wrap;
    margin-top: $spacing-20;
  }

  &__image-item {
    width: 160rpx;
    height: 160rpx;
    border-radius: $border-radius-lg;
    overflow: hidden;
    position: relative;
    margin-right: $spacing-20;
    margin-bottom: $spacing-20;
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
