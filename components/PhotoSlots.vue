<template>
  <view class="photo-slots">
    <view class="photo-slots__head flex-between">
      <text class="photo-slots__title">{{ title }}</text>
      <text class="photo-slots__count"
        >{{ modelValue.length }} / {{ max }}</text
      >
    </view>
    <view class="photo-slots__list flex-between">
      <view
        v-for="index in max"
        :key="index"
        class="photo-slots__slot flex-col-center"
        :class="{ 'photo-slots__slot--entry': index === modelValue.length + 1 }"
        @tap="handleSlotTap(index)"
      >
        <image
          v-if="index <= modelValue.length"
          class="photo-slots__preview"
          :src="modelValue[index - 1]"
          mode="aspectFill"
        />
        <template v-else-if="index === modelValue.length + 1">
          <image
            class="photo-slots__icon"
            src="/static/icons/publish_camera_line.png"
            mode="aspectFit"
          />
          <text class="photo-slots__add-text">添加照片</text>
        </template>
      </view>
    </view>
  </view>
</template>

<script setup>
const props = defineProps({
  title: {
    type: String,
    default: "图片上传",
  },
  max: {
    type: Number,
    default: 3,
  },
  modelValue: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(["update:modelValue"]);

function handleSlotTap(index) {
  if (index <= props.modelValue.length) return;
  chooseImages();
}

function chooseImages() {
  const count = props.max - props.modelValue.length;
  if (count <= 0) {
    uni.showToast({ title: `最多上传 ${props.max} 张图片`, icon: "none" });
    return;
  }
  uni.chooseImage({
    count,
    sizeType: ["compressed"],
    sourceType: ["album", "camera"],
    success(res) {
      const tempPaths = res.tempFilePaths || [];
      const nextPhotos = props.modelValue.concat(tempPaths).slice(0, props.max);
      console.log("nextPhotos:", nextPhotos);
      emit("update:modelValue", nextPhotos);
    },
  });
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.photo-slots {
  margin-bottom: $spacing-32;

  &__head {
    margin-bottom: $spacing-16;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__count {
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__slot {
    width: 31%;
    height: 196rpx;
    border-radius: $radius-lg;
    background: $surface_container_high;
    box-shadow: none;
  }

  &__slot--entry {
    border: 2rpx dashed rgba(0, 93, 167, 0.28);
    background: rgba(221, 229, 255, 0.72);
  }

  &__icon {
    width: 40rpx;
    height: 40rpx;
    margin-bottom: $spacing-8;
  }

  &__preview {
    width: 100%;
    height: 100%;
    border-radius: $radius-lg;
  }

  &__add-text {
    color: $primary;
    font-size: $font-size-xs-rpx;
  }
}
</style>
