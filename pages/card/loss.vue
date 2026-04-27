<template>
  <view class="page-container loss-page">
    <view class="page-header">
      <AppHeader title="挂失服务" show-back>
        <template #right><image class="loss-page__avatar" src="http://default.png" mode="aspectFill" /></template>
      </AppHeader>
    </view>
    <view class="page-body loss-page__body">
      <text class="loss-page__intro">请仔细核对以下卡片信息，确认无误后进行挂失操作。</text>
      <view v-if="cardStore.card" class="loss-page__card">
        <text>CAMPUS CARD ID</text>
        <text>{{ cardStore.card.cardNo }}</text>
        <text>CURRENT STATUS</text>
        <text>{{ cardStore.card.status === 1 ? "正常使用" : "已挂失" }}</text>
      </view>
      <text class="loss-page__section">身份认证</text>
      <view class="loss-page__field">
        <text>绑定的手机号</text>
        <input v-model="phone" placeholder="请输入手机号" />
      </view>
      <view class="loss-page__field">
        <text>支付密码</text>
        <input v-model="password" password placeholder="请输入6位支付密码" />
      </view>
      <view class="loss-page__notice">
        <text>注意事项</text>
        <text>挂失立即生效，卡内余额及消费权限将被冻结以保障资金安全。</text>
      </view>
      <button class="loss-page__button" @tap="submit">确认提交挂失</button>
    </view>
  </view>
</template>

<script setup>
import { onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import { useCardStore } from "@/store/card";

const cardStore = useCardStore();
const phone = ref("");
const password = ref("");

async function submit() {
  if (!phone.value || !password.value) {
    uni.showToast({ title: "请输入手机号和密码", icon: "none" });
    return;
  }
  try {
    await cardStore.lossReport({ phone: phone.value, password: password.value });
    uni.showToast({ title: "挂失成功", icon: "none" });
  } catch (error) {}
}

onMounted(() => cardStore.fetchInfo());
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.loss-page {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-40;
  }

  &__avatar {
    width: 64rpx;
    height: 64rpx;
    border-radius: $radius-full;
  }

  &__intro {
    display: block;
    color: $text-secondary;
    font-size: $font-size-base-rpx;
    line-height: 1.6;
  }

  &__card {
    margin: $spacing-40 0;
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
  }

  &__card text {
    display: block;
  }

  &__card text:nth-child(1),
  &__card text:nth-child(3) {
    opacity: 0.7;
    font-size: $font-size-xs-rpx;
    letter-spacing: 4rpx;
  }

  &__card text:nth-child(2) {
    margin: $spacing-8 0 $spacing-40;
    font-size: $font-size-xl-rpx;
  }

  &__section {
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__field {
    margin-top: $spacing-32;
  }

  &__field text {
    display: block;
    margin-bottom: $spacing-12;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__field input {
    height: 104rpx;
    padding: 0 $spacing-32;
    border-radius: $radius-lg;
    background: #d8e2ff;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__notice {
    margin-top: $spacing-48;
    padding: $spacing-32;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__notice text:first-child {
    display: block;
    margin-bottom: $spacing-20;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__notice text:last-child {
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.7;
  }

  &__button {
    height: 104rpx;
    margin-top: $spacing-56;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-base-rpx;
  }
}
</style>
