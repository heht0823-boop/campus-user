<template>
  <view class="page-container publish-page">
    <view class="page-header">
      <AppHeader title="发布信息" show-back />
    </view>

    <view class="page-body publish-page__body">
      <text class="publish-page__label">选择发布类型</text>
      <view class="publish-page__types">
        <view
          v-for="item in types"
          :key="item.type"
          class="publish-page__type"
          :class="{ 'publish-page__type--active': activeType === item.type }"
          @tap="selectType(item)"
        >
          <image class="publish-page__type-icon" :src="item.icon" mode="aspectFit" />
          <text class="publish-page__type-title">{{ item.title }}</text>
          <text class="publish-page__type-subtitle">{{ item.subtitle }}</text>
        </view>
      </view>

      <view class="publish-page__form">
        <view class="publish-page__field">
          <text class="publish-page__field-label">标题*</text>
          <input v-model="preview.title" placeholder="给你的发布起个吸引人的标题..." />
        </view>

        <view class="publish-page__field">
          <text class="publish-page__field-label">详情描述*</text>
          <textarea v-model="preview.content" placeholder="描述一下具体情况、时间或具体要求..." />
        </view>

        <view class="publish-page__field">
          <text class="publish-page__field-label">时间*</text>
          <view class="publish-page__input-action">
            <input v-model="preview.time" placeholder="拾取时间/截止时间" />
            <image src="/static/icons/time_picker.png" mode="aspectFit" @tap="chooseTime" />
          </view>
        </view>

        <template v-if="activeType === 'run'">
          <view class="publish-page__field">
            <text class="publish-page__field-label">送达地点*</text>
            <input v-model="preview.toLocation" placeholder="输入需要送达的位置" />
          </view>
          <view class="publish-page__field">
            <text class="publish-page__field-label">任务酬金*</text>
            <input v-model="preview.reward" type="digit" placeholder="输入悬赏金额" />
          </view>
        </template>

        <template v-if="activeType === 'second'">
          <view class="publish-page__field">
            <text class="publish-page__field-label">期望价格*</text>
            <input v-model="preview.price" type="digit" placeholder="输入转让价格" />
          </view>
          <view class="publish-page__field">
            <text class="publish-page__field-label">商品分类*</text>
            <input v-model="preview.secondCategory" placeholder="如：数码、教材、生活用品" />
          </view>
        </template>

        <view class="publish-page__field">
          <text class="publish-page__field-label">备注</text>
          <input v-model="preview.remark" placeholder="有什么需要提醒注意的" />
        </view>

        <view class="publish-page__field">
          <text class="publish-page__field-label">图片上传</text>
          <view class="publish-page__photos">
            <view v-for="index in 3" :key="index" class="publish-page__photo" @tap="chooseImages">
              <image
                v-if="imagePaths[index - 1]"
                class="publish-page__photo-preview"
                :src="imagePaths[index - 1]"
                mode="aspectFill"
              />
              <template v-else-if="index === imagePaths.length + 1">
                <image src="/static/icons/camera.png" mode="aspectFit" />
                <text>添加照片</text>
              </template>
            </view>
          </view>
        </view>

        <view class="publish-page__field publish-page__field--last">
          <text class="publish-page__field-label">地点*</text>
          <view class="publish-page__location">
            <image src="/static/icons/map_address.png" mode="aspectFit" />
            <input v-model="preview.location" placeholder="输入相关地点或从地图选择" />
            <text @tap="openAddressPopup">获取</text>
          </view>
        </view>
      </view>

      <view class="publish-page__map">
        <LocationMapPicker :location="selectedMapLocation" @select="applyMapLocation" />
      </view>
    </view>

    <view v-if="addressPopupVisible" class="publish-page__popup" @tap="addressPopupVisible = false">
        <view class="publish-page__popup-panel" @tap.stop>
          <view class="publish-page__popup-head flex-between">
            <text>选择常用地址</text>
          <text class="publish-page__popup-close" @tap="addressPopupVisible = false">关闭</text>
          </view>

        <view v-if="userStore.isLoading" class="publish-page__address-empty">
          <image src="/static/icons/address_deraction.png" mode="aspectFit" />
          <text>正在获取地址</text>
          <text>请稍等片刻</text>
        </view>

        <view v-else-if="userStore.addresses.length" class="publish-page__address-list">
          <view
            v-for="item in userStore.addresses"
            :key="item.id"
            class="publish-page__address-card"
            :class="{ 'publish-page__address-card--default': item.isDefault === 1 }"
            @tap="selectAddress(item)"
          >
            <view class="publish-page__address-tags">
              <text v-if="item.isDefault === 1">默认</text>
              <text v-if="item.tag">{{ item.tag }}</text>
            </view>
            <text class="publish-page__address-name">{{ item.contactName }} {{ maskPhone(item.contactPhone) }}</text>
            <text class="publish-page__address-detail">{{ formatUserAddress(item) }}</text>
          </view>
        </view>

        <view v-else class="publish-page__address-empty">
          <image src="/static/icons/address_deraction.png" mode="aspectFit" />
          <text>还没有可用地址</text>
          <text>新增后可以在发布时快速填入地点</text>
          <button @tap="goAddAddress">新增地址</button>
        </view>
      </view>
    </view>

    <view class="publish-page__footer">
      <button class="publish-page__button" :disabled="isSubmitting" @tap="submit">
        <image src="/static/icons/publish.png" mode="aspectFit" />
        <text>{{ isSubmitting ? "发布中..." : "立即发布" }}</text>
      </button>
    </view>
  </view>
