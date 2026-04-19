<template>
  <view class="life-publish-page">
    <!-- 1. 发布类型选择 -->
    <view class="life-publish-page__card">
      <view class="life-publish-page__title">选择发布类型</view>
      <view class="life-publish-page__type-tabs">
        <view
          v-for="(type, index) in typeList"
          :key="index"
          class="life-publish-page__type-tab"
          :class="{
            'life-publish-page__type-tab--active': activeType === index,
          }"
          @click="activeType = index"
        >
          <!-- 图标占位，去 iconfont 替换 -->
          <image :src="type.icon" class="life-publish-page__tab-icon"></image>
          <text class="life-publish-page__tab-text">{{ type.name }}</text>
        </view>
      </view>
    </view>

    <!-- 2. 表单卡片 -->
    <view class="life-publish-page__card">
      <!-- 标题 -->
      <view class="life-publish-page__form-item">
        <view class="life-publish-page__title">标题</view>
        <input
          class="life-publish-page__input"
          v-model="form.title"
          placeholder="请输入标题..."
        />
      </view>

      <!-- 描述 -->
      <view class="life-publish-page__form-item">
        <view class="life-publish-page__title">详情描述</view>
        <textarea
          class="life-publish-page__textarea"
          v-model="form.desc"
          placeholder="请详细描述..."
          auto-height
        ></textarea>
      </view>

      <!-- 地点 → 改为输入框 -->
      <view class="life-publish-page__form-item">
        <view class="life-publish-page__title">地点</view>
        <input
          class="life-publish-page__input"
          v-model="form.location"
          placeholder="请输入地点，例如：一教、宿舍、食堂..."
        />
      </view>

      <!-- 图片上传 -->
      <view class="life-publish-page__form-item">
        <view class="life-publish-page__flex-between">
          <text class="life-publish-page__title">上传图片 (最多3张)</text>
          <text class="life-publish-page__tip">{{ form.images.length }}/3</text>
        </view>
        <view class="life-publish-page__image-list">
          <view
            v-for="(img, index) in form.images"
            :key="index"
            class="life-publish-page__image-item"
          >
            <image :src="img" class="life-publish-page__upload-img"></image>
            <view
              class="life-publish-page__delete-btn"
              @click="removeImage(index)"
              >×</view
            >
          </view>

          <view
            v-if="form.images.length < 3"
            class="life-publish-page__image-item life-publish-page__add-btn"
            @click="chooseImage"
          >
            <image
              src="/static/icons/addDark.png"
              class="life-publish-page__add-icon"
            ></image>
          </view>
        </view>
      </view>
    </view>

    <!-- 协议 -->
    <view class="life-publish-page__agreement-tip">
      发布即代表您已阅读并同意《校园社区文明公约》，请确保信息真实有效。
    </view>

    <!-- 发布按钮 -->
    <view class="life-publish-page__publish-btn">
      <button class="life-publish-page__btn" @click="handlePublish">
        立即发布
      </button>
    </view>
  </view>
</template>

<script setup>
import { ref } from "vue";
import { useLostFoundStore } from "@/store/lostFound";
import { useErrandStore } from "@/store/errand";
import { useSecondhandStore } from "@/store/secondhand";
import { requireLogin } from "@/utils/auth";
import { uploadImage } from "@/apis/upload";

const lostFoundStore = useLostFoundStore();
const errandStore = useErrandStore();
const secondhandStore = useSecondhandStore();

// 发布类型（你要的 4 个）
const typeList = ref([
  { name: "失物招领", icon: "/static/icons/functionIcon/失物招领.png" },
  { name: "校园跑腿", icon: "/static/icons/functionIcon/跑腿代办.png" },
  { name: "二手交易", icon: "/static/icons/functionIcon/二手交易.png" },
  { name: "其他", icon: "/static/icons/functionIcon/其他.png" },
]);
const activeType = ref(0);

// 表单数据
const form = ref({
  title: "",
  desc: "",
  location: "",
  images: [],
  contact: "",
  price: "",
});

// 选择图片
const chooseImage = () => {
  uni.chooseImage({
    count: 3 - form.value.images.length,
    sizeType: ["compressed"],
    success: (res) => {
      form.value.images.push(...res.tempFilePaths);
    },
  });
};

// 删除图片
const removeImage = (index) => {
  form.value.images.splice(index, 1);
};

