<template>
  <view class="page-container publish-lost">
    <view class="page-header">
      <AppHeader :title="isEdit ? '编辑失物招领' : '失物招领'" show-back />
    </view>

    <view class="page-body publish-lost__body">
      <view class="publish-lost__seg flex-between">
        <text
          class="publish-lost__seg-item"
          :class="{ 'publish-lost__seg-item--active': form.lostType === 2 }"
          @tap="form.lostType = 2"
          >捡到物品</text
        >
        <text
          class="publish-lost__seg-item"
          :class="{ 'publish-lost__seg-item--active': form.lostType === 1 }"
          @tap="form.lostType = 1"
          >丢失物品</text
        >
      </view>

      <view class="publish-lost__field">
        <text class="publish-lost__label">物品名称</text>
        <input
          class="publish-lost__input"
          v-model="form.name"
          placeholder="例如：蓝色帆布包"
        />
      </view>

      <view class="publish-lost__field">
        <view class="publish-lost__label-row">
          <image
            class="publish-lost__label-icon"
            src="/static/icons/publish_location_line.png"
            mode="aspectFit"
          />
          <text class="publish-lost__label">地点</text>
        </view>
        <view class="publish-lost__action-input">
          <input
            class="publish-lost__input publish-lost__input--action"
            v-model="form.location"
            placeholder="例如：图书馆三楼阅览室"
          />
          <text class="publish-lost__action-text" @tap="openAddressPopup"
            >获取</text
          >
        </view>
      </view>

      <view class="publish-lost__field">
        <view class="publish-lost__label-row">
          <image
            class="publish-lost__label-icon"
            src="/static/icons/publish_time_line.png"
            mode="aspectFit"
          />
          <text class="publish-lost__label">时间</text>
        </view>
        <picker mode="date" :value="form.lostTime" @change="chooseTime">
          <view class="publish-lost__input-wrap">
            <input
              class="publish-lost__input"
              :value="form.lostTime"
              disabled
              placeholder="请选择时间"
            />
            <image
              class="publish-lost__right-icon"
              src="/static/icons/publish_calendar_line.png"
              mode="aspectFit"
            />
          </view>
        </picker>
      </view>

      <PhotoSlots v-model="imagePaths" title="图片上传" />

      <view class="publish-lost__field">
        <text class="publish-lost__label">详细描述</text>
        <textarea
          class="publish-lost__textarea"
          v-model="form.content"
          placeholder="请详细描述物品特征、包含内容等，方便失主确认..."
        />
      </view>

      <view class="publish-lost__field">
        <text class="publish-lost__label">备注</text>
        <input
          class="publish-lost__input publish-lost__input--short"
          v-model="form.remark"
          placeholder="有什么需要注意的"
        />
      </view>
    </view>

    <view class="publish-lost__footer">
      <button class="publish-lost__button" @tap="submit">
        <image
          class="publish-lost__button-icon"
          src="/static/icons/publish_rocket_white.png"
          mode="aspectFit"
        />
        <text class="publish-lost__button-text">{{ isEdit ? "保存修改" : "立即发布" }}</text>
      </button>
    </view>

    <view
      v-if="addressPopupVisible"
      class="publish-lost__popup"
      @tap="addressPopupVisible = false"
    >
      <view class="publish-lost__popup-panel" @tap.stop>
        <view class="publish-lost__popup-head flex-between">
          <text class="publish-lost__popup-title">选择地点</text>
          <text
            class="publish-lost__popup-close"
            @tap="addressPopupVisible = false"
            >关闭</text
          >
        </view>
        <view
          v-if="userStore.addresses.length"
          class="publish-lost__address-list"
        >
          <view
            v-for="item in userStore.addresses"
            :key="item.id"
            class="publish-lost__address-card"
            @tap="selectAddress(item)"
          >
            <text class="publish-lost__address-name"
              >{{ item.contactName }} {{ item.tag || "" }}</text
            >
            <text class="publish-lost__address-detail">{{
              formatUserAddress(item)
            }}</text>
          </view>
        </view>
        <view class="publish-lost__map-head">
          <text class="publish-lost__map-title">在地图上标注并选择地址</text>
          <text class="publish-lost__map-desc">{{
            selectedMapAddress || "点击地图选择校内具体地点"
          }}</text>
        </view>
        <LocationMapPicker
          :location="selectedMapLocation"
          @select="applyMapLocation"
        />
        <button class="publish-lost__map-button" @tap="confirmMapLocation">
          使用地图地址
        </button>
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
const form = reactive({
  lostType: 2,
  name: "",
  location: "",
  lostTime: "",
  content: "",
  remark: "",
});

