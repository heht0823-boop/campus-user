<template>
  <view class="page-container address-page">
    <view class="page-header">
      <AppHeader title="地址管理" show-back>
      </AppHeader>
    </view>
    <view class="page-body address-page__body">
      <view class="address-page__summary flex-between">
        <view class="address-page__summary-card address-page__summary-card--common">
          <text>常用地址</text>
          <text>{{ defaultAddressText }}</text>
          <image src="/static/icons/address_deraction.png" mode="aspectFit" />
        </view>
        <view class="address-page__summary-card">
          <text>地址总数</text>
          <text>{{ addressCount }}</text>
          <text class="address-page__count-unit">条地址</text>
        </view>
      </view>

      <StateBlock
        v-if="userStore.isLoading || userStore.error || !userStore.addresses.length"
        :loading="userStore.isLoading"
        :error="userStore.error"
        :empty="!userStore.isLoading && !userStore.addresses.length"
        empty-text="暂无地址"
        @retry="loadAddresses"
      />

      <view v-else class="address-page__list">
        <view
          v-for="item in userStore.addresses"
          :key="item.id"
          class="address-page__card"
          :class="{ 'address-page__card--default': item.isDefault === 1 }"
        >
          <image class="address-page__edit" src="/static/icons/edit.png" mode="aspectFit" @tap="editAddress(item)" />
          <view class="address-page__tags flex-start">
            <text v-if="item.isDefault === 1">默认</text>
            <text v-if="item.tag">{{ item.tag }}</text>
          </view>
          <text class="address-page__name">{{ item.contactName }} {{ maskPhone(item.contactPhone) }}</text>
          <text class="address-page__addr">{{ item.province }}{{ item.city }}{{ item.district }} · {{ item.detailAddress }}</text>
          <view class="address-page__actions flex-between">
            <view class="flex-start" @tap="setDefault(item)">
              <image
                class="address-page__choice"
                :src="item.isDefault === 1 ? '/static/icons/address_choice.png' : '/static/icons/address_no_choice.png'"
                mode="aspectFit"
              />
              <text>设为默认地址</text>
            </view>
            <view class="address-page__delete flex-start" :class="{ 'address-page__delete--active': item.isDefault === 1 }" @tap="remove(item)">
              <image src="/static/icons/delete_red.png" mode="aspectFit" />
              <text>删除</text>
            </view>
          </view>
        </view>
      </view>
    </view>
    <button class="address-page__add" @tap="addAddress">+ 新增地址</button>
    <AppDialog
      v-model="deleteVisible"
      title="删除地址"
      content="删除后该地址将无法继续用于下单收货，确认删除吗？"
      confirm-text="删除"
      cancel-text="取消"
      danger
      @confirm="confirmDelete"
    />
    <TabShell active="/pages/mine/index" />
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import AppDialog from "@/components/AppDialog.vue";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useUserStore } from "@/store/user";

const userStore = useUserStore();
const deleteVisible = ref(false);
const pendingDelete = ref(null);
const defaultAddress = computed(() => userStore.addresses.find((item) => item.isDefault === 1));
const defaultAddressText = computed(() => defaultAddress.value?.city || defaultAddress.value?.district || "-");
const addressCount = computed(() => String(userStore.addresses.length));

async function loadAddresses() {
  try {
    await userStore.fetchAddresses(true);
  } catch (error) {}
}

async function setDefault(item) {
  if (item.isDefault === 1) return;
  try {
    await userStore.setDefaultAddress(item.id);
    uni.showToast({ title: "已设为默认", icon: "none" });
  } catch (error) {}
}

function remove(item) {
  pendingDelete.value = item;
  deleteVisible.value = true;
}

async function confirmDelete() {
  if (!pendingDelete.value) return;
  try {
    await userStore.deleteAddress(pendingDelete.value.id);
    uni.showToast({ title: "已删除", icon: "none" });
  } catch (error) {
  } finally {
    pendingDelete.value = null;
  }
}

function addAddress() {
  uni.navigateTo({ url: "/pages/user/address-edit" });
}

function editAddress(item) {
  uni.navigateTo({ url: `/pages/user/address-edit?id=${item.id}` });
}

function maskPhone(phone = "") {
  return phone.replace(/^(\d{3})\d+(\d{4})$/, "$1 **** $2");
}

onMounted(loadAddresses);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.address-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 220rpx;
  }

  &__notify {
    width: 40rpx;
    height: 40rpx;
  }

  &__summary {
    margin-bottom: $spacing-64;
  }

  &__summary-card {
    position: relative;
    min-height: 232rpx;
    width: 47%;
    padding: $spacing-40;
    border: $border-width solid $border-light;
    border-radius: $radius-md;
    background: $surface_container_lowest;
    box-shadow: $shadow-sm;
    overflow: hidden;
  }

  &__summary-card--common {
    background: $surface_container_lowest;
  }

  &__summary-card > image {
    position: absolute;
    right: $spacing-24;
    bottom: $spacing-20;
    width: 88rpx;
    height: 88rpx;
    opacity: 0.18;
  }

  &__summary-card > text:first-child {
    display: block;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__summary-card > text:nth-child(2) {
    display: block;
    margin-top: $spacing-16;
    color: $primary;
    font-size: $font-size-xl-rpx;
    font-weight: $font-weight-bold;
  }

  &__count-unit {
    display: block;
    margin-top: $spacing-16;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: $spacing-36;
  }

  &__card {
    position: relative;
    min-height: 260rpx;
    padding: $spacing-40;
    padding-top: $spacing-48;
    border: $border-width solid $border-light;
    border-radius: $radius-md;
    background: $surface_container_lowest;
    box-shadow: $shadow-sm;
  }

  &__card--default {
    background: $surface_container_lowest;
    box-shadow: 0 20rpx 56rpx rgba(27, 72, 131, 0.08);
  }

  &__edit {
    position: absolute;
    top: $spacing-40;
    right: $spacing-40;
    width: 34rpx;
    height: 34rpx;
  }

  &__tags text {
    margin-right: $spacing-12;
    padding: $spacing-4 $spacing-16;
    border-radius: $radius-xl;
    background: $bg-info;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__tags text:first-child {
    background: $bg-success;
    color: $tertiary;
  }

  &__name {
    display: block;
    margin-top: $spacing-28;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__addr {
    display: block;
    margin-top: $spacing-16;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.6;
  }

  &__actions {
    margin-top: $spacing-32;
    padding-top: $spacing-28;
    box-shadow: inset 0 1rpx 0 $border-light;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__choice {
    width: 30rpx;
    height: 30rpx;
    margin-right: $spacing-12;
  }

  &__delete {
    color: #8995af;
    font-size: $font-size-xs-rpx;
  }

  &__delete image {
    width: 26rpx;
    height: 26rpx;
    margin-right: $spacing-8;
    filter: grayscale(1);
    opacity: 0.55;
  }

  &__delete--active,
  &__delete--active image {
    color: $error-color;
    filter: none;
    opacity: 1;
  }

  &__add {
    position: fixed;
    left: 60rpx;
    right: 60rpx;
    bottom: 150rpx;
    height: 96rpx;
    border-radius: 48rpx;
    background: $gradient-primary;
    color: $on_primary;
    font-size: $font-size-lg-rpx;
    box-shadow: 0 18rpx 40rpx rgba(47, 107, 255, 0.24);
  }
}
</style>