</template>

<script setup>
import { computed, reactive, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import LocationMapPicker from "@/components/LocationMapPicker.vue";
import { useBusinessStore } from "@/store/business";
import { useFeedbackStore } from "@/store/feedback";
import { useUserStore } from "@/store/user";
import { formatUserAddress } from "@/utils/location";

const businessStore = useBusinessStore();
const feedbackStore = useFeedbackStore();
const userStore = useUserStore();
const activeType = ref("lost");
const imagePaths = ref([]);
const isSubmitting = ref(false);
const addressPopupVisible = ref(false);
const selectedMapLocation = ref({});
const preview = reactive({
  title: "",
  content: "",
  time: "",
  remark: "",
  location: "",
  toLocation: "",
  reward: "",
  price: "",
  secondCategory: "",
});

const types = [
  {
    type: "lost",
    title: "失物招领",
    subtitle: "Lost & Found",
    icon: "/static/icons/publish_lost_found.png",
  },
  {
    type: "run",
    title: "校园跑腿",
    subtitle: "Campus Runner",
    icon: "/static/icons/publish_errand.png",
  },
  {
    type: "second",
    title: "二手交易",
    subtitle: "Pre-loved",
    icon: "/static/icons/publish_secondhand.png",
  },
  {
    type: "feedback",
    title: "其他发布",
    subtitle: "General Post",
    icon: "/static/icons/other_publish.png",
  },
];
const currentType = computed(() => types.find((item) => item.type === activeType.value) || types[0]);

function selectType(item) {
  activeType.value = item.type;
}

function chooseTime() {
  const now = new Date();
  const pad = (value) => String(value).padStart(2, "0");
  preview.time = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

async function openAddressPopup() {
  addressPopupVisible.value = true;
  try {
    await userStore.fetchAddresses(true);
  } catch (error) {}
}

function selectAddress(item) {
  preview.location = formatUserAddress(item);
  addressPopupVisible.value = false;
}

function applyMapLocation(location) {
  selectedMapLocation.value = location;
  preview.location = location.address || location.name || preview.location;
}

function goAddAddress() {
  addressPopupVisible.value = false;
  uni.navigateTo({ url: "/pages/user/address-edit" });
}

function maskPhone(phone = "") {
  return phone.replace(/^(\d{3})\d+(\d{4})$/, "$1 **** $2");
}

function chooseImages() {
  const count = 3 - imagePaths.value.length;
  if (count <= 0) {
    uni.showToast({ title: "最多上传 3 张图片", icon: "none" });
    return;
  }
  uni.chooseImage({
    count,
    sizeType: ["compressed"],
    sourceType: ["album", "camera"],
    success(res) {
      imagePaths.value = imagePaths.value.concat(res.tempFilePaths || []).slice(0, 3);
    },
  });
}

function validate() {
  if (!preview.title || !preview.content || !preview.time || !preview.location) {
    uni.showToast({ title: "请完整填写标题、描述、时间和地点", icon: "none" });
    return false;
  }
  if (activeType.value === "run" && (!preview.toLocation || !preview.reward)) {
    uni.showToast({ title: "请填写送达地点和任务酬金", icon: "none" });
    return false;
  }
  if (activeType.value === "second" && (!preview.price || !preview.secondCategory)) {
    uni.showToast({ title: "请填写价格和商品分类", icon: "none" });
    return false;
  }
  return true;
}

async function submit() {
  if (isSubmitting.value || !validate()) return;
  isSubmitting.value = true;
  try {
    const imageList = imagePaths.value.slice(0, 3);
    if (activeType.value === "lost") {
      await businessStore.createLostFound({
        lostType: 2,
        name: preview.title,
        location: preview.location,
        lostTime: preview.time,
        content: preview.content,
        remark: preview.remark,
        imageList,
      });
    } else if (activeType.value === "run") {
      await businessStore.createErrand({
        runType: preview.title,
        description: preview.content,
        fromLocation: preview.location,
        toLocation: preview.toLocation,
        reward: Number(preview.reward),
        deadline: preview.time,
        remark: preview.remark,
        imageList,
      });
    } else if (activeType.value === "second") {
      await businessStore.createSecondHand({
        name: preview.title,
        price: Number(preview.price),
        location: preview.location,
        description: preview.content,
        secondCategory: preview.secondCategory,
        imageList,
      });
    } else {
      await feedbackStore.publish({
        title: preview.title,
        content: preview.content,
        feedbackType: currentType.value.title,
        imageList,
      });
    }
    uni.showToast({ title: "发布成功", icon: "none" });
    uni.navigateBack({ delta: 1 });
  } catch (error) {
  } finally {
    isSubmitting.value = false;
  }
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.publish-page {
  min-height: 100vh;
  padding-bottom: 184rpx;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-36 $spacing-48;
  }

  &__label {
    display: block;
    margin: $spacing-12 0 $spacing-24;
    color: #7c8ca9;
    font-size: $font-size-sm-rpx;
  }

  &__types {
    display: flex;
    flex-wrap: wrap;
    gap: $spacing-28 $spacing-28;
  }

  &__type {
    width: calc((100% - #{$spacing-28}) / 2);
    min-height: 196rpx;
    padding: $spacing-32 $spacing-40;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
    box-shadow: inset 0 0 0 2rpx rgba(255, 255, 255, 0.8);
  }

  &__type--active {
    background: #0d6fb8;
    box-shadow:
      inset 0 0 0 4rpx #f9fbff,
      0 0 0 4rpx #3a8bff;
  }

  &__type-icon {
    display: block;
    width: 48rpx;
    height: 48rpx;
    margin-bottom: $spacing-20;
  }

  &__type-title,
  &__type-subtitle {
    display: block;
  }

  &__type-title {
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    line-height: 1.2;
  }

  &__type-subtitle {
    margin-top: $spacing-6;
    color: #7384a4;
    font-size: $font-size-xs-rpx;
    line-height: 1.2;
  }

  &__type--active &__type-title,
  &__type--active &__type-subtitle {
    color: $on_primary;
  }

  &__type--active &__type-icon {
    filter: brightness(0) invert(1);
  }

  &__form {
    margin-top: $spacing-48;
    padding: $spacing-40 $spacing-48 $spacing-36;
    border-radius: 48rpx;
    background: #edf1ff;
  }

  &__field {
    margin-bottom: $spacing-36;
  }

  &__field--last {
    margin-bottom: 0;
  }

  &__field-label {
    display: block;
    margin-bottom: $spacing-14;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__field input,
  &__field textarea,
  &__input-action,
  &__location {
    width: 100%;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
  }

  &__field input {
    height: 96rpx;
    padding: 0 $spacing-28;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__field textarea {
    height: 224rpx;
    padding: $spacing-28;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
    line-height: 1.5;
  }

  &__input-action,
  &__location {
    display: flex;
    align-items: center;
    overflow: hidden;
  }

  &__input-action input,
  &__location input {
    flex: 1;
    min-width: 0;
    padding-right: $spacing-16;
  }

  &__input-action image {
    flex-shrink: 0;
    width: 28rpx;
    height: 28rpx;
    margin-right: $spacing-28;
  }

  &__photos {
    display: flex;
    gap: $spacing-8;
  }

  &__photo {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    flex: 1;
    height: 176rpx;
    border: 2rpx dashed #a9c5ef;
    border-radius: $radius-lg;
    background: #d8e4ff;
  }

  &__photo image {
    width: 42rpx;
    height: 42rpx;
    margin-bottom: $spacing-8;
  }

  &__photo-preview {
    width: 100% !important;
    height: 100% !important;
    margin-bottom: 0 !important;
    border-radius: $radius-lg;
  }

  &__photo text {
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__location {
    height: 96rpx;
  }

  &__location image {
    flex-shrink: 0;
    width: 36rpx;
    height: 36rpx;
    margin-left: $spacing-24;
  }

  &__location text {
    flex-shrink: 0;
    padding: 0 $spacing-28 0 $spacing-16;
    color: $error-color;
    font-size: $font-size-sm-rpx;
  }

  &__map {
    margin-top: $spacing-40;
  }

  &__popup {
    position: fixed;
    z-index: 20;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: $spacing-40;
    background: rgba(29, 46, 81, 0.38);
  }

  &__popup-panel {
    width: 100%;
    max-height: 76vh;
    padding: $spacing-36;
    overflow-y: auto;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 24rpx 64rpx rgba(29, 46, 81, 0.18);
  }

  &__popup-head {
    margin-bottom: $spacing-28;
  }

  &__popup-head text {
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    font-weight: $font-weight-medium;
  }

  &__popup-close {
    flex-shrink: 0;
    padding: $spacing-8 $spacing-18;
    border-radius: 28rpx;
    background: $surface_container_low;
    color: $primary !important;
    font-size: $font-size-xs-rpx !important;
    font-weight: $font-weight-normal !important;
  }

  &__address-list {
    display: flex;
    flex-direction: column;
    gap: $spacing-24;
  }

  &__address-card {
    padding: $spacing-32;
    border-radius: $radius-xl;
    background: #eef2ff;
  }

  &__address-card--default {
    background: #ffffff;
    box-shadow: inset 0 0 0 2rpx rgba(0, 93, 167, 0.12);
  }

  &__address-tags text {
    margin-right: $spacing-12;
    padding: $spacing-4 $spacing-16;
    border-radius: $radius-xl;
    background: $bg-info;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__address-tags text:first-child {
    background: $bg-success;
    color: $tertiary;
  }

  &__address-name {
    display: block;
    margin-top: $spacing-20;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__address-detail {
    display: block;
    margin-top: $spacing-12;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.5;
  }

  &__address-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: $spacing-40 0 $spacing-16;
    text-align: center;
  }

  &__address-empty image {
    width: 112rpx;
    height: 112rpx;
    margin-bottom: $spacing-24;
    opacity: 0.42;
  }

  &__address-empty text:nth-child(2) {
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__address-empty text:nth-child(3) {
    margin-top: $spacing-10;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__address-empty button {
    height: 80rpx;
    margin-top: $spacing-32;
    padding: 0 $spacing-48;
    border-radius: 40rpx;
    background: linear-gradient(135deg, #0870b7, #63aefe);
    color: $on_primary;
    font-size: $font-size-sm-rpx;
    line-height: 80rpx;
  }

  &__footer {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    padding: $spacing-32 $spacing-56 $spacing-48;
    background: linear-gradient(180deg, rgba(246, 246, 255, 0), $surface 28%);
  }

  &__button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 104rpx;
    padding: 0;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, #0b6ead, #62a9ff);
    color: $on_primary;
    font-size: $font-size-base-rpx;
    line-height: 104rpx;
    box-shadow: 0 20rpx 40rpx rgba(0, 93, 167, 0.18);
  }

  &__button image {
    width: 42rpx;
    height: 42rpx;
    margin-right: $spacing-16;
    filter: brightness(0) invert(1);
  }

  &__button[disabled] {
    opacity: 0.72;
  }
}
</style>