function chooseTime(event) {
  form.lostTime = event.detail.value;
}

async function openAddressPopup() {
  addressPopupVisible.value = true;
  try {
    await userStore.fetchAddresses(true);
  } catch (error) {
    console.error("发布失败:", error);
    uni.showToast({
      title: error?.msg || error?.message || "发布失败，请稍后重试",
      icon: "none",
    });
  }
}

function selectAddress(item) {
  form.location = formatUserAddress(item);
  addressPopupVisible.value = false;
}

function applyMapLocation(location = {}) {
  selectedMapLocation.value = location;
  selectedMapAddress.value =
    location.detailAddress || location.address || location.name || "";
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
  if (!form.name || !form.location || !form.lostTime || !form.content) {
    uni.showToast({ title: "请完整填写失物信息", icon: "none" });
    return;
  }
  try {
    const payload = {
      ...form,
      imageList: imagePaths.value.slice(0, 3),
    };
    if (isEdit.value) await businessStore.editPublish("lost", editId.value, payload);
    else await businessStore.createLostFound(payload);
    uni.showToast({ title: isEdit.value ? "修改成功" : "发布成功", icon: "none" });
    uni.navigateBack({ delta: 1 });
  } catch (error) {
    console.error("发布失败:", error);
    uni.showToast({
      title: error?.msg || error?.message || "发布失败，请稍后重试",
      icon: "none",
    });
  }
}

onLoad(async (options) => {
  if (options?.mode !== "edit" || !options?.id) return;
  editId.value = options.id;
  const item = await businessStore.fetchDetail("lost", editId.value);
  form.lostType = Number(item.lostType || 2);
  form.name = item.name || item.title || "";
  form.location = item.location || "";
  form.lostTime = String(item.eventTime || "").slice(0, 10);
  form.content = item.description || "";
  form.remark = item.remark || "";
  imagePaths.value = [...(item.imageList || [])];
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.publish-lost {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-72 $spacing-48 200rpx;
  }

  &__seg {
    height: 96rpx;
    margin-bottom: $spacing-32;
    padding: $spacing-8;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__seg-item {
    width: 50%;
    height: 80rpx;
    border-radius: $radius-lg;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 80rpx;
    text-align: center;
  }

  &__seg-item--active {
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    box-shadow: 0 12rpx 24rpx rgba(47, 107, 255, 0.16);
  }

  &__field {
    margin-bottom: $spacing-32;
  }

  &__label,
  &__label-row {
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__label {
    display: block;
    margin-bottom: $spacing-14;
  }

  &__label-row {
    display: flex;
    align-items: center;
    margin-bottom: $spacing-14;
  }

  &__label-row &__label {
    margin-bottom: 0;
  }

  &__label-icon {
    width: 36rpx;
    height: 36rpx;
    margin-right: $spacing-8;
  }

  &__input,
  &__textarea {
    box-sizing: border-box;
    width: 100%;
    border-radius: $radius-xl;
    background: $surface_container_high;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__input {
    height: 96rpx;
    padding: 0 $spacing-28;
  }

  &__input--short {
    height: 80rpx;
  }

  &__textarea {
    height: 246rpx;
    padding: $spacing-28;
    line-height: 1.6;
  }

  &__action-input,
  &__input-wrap {
    position: relative;
  }

  &__input--action {
    width: calc(100% - 116rpx);
  }

  &__action-text {
    position: absolute;
    right: 0;
    top: 0;
    height: 96rpx;
    color: $error-color;
    font-size: $font-size-sm-rpx;
    line-height: 96rpx;
  }

  &__right-icon {
    position: absolute;
    right: $spacing-28;
    top: 50%;
    width: 40rpx;
    height: 40rpx;
    transform: translateY(-50%);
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
