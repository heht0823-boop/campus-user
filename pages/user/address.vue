<template>
  <view class="page-container address-page">
    <view class="page-header">
      <AppHeader title="地址管理" show-back>
        <template #right>
          <text class="address-page__bell">♧</text>
        </template>
      </AppHeader>
    </view>
    <view class="page-body address-page__body">
      <view class="address-page__summary flex-between">
        <view>
          <text>常用地址</text>
          <text>{{ defaultAddress?.district || "-" }}</text>
        </view>
        <view>
          <text>地址总数</text>
          <text>{{ addressCount }}</text>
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

      <view v-else>
        <view v-for="item in userStore.addresses" :key="item.id" class="address-page__card">
          <view class="address-page__tags flex-start">
            <text v-if="item.isDefault === 1">默认</text>
            <text>{{ item.tag }}</text>
          </view>
          <text class="address-page__name">{{ item.contactName }} {{ maskPhone(item.contactPhone) }}</text>
          <text class="address-page__addr">{{ item.province }}{{ item.city }}{{ item.district }} · {{ item.detailAddress }}</text>
          <view class="address-page__actions flex-between">
            <view class="flex-start" @tap="setDefault(item)">
              <text class="address-page__radio" :class="{ 'address-page__radio--active': item.isDefault === 1 }"></text>
              <text>设为默认地址</text>
            </view>
            <text class="address-page__delete" @tap="remove(item)">删除</text>
          </view>
        </view>
      </view>
    </view>
    <TabShell active="/pages/mine/index" />
  </view>
</template>

<script setup>
import { computed, onMounted } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useUserStore } from "@/store/user";

const userStore = useUserStore();
const defaultAddress = computed(() => userStore.addresses.find((item) => item.isDefault === 1));
const addressCount = computed(() => String(userStore.addresses.length).padStart(2, "0"));

async function loadAddresses() {
  try {
    await userStore.fetchAddresses(true);
  } catch (error) {}
}

async function setDefault(item) {
  try {
    await userStore.setDefaultAddress(item.id);
    uni.showToast({ title: "已设为默认", icon: "none" });
  } catch (error) {}
}

async function remove(item) {
  try {
    await userStore.deleteAddress(item.id);
    uni.showToast({ title: "已删除", icon: "none" });
  } catch (error) {}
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
    padding: $spacing-16 $spacing-32 $spacing-48;
  }

  &__bell {
    color: $primary;
    font-size: $font-size-xl-rpx;
  }

  &__summary {
    margin-bottom: $spacing-56;
  }

  &__summary view {
    width: 47%;
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_low;
    box-shadow: inset 0 0 0 $border-width $border-light;
  }

  &__summary text:first-child {
    display: block;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__summary text:last-child {
    display: block;
    margin-top: $spacing-16;
    color: $primary;
    font-size: $font-size-xl-rpx;
    font-weight: $font-weight-bold;
  }

  &__card {
    margin-bottom: $spacing-32;
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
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

  &__radio {
    width: 28rpx;
    height: 28rpx;
    margin-right: $spacing-12;
    border-radius: $radius-full;
    box-shadow: inset 0 0 0 4rpx $primary_container;
  }

  &__radio--active {
    background: $primary;
  }

  &__delete {
    color: $error-color;
  }
}
</style>
