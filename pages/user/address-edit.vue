<template>
  <view class="page-container address-edit">
    <view class="page-header">
      <AppHeader :title="isEdit ? '编辑地址' : '新增地址'" show-back>
      </AppHeader>
    </view>

    <view class="page-body address-edit__body">
      <view class="address-edit__hero">
        <text>{{ isEdit ? "UPDATE ADDRESS" : "NEW ADDRESS" }}</text>
        <text>{{ isEdit ? "完善校园收货信息" : "添加一个常用校园地址" }}</text>
      </view>

      <view class="address-edit__card">
        <view class="address-edit__field">
          <text>联系人*</text>
          <input v-model="form.contactName" placeholder="请输入联系人姓名" />
        </view>
        <view class="address-edit__field">
          <text>联系电话*</text>
          <input v-model="form.contactPhone" type="number" maxlength="11" placeholder="请输入联系电话" />
        </view>
        <view class="address-edit__field">
          <text>地址标签</text>
          <input v-model="form.tag" placeholder="例如：宿舍、校外、实验室" />
        </view>
      </view>

      <view class="address-edit__card">
        <view class="address-edit__row flex-between">
          <view class="address-edit__field address-edit__third">
            <text>省*</text>
            <input v-model="form.province" placeholder="省份" />
          </view>
          <view class="address-edit__field address-edit__third">
            <text>市*</text>
            <input v-model="form.city" placeholder="城市" />
          </view>
          <view class="address-edit__field address-edit__third">
            <text>区*</text>
            <input v-model="form.district" placeholder="区县" />
          </view>
        </view>
        <view class="address-edit__field address-edit__field--last">
          <text>详细地址*</text>
          <textarea v-model="form.detailAddress" placeholder="请输入校区、楼栋、宿舍号或约定地点" />
        </view>
      </view>

      <view class="address-edit__map-card">
        <view class="address-edit__map-head">
          <text>地图选择地址</text>
          <text>点击地图后自动填入省、市、区和详细地址</text>
        </view>
        <LocationMapPicker :location="selectedMapLocation" @select="applyMapLocation" />
      </view>

      <view class="address-edit__default flex-between" @tap="form.isDefault = form.isDefault === 1 ? 0 : 1">
        <view class="flex-start">
          <image
            :src="form.isDefault === 1 ? '/static/icons/address_choice.png' : '/static/icons/address_no_choice.png'"
            mode="aspectFit"
          />
          <text>设为默认地址</text>
        </view>
        <image class="address-edit__online" src="/static/icons/online.png" mode="aspectFit" />
      </view>

      <button class="address-edit__submit" :class="{ 'address-edit__submit--disabled': userStore.isLoading }" :disabled="userStore.isLoading" @tap="submit">
        {{ userStore.isLoading ? "保存中..." : "保存地址" }}
      </button>
    </view>
  </view>
</template>