// 发布
const handlePublish = async () => {
  if (!requireLogin()) return;

  if (!form.value.title) {
    uni.showToast({ title: "请输入标题", icon: "none" });
    return;
  }
  if (!form.value.desc) {
    uni.showToast({ title: "请输入详情", icon: "none" });
    return;
  }
  if (!form.value.location) {
    uni.showToast({ title: "请输入地点", icon: "none" });
    return;
  }

  const type = typeList.value[activeType.value].name;
  let result;

  try {
    // 上传图片获取URL
    let imageUrls = [];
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
    }

    if (type === "失物招领") {
      result = await lostFoundStore.publish({
        title: form.value.title,
        content: form.value.desc,
        location: form.value.location,
        images: imageUrls,
        contact: form.value.contact,
      });
    } else if (type === "校园跑腿") {
      if (!form.value.price) {
        uni.showToast({ title: "请输入酬金", icon: "none" });
        return;
      }
      result = await errandStore.publish({
        title: form.value.title,
        content: form.value.desc,
        address: form.value.location,
        price: form.value.price,
        images: imageUrls,
      });
    } else if (type === "二手交易") {
      if (!form.value.price) {
        uni.showToast({ title: "请输入价格", icon: "none" });
        return;
      }
      result = await secondhandStore.publish({
        name: form.value.title,
        content: form.value.desc,
        price: form.value.price,
        location: form.value.location,
        cover: imageUrls[0] || "",
        images: imageUrls,
      });
    } else {
      // 其他类型暂时按失物招领处理
      result = await lostFoundStore.publish({
        title: form.value.title,
        content: form.value.desc,
        location: form.value.location,
        images: imageUrls,
        contact: form.value.contact,
      });
    }

    uni.showToast({
      title: "发布成功",
      icon: "success",
      duration: 1500,
    });

    // 发布成功后返回上一页
    setTimeout(() => {
      uni.navigateBack();
    }, 1500);
  } catch (error) {
    console.error("发布失败:", error);
    uni.showToast({
      title: "发布失败",
      icon: "none",
      duration: 1500,
    });
  }
};
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.life-publish-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding-bottom: $spacing-40;

  &__card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    padding: $spacing-24;
    margin: $spacing-16 $spacing-24;
    box-shadow: $shadow-sm;
  }

  &__title {
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    color: $text-primary;
    margin-bottom: $spacing-20;
  }

  &__type-tabs {
    display: flex;
    justify-content: space-between;
  }

  &__type-tab {
    flex: 1;
    height: 120rpx;
    background: $bg-light;
    border-radius: $border-radius-md;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin-right: $spacing-12;
    color: $text-secondary;
    transition: $transition-base;

    &:last-child {
      margin-right: 0;
    }

    &--active {
      background: $primary;
      color: $text-white;
    }
  }

  &__tab-icon {
    width: 40rpx;
    height: 40rpx;
    margin-bottom: $spacing-12;
  }

  &__tab-text {
    font-size: $font-size-xs;
  }

  &__form-item {
    width: 100%;
    margin-top: $spacing-32;
  }

  &__input {
    width: 100%;
    height: 72rpx;
    padding: 0 $spacing-16;
    border: $border-width solid $border-light;
    border-radius: $border-radius-md;
    font-size: $font-size-base;
    color: $text-primary;
    background-color: $bg-page;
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
    background-color: $bg-page;
    min-height: 120rpx;
    box-sizing: border-box;
    line-height: $line-height;
  }

  &__flex-between {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: $spacing-20;
  }

  &__tip {
    font-size: $font-size-xs;
    color: $text-placeholder;
  }

  &__image-list {
    display: flex;
    flex-wrap: wrap;
  }

  &__image-item {
    width: 180rpx;
    height: 180rpx;
    border-radius: $border-radius-md;
    overflow: hidden;
    position: relative;
    margin-right: $spacing-20;
    margin-bottom: $spacing-20;

    &:nth-child(3n) {
      margin-right: 0;
    }
  }

  &__upload-img {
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

  &__add-btn {
    background: $bg-light;
    border: 2rpx dashed $border-light;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__add-icon {
    width: 48rpx;
    height: 48rpx;
    opacity: 0.5;
  }

  &__agreement-tip {
    text-align: center;
    line-height: 1.5;
    padding: 0 $spacing-24;
    font-size: $font-size-xs;
    color: $text-placeholder;
    margin-top: $spacing-32;
  }

  &__publish-btn {
    padding: 0 $spacing-24;
    margin-top: $spacing-32;
  }

  &__btn {
    width: 100%;
    background-color: $primary;
    color: $text-white;
    border-radius: $border-radius-lg;
    padding: $spacing-20;
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    border: none;
    transition: $transition-base;

    &:active {
      opacity: 0.9;
    }

    &:disabled {
      opacity: 0.6;
    }
  }
}
</style>
