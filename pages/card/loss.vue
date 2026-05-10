<template>
  <view class="page-container loss-page">
    <view class="page-header">
      <AppHeader title="挂失服务" show-back />
    </view>

    <view class="page-body loss-page__body">
      <text class="loss-page__kicker">SECURITY SERVICE</text>
      <text class="loss-page__title">校园卡挂失</text>

      <StateBlock
        v-if="cardStore.isLoading || cardStore.error || !cardStore.card"
        :loading="cardStore.isLoading"
        :error="cardStore.error"
        :empty="!cardStore.isLoading && !cardStore.card"
        empty-text="暂无校园卡信息"
        @retry="loadInfo"
      />

      <template v-else>
        <view class="loss-page__card">
          <image class="loss-page__decoration" src="/static/icons/card_deraction.png" mode="aspectFit" />
          <text class="loss-page__card-kicker">CAMPUS CARD ID</text>
          <text class="loss-page__card-no ellipsis">{{ cardStore.card.cardNo }}</text>
          <text class="loss-page__card-kicker">CURRENT STATUS</text>
          <view class="loss-page__status flex-start">
            <image :src="cardStore.card.status === 1 ? '/static/icons/ferfeit_sure.png' : '/static/icons/ferfeit_block.png'" mode="aspectFit" />
            <text>{{ cardStore.card.status === 1 ? "正常使用" : "已挂失" }}</text>
          </view>
        </view>

        <view class="loss-page__notice">
          <image src="/static/icons/ferfeit_notice.png" mode="aspectFit" />
          <view>
            <text>挂失提醒</text>
            <text>挂失立即生效，卡内余额及消费权限将被冻结以保障资金安全。</text>
          </view>
        </view>

        <text class="loss-page__section">身份认证</text>
        <view class="loss-page__field flex-start">
          <image src="/static/icons/ferfeit_phone.png" mode="aspectFit" />
          <input v-model="phone" type="number" placeholder="请输入绑定手机号" maxlength="11" />
        </view>
        <view class="loss-page__field flex-start">
          <image src="/static/icons/ferfeit_safe.png" mode="aspectFit" />
          <input v-model="password" password placeholder="请输入登录密码" />
        </view>

        <button class="loss-page__button" :class="{ 'loss-page__button--disabled': isSubmitting }" :disabled="isSubmitting" @tap="submit">
          <image src="/static/icons/ferfeit_block.png" mode="aspectFit" />
          <text>{{ submitText }}</text>
        </button>
      </template>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useCardStore } from "@/store/card";

const cardStore = useCardStore();
const phone = ref("");
const password = ref("");
const isSubmitting = ref(false);
const isLost = computed(() => cardStore.card?.status === 2);
const submitText = computed(() => {
  if (isSubmitting.value) return "提交中...";
  return isLost.value ? "确认解除挂失" : "确认提交挂失";
});

async function loadInfo() {
  try {
    await cardStore.fetchInfo();
  } catch (error) {}
}

async function submit() {
  if (isSubmitting.value) return;
  if (!phone.value || !password.value) {
    uni.showToast({ title: "请输入手机号和密码", icon: "none" });
    return;
  }
  isSubmitting.value = true;
  try {
    if (isLost.value) {
      await cardStore.lossCancel({ phone: phone.value, password: password.value });
      uni.showToast({ title: "已解除挂失", icon: "none" });
    } else {
      await cardStore.lossReport({ phone: phone.value, password: password.value });
      uni.showToast({ title: "挂失成功", icon: "none" });
    }
  } catch (error) {
    uni.showToast({ title: "提交失败，请稍后重试", icon: "none" });
  } finally {
    isSubmitting.value = false;
  }
}

onMounted(loadInfo);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.loss-page {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-56;
  }

  &__kicker {
    display: block;
    color: $primary;
    font-size: $font-size-xs-rpx;
    letter-spacing: 4rpx;
  }

  &__title {
    display: block;
    margin: $spacing-12 0 $spacing-40;
    color: $text-primary;
    font-size: $font-size-3xl-rpx;
    line-height: 1.1;
  }

  &__card {
    position: relative;
    margin-bottom: $spacing-32;
    padding: $spacing-48 $spacing-56;
    border-radius: $radius-2xl;
    background: linear-gradient(135deg, #096db2, #67adff);
    color: $on_primary;
    box-shadow: 0 18rpx 44rpx rgba(0, 93, 167, 0.22);
    overflow: hidden;
  }

  &__decoration {
    position: absolute;
    top: $spacing-48;
    right: $spacing-48;
    width: 54rpx;
    height: 54rpx;
  }

  &__card-kicker,
  &__card-no {
    display: block;
    position: relative;
  }

  &__card-kicker {
    color: rgba(255, 255, 255, 0.72);
    font-size: $font-size-xs-rpx;
    letter-spacing: 4rpx;
  }

  &__card-no {
    max-width: 470rpx;
    margin: $spacing-10 0 $spacing-40;
    font-size: $font-size-xl-rpx;
  }

  &__status {
    position: relative;
    margin-top: $spacing-14;
    color: $on_primary;
    font-size: $font-size-sm-rpx;
  }

  &__status image {
    width: 32rpx;
    height: 32rpx;
    margin-right: $spacing-10;
  }

  &__notice {
    display: flex;
    align-items: center;
    margin-bottom: $spacing-48;
    padding: $spacing-32;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__notice > image {
    flex-shrink: 0;
    width: 42rpx;
    height: 42rpx;
    margin-right: $spacing-24;
  }

  &__notice text:first-child {
    display: block;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__notice text:last-child {
    display: block;
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.6;
  }

  &__section {
    display: block;
    margin-bottom: $spacing-20;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__field {
    height: 104rpx;
    margin-bottom: $spacing-24;
    padding: 0 $spacing-32;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
    box-shadow: 0 12rpx 36rpx rgba(42, 78, 148, 0.08);
  }

  &__field image {
    flex-shrink: 0;
    width: 36rpx;
    height: 36rpx;
    margin-right: $spacing-20;
  }

  &__field input {
    flex: 1;
    min-width: 0;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__button {
    height: 104rpx;
    margin-top: $spacing-48;
    border-radius: 52rpx;
    background: linear-gradient(135deg, #096db2, #63aefe);
    color: $on_primary;
    font-size: $font-size-base-rpx;
    box-shadow: 0 18rpx 40rpx rgba(0, 103, 182, 0.22);
  }

  &__button image {
    width: 34rpx;
    height: 34rpx;
    margin-right: $spacing-12;
    filter: brightness(0) invert(1);
  }

  &__button--disabled {
    opacity: 0.72;
  }
}
</style>
