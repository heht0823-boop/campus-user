<template>
  <view class="page-container publish-second">
    <view class="page-header">
      <AppHeader :title="isEdit ? '编辑二手商品' : '发布二手'" show-back />
    </view>
    <view class="page-body publish-second__body">
      <text class="publish-second__title">闲置转让</text>
      <text class="publish-second__desc">让每一件物品在校园内开启新旅程</text>
      <PhotoSlots v-model="imagePaths" title="宝贝图片（最多3张）" />
      <view class="publish-second__field">
        <text class="publish-second__label">商品名称*</text>
        <input class="publish-second__input" v-model="form.name" placeholder="例如：九成新 iPad Pro 11寸" />
      </view>
      <view class="publish-second__row flex-between">
        <view class="publish-second__field publish-second__half">
          <text class="publish-second__label">期望价格 (¥)*</text>
          <input class="publish-second__input" v-model="form.price" type="digit" placeholder="0.00" />
        </view>
        <view class="publish-second__field publish-second__half">
          <text class="publish-second__label">交易地点*</text>
          <view class="publish-second__input-wrap">
            <input class="publish-second__input publish-second__input--icon" v-model="form.location" placeholder="如：西区食堂" />
            <image class="publish-second__address-icon" src="/static/icons/publish_location_line.png" mode="aspectFit" />
            <text class="publish-second__action-text" @tap="openAddressPopup">获取</text>
          </view>
        </view>
      </view>
      <view class="publish-second__field">
        <text class="publish-second__label">详细描述*</text>
        <textarea class="publish-second__textarea" v-model="form.description" placeholder="描述一下宝贝的购入时间、成色、规格等..." />
      </view>
      <view class="publish-second__tips">
        <image class="publish-second__tips-icon" src="/static/icons/publish_info_line.png" mode="aspectFit" />
        <text class="publish-second__tips-text">贴心提示：真实的照片和诚恳的描述能增加 80% 的成交几率。请确保交易地点位于校园公共区域以保障安全。</text>
      </view>
    </view>
    <view class="publish-second__footer">
      <button class="publish-second__button" @tap="submit">
        <image class="publish-second__button-icon" src="/static/icons/publish_rocket_white.png" mode="aspectFit" />
        <text>{{ isEdit ? "保存修改" : "立即发布" }}</text>
      </button>
    </view>

    <view v-if="addressPopupVisible" class="publish-second__popup" @tap="addressPopupVisible = false">
      <view class="publish-second__popup-panel" @tap.stop>
        <view class="publish-second__popup-head flex-between">
          <text class="publish-second__popup-title">选择交易地点</text>
          <text class="publish-second__popup-close" @tap="addressPopupVisible = false">关闭</text>
        </view>
        <view v-if="userStore.addresses.length" class="publish-second__address-list">
          <view v-for="item in userStore.addresses" :key="item.id" class="publish-second__address-card" @tap="selectAddress(item)">
            <text class="publish-second__address-name">{{ item.contactName }} {{ item.tag || "" }}</text>
            <text class="publish-second__address-detail">{{ formatUserAddress(item) }}</text>
          </view>
        </view>
        <view class="publish-second__map-head">
          <text class="publish-second__map-title">在地图上标注并选择地址</text>
          <text class="publish-second__map-desc">{{ selectedMapAddress || "点击地图选择校内具体地点" }}</text>
        </view>
        <LocationMapPicker :location="selectedMapLocation" @select="applyMapLocation" />
        <button class="publish-second__map-button" @tap="confirmMapLocation">使用地图地址</button>
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed, reactive, ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import LocationMapPicker from "@/components/LocationMapPicker.vue";
import PhotoSlots from "@/components/PhotoSlots.vue";
import { useBusinessStore } from "@/store/business";
import { useUserStore } from "@/store/user";
import { formatUserAddress } from "@/utils/location";

const businessStore = useBusinessStore();
const userStore = useUserStore();
const imagePaths = ref([]);
const addressPopupVisible = ref(false);
const selectedMapLocation = ref({});
const selectedMapAddress = ref("");
const editId = ref("");
const isEdit = computed(() => Boolean(editId.value));
const form = reactive({ name: "", price: "", location: "", description: "", secondCategory: "二手闲置" });

async function openAddressPopup() {
  addressPopupVisible.value = true;
  try {
    await userStore.fetchAddresses(true);
  } catch (error) {
      console.error('发布失败:', error);
      uni.showToast({ title: error?.msg || error?.message || '发布失败，请稍后重试', icon: 'none' });
    }
}

function selectAddress(item) {
  form.location = formatUserAddress(item);
  addressPopupVisible.value = false;
}

function applyMapLocation(location = {}) {
  selectedMapLocation.value = location;
  selectedMapAddress.value = location.detailAddress || location.address || location.name || "";
}

function confirmMapLocation() {
  if (!selectedMapAddress.value) {
    uni.showToast({ title: "请先在地图上选择地址", icon: "none" });
    return;
  }
  form.location = selectedMapAddress.value;
  addressPopupVisible.value = false;
}

