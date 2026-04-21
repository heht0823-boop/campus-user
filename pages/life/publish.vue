<template>
  <view class="bg-page">
    <!-- 1. 发布类型选择 -->
    <view class="bg-white rounded-lg p-24 m-16 mx-24 shadow-sm">
      <view class="text-base font-medium text-primary mb-20">选择发布类型</view>
      <view class="flex-between">
        <view
          v-for="(type, index) in typeList"
          :key="index"
          class="flex-1 bg-light rounded-md flex-center flex-col mr-12"
          :class=""
          @click="activeType = index"
        >
          <!-- 图标占位，去 iconfont 替换 -->
          <image :src="type.icon" class="mb-12"></image>
          <text class="text-xs">{{ type.name }}</text>
        </view>
      </view>
    </view>

    <!-- 2. 表单卡片 -->
    <view class="bg-white rounded-lg p-24 m-16 mx-24 shadow-sm">
      <!-- 标题 -->
      <view class="w-full mt-32">
        <view class="text-base font-medium text-primary mb-20">标题</view>
        <input class="input" v-model="form.title" placeholder="请输入标题..." />
      </view>

      <!-- 描述 -->
      <view class="w-full mt-32">
        <view class="text-base font-medium text-primary mb-20">详情描述</view>
        <textarea
          class="input"
          v-model="form.desc"
          placeholder="请详细描述..."
          auto-height
        ></textarea>
      </view>

      <!-- 地点 → 改为输入框 -->
      <view class="w-full mt-32">
        <view class="text-base font-medium text-primary mb-20">地点</view>
        <input
          class="input"
          v-model="form.location"
          placeholder="请输入地点，例如：一教、宿舍、食堂..."
        />
      </view>

      <!-- 图片上传 -->
      <view class="w-full mt-32">
        <view class="flex-between mb-20">
          <text class="text-base font-medium text-primary"
            >上传图片 (最多3张)</text
          >
          <text class="text-xs"
            >{{ form.images.length }}/3</text
          >
        </view>
        <view class="flex-wrap">
          <view
            v-for="(img, index) in form.images"
            :key="index"
            class="rounded-md overflow-hidden mr-20 mb-20"
          >
            <image :src="img" class="w-full"></image>
            <view
              class="rounded-xl text-white text-center text-lg"
              @click="removeImage(index)"
              >×</view
            >
          </view>

          <view
            v-if="form.images.length < 3"
            class="rounded-md bg-light border-light flex-center mr-20 mb-20"
            @click="chooseImage"
          >
            <image
              src="/static/icons/addDark.png"
              class="opacity-50"
            ></image>
          </view>
        </view>
      </view>
    </view>

    <!-- 协议 -->
    <view
      class="text-center px-24 text-xs mt-32"
    >
      发布即代表您已阅读并同意《校园社区文明公约》，请确保信息真实有效。
    </view>

    <!-- 发布按钮 -->
    <view class="px-24 mt-32">
      <button class="btn w-full" @click="handlePublish">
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

<style scoped>

@import "@/styles/variables.scss";

/* 页面个性化样式 */
  min-height: 100vh;
}

  padding-bottom: $spacing-40;
}

.shadow-sm {
  box-shadow: $shadow-sm;
}

  height: 120rpx;
}

  width: 180rpx;
}

  height: 180rpx;
}

.mr-12 {
  margin-right: $spacing-12;
}

.mb-12 {
  margin-bottom: $spacing-12;
}

  width: 40rpx;
}

  height: 40rpx;
}

.text-xs {
  font-size: $font-size-xs;
}

.w-full {
  width: 100%;
}

.mt-32 {
  margin-top: $spacing-32;
}

.mb-20 {
  margin-bottom: $spacing-20;
}

.text-base {
  font-size: $font-size-base;
}

.font-medium {
  font-weight: $font-weight-medium;
}

.text-primary {
  color: $text-primary;
}

  color: $text-placeholder;
}

.text-center {
  text-align: center;
}

  line-height: 1.5;
}

.px-24 {
  padding-left: $spacing-24;
  padding-right: $spacing-24;
}

.mt-32 {
  margin-top: $spacing-32;
}

  position: relative;
}

.overflow-hidden {
  overflow: hidden;
}

  position: absolute;
}

  top: -10rpx;
}

  right: -10rpx;
}

  width: 36rpx;
}

  height: 36rpx;
}

  background-color: rgba(0, 0, 0, 0.6);
}

.rounded-xl {
  border-radius: $border-radius-xl;
}

.text-white {
  color: $text-white;
}

.text-center {
  text-align: center;
}

  line-height: 36rpx;
}

.text-lg {
  font-size: $font-size-lg;
}

  border-width: 2rpx;
}

  border-style: dashed;
}

.border-light {
  border-color: $border-light;
}

  width: 48rpx;
}

  height: 48rpx;
}

.opacity-50 {
  opacity: 0.5;
}

.mr-20 {
  margin-right: $spacing-20;
}

.mb-20 {
  margin-bottom: $spacing-20;
}

.flex-1 {
  flex: 1;
}

.flex {
  display: flex;
}

.flex-col {
  flex-direction: column;
}

  align-items: center;
}

  justify-content: center;
}

  justify-content: space-between;
}

.flex-wrap {
  flex-wrap: wrap;
}

.bg-light {
  background-color: $bg-light;
}

.rounded-md {
  border-radius: $border-radius-md;
}

.bg-primary {
  background-color: $primary;
}

.text-white {
  color: $text-white;
}

</style>