<script setup>
import { computed, reactive, ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import LocationMapPicker from "@/components/LocationMapPicker.vue";
import { useUserStore } from "@/store/user";

const userStore = useUserStore();
const addressId = computed(() => String(form.id || ""));
const isEdit = computed(() => Boolean(addressId.value));
const selectedMapLocation = ref({});
const form = reactive({
  id: "",
  contactName: "",
  contactPhone: "",
  province: "",
  city: "",
  district: "",
  detailAddress: "",
  tag: "",
  isDefault: 0,
});

function fillForm(item = {}) {
  form.id = item.id || "";
  form.contactName = item.contactName || "";
  form.contactPhone = item.contactPhone || "";
  form.province = item.province || "";
  form.city = item.city || "";
  form.district = item.district || "";
  form.detailAddress = item.detailAddress || "";
  form.tag = item.tag || "";
  form.isDefault = Number(item.isDefault || 0);
}

function applyMapLocation(location = {}) {
  selectedMapLocation.value = location;
  form.province = location.province || form.province;
  form.city = location.city || form.city;
  form.district = location.district || form.district;
  form.detailAddress = location.detailAddress || location.address || location.name || form.detailAddress;
}

function validate() {
  if (!form.contactName.trim() || !form.contactPhone.trim()) {
    uni.showToast({ title: "请填写联系人和联系电话", icon: "none" });
    return false;
  }
  if (!form.province.trim() || !form.city.trim() || !form.district.trim() || !form.detailAddress.trim()) {
    uni.showToast({ title: "请完整填写地址信息", icon: "none" });
    return false;
  }
  return true;
}

function payload() {
  return {
    contactName: form.contactName.trim(),
    contactPhone: form.contactPhone.trim(),
    province: form.province.trim(),
    city: form.city.trim(),
    district: form.district.trim(),
    detailAddress: form.detailAddress.trim(),
    tag: form.tag.trim() || "其他",
    isDefault: form.isDefault,
  };
}

async function submit() {
  if (!validate()) return;
  try {
    if (isEdit.value) {
      const data = payload();
      const { isDefault, ...updateData } = data;
      await userStore.updateAddress(addressId.value, updateData);
      if (isDefault === 1) {
        await userStore.setDefaultAddress(addressId.value);
      }
    } else {
      await userStore.createAddress(payload());
    }
    uni.showToast({ title: "已保存", icon: "none" });
    uni.navigateBack({ delta: 1 });
  } catch (error) {}
}

onLoad(async (options) => {
  const id = options?.id;
  if (!id) return;
  let item = userStore.addresses.find((address) => String(address.id) === String(id));
  if (!item) {
    await userStore.fetchAddresses(true).catch(() => {});
    item = userStore.addresses.find((address) => String(address.id) === String(id));
  }
  if (item) fillForm(item);
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.address-edit {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-64;
  }

  &__icon {
    width: 38rpx;
    height: 38rpx;
  }

  &__hero {
    margin-bottom: $spacing-40;
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: linear-gradient(135deg, #e8efff, #f8fbff);
  }

  &__hero text {
    display: block;
  }

  &__hero text:first-child {
    color: $primary;
    font-size: $font-size-xs-rpx;
    letter-spacing: 4rpx;
  }

  &__hero text:last-child {
    margin-top: $spacing-16;
    color: $text-primary;
    font-size: $font-size-2xl-rpx;
  }

  &__card,
  &__map-card,
  &__default {
    margin-bottom: $spacing-32;
    padding: $spacing-36;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 16rpx 40rpx rgba(56, 80, 130, 0.06);
  }

  &__map-head {
    margin-bottom: $spacing-24;
  }

  &__map-head text {
    display: block;
  }

  &__map-head text:first-child {
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    font-weight: $font-weight-medium;
  }

  &__map-head text:last-child {
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__field {
    margin-bottom: $spacing-28;
  }

  &__field--last {
    margin-bottom: 0;
  }

  &__field text {
    display: block;
    margin-bottom: $spacing-12;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__field input,
  &__field textarea {
    width: 100%;
    border-radius: $radius-lg;
    background: $surface_container_low;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
    box-sizing: border-box;
  }

  &__field input {
    height: 88rpx;
    padding: 0 $spacing-24;
  }

  &__field textarea {
    height: 176rpx;
    padding: $spacing-24;
    line-height: 1.5;
  }

  &__third {
    width: 31%;
  }

  &__default {
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__default image {
    width: 30rpx;
    height: 30rpx;
    margin-right: $spacing-12;
  }

  &__online {
    width: 14rpx !important;
    height: 14rpx !important;
    margin-right: 0 !important;
  }

  &__submit {
    height: 104rpx;
    margin-top: $spacing-48;
    border-radius: 52rpx;
    background: linear-gradient(135deg, #0870b7, #63aefe);
    color: $on_primary;
    font-size: $font-size-lg-rpx;
    box-shadow: 0 18rpx 40rpx rgba(0, 103, 182, 0.24);
  }

  &__submit--disabled {
    opacity: 0.72;
  }
}
</style>