async function submit() {
  if (!form.name || !form.price || !form.location || !form.description) {
    uni.showToast({ title: "请完整填写商品信息", icon: "none" });
    return;
  }
  try {
    const payload = { ...form, price: Number(form.price), imageList: imagePaths.value.slice(0, 3) };
    if (isEdit.value) await businessStore.editPublish("second", editId.value, payload);
    else await businessStore.createSecondHand(payload);
    uni.showToast({ title: isEdit.value ? "修改成功" : "发布成功", icon: "none" });
    uni.navigateBack({ delta: 1 });
  } catch (error) {
      console.error('发布失败:', error);
      uni.showToast({ title: error?.msg || error?.message || '发布失败，请稍后重试', icon: 'none' });
    }
}

onLoad(async (options) => {
  if (options?.mode !== "edit" || !options?.id) return;
  editId.value = options.id;
  const item = await businessStore.fetchDetail("second", editId.value);
  form.name = item.name || item.title || "";
  form.price = item.price || "";
  form.location = item.location || "";
  form.description = item.description || "";
  form.secondCategory = item.category || "二手闲置";
  imagePaths.value = [...(item.imageList || [])];
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.publish-second {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-16 44rpx 220rpx;
  }

  &__title {
    display: block;
    color: $text-primary;
    font-family: $font-family-display;
    font-size: 60rpx;
    font-weight: $font-weight-normal;
    line-height: 1.1;
  }

  &__desc {
    display: block;
    margin: $spacing-12 0 $spacing-56;
    color: rgba(29, 46, 81, 0.68);
    font-size: 26rpx;
  }

  &__field {
    margin-bottom: $spacing-32;
  }

  &__label {
    display: block;
    margin-bottom: $spacing-12;
    color: $text-primary;
    font-size: 26rpx;
    font-weight: $font-weight-medium;
  }

  &__input,
  &__textarea {
    box-sizing: border-box;
    width: 100%;
    padding: 0 $spacing-28;
    border-radius: $radius-lg;
    background: $surface_container_high;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__input {
    height: 88rpx;
  }

  &__textarea {
    height: 220rpx;
    padding-top: $spacing-24;
  }

  &__input-wrap {
    position: relative;
  }

  &__input--icon {
    padding-right: 108rpx;
  }

  &__address-icon {
    position: absolute;
    right: 76rpx;
    top: 50%;
    width: 28rpx;
    height: 28rpx;
    transform: translateY(-50%);
  }

  &__action-text {
    position: absolute;
    right: $spacing-16;
    top: 0;
    height: 88rpx;
    color: $primary;
    font-size: 22rpx;
    line-height: 88rpx;
  }

  &__half {
    width: calc(50% - 16rpx);
  }

  &__tips {
    display: flex;
    align-items: flex-start;
    margin-top: $spacing-16;
    padding: $spacing-28;
    border-left: 4rpx solid $primary;
    border-radius: $radius-xl;
    background: rgba(237, 240, 255, 0.86);
  }

  &__tips-icon {
    width: 36rpx;
    height: 36rpx;
    margin-right: $spacing-16;
    flex-shrink: 0;
  }

  &__tips-text {
    color: rgba(29, 46, 81, 0.72);
    font-size: 22rpx;
    line-height: 1.55;
  }

  &__footer {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    padding: $spacing-32 52rpx calc(34rpx + env(safe-area-inset-bottom));
    background: rgba(255, 255, 255, 0.72);
    backdrop-filter: blur(20rpx);
    box-shadow: 0 -12rpx 40rpx rgba(29, 46, 81, 0.08);
  }

  &__button {
    height: 104rpx;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-base-rpx;
  }

  &__button-icon {
    width: 40rpx;
    height: 40rpx;
    margin-right: $spacing-12;
  }

  &__popup {
    position: fixed;
    z-index: 20;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    align-items: flex-end;
    background: rgba(29, 46, 81, 0.38);
  }

  &__popup-panel {
    width: 100%;
    max-height: 82vh;
    padding: $spacing-36;
    overflow-y: auto;
    border-radius: 44rpx 44rpx 0 0;
    background: $surface_container_lowest;
  }

  &__popup-head {
    margin-bottom: $spacing-24;
  }

  &__popup-title {
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__popup-close {
    color: $primary;
    font-size: $font-size-sm-rpx;
  }

  &__address-list {
    display: flex;
    flex-direction: column;
    gap: $spacing-16;
    margin-bottom: $spacing-28;
  }

  &__address-card {
    padding: $spacing-24;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__address-name,
  &__address-detail,
  &__map-title,
  &__map-desc {
    display: block;
  }

  &__address-name,
  &__map-title {
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__address-detail,
  &__map-desc {
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    line-height: 1.4;
  }

  &__map-head {
    margin-bottom: $spacing-20;
  }

  &__map-button {
    height: 88rpx;
    margin-top: $spacing-24;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-sm-rpx;
  }
}
</style>
