<template>
  <view class="page-container publish-errand">
    <view class="page-header">
      <AppHeader title="发布跑腿" show-back />
    </view>
    <view class="page-body publish-errand__body">
      <text class="publish-errand__label">选择服务类型</text>
      <view class="publish-errand__types flex-wrap">
        <view v-for="item in types" :key="item" class="publish-errand__type" :class="{ 'publish-errand__type--active': form.runType === item }" @tap="form.runType = item">
          <IconBox class="publish-errand__type-icon" glyph="□" />
          <text>{{ item }}</text>
        </view>
      </view>
      <view class="publish-errand__card">
        <view class="publish-errand__field">
          <text>任务详情描述*</text>
          <textarea v-model="form.description" placeholder="请输入具体的要求，例如：帮我在南区食堂买一份黄焖鸡..." />
        </view>
        <view class="publish-errand__field">
          <text>备注</text>
          <input v-model="form.remark" placeholder="有什么需要注意的" />
        </view>
        <PhotoSlots />
      </view>
      <view class="publish-errand__card">
        <view class="publish-errand__field">
          <text>截止时间*</text>
          <input v-model="form.deadline" placeholder="请输入具体的截止日期" />
        </view>
        <view class="publish-errand__row flex-between">
          <view class="publish-errand__field publish-errand__half">
            <text>从*</text>
            <input v-model="form.fromLocation" placeholder="哪里" />
          </view>
          <view class="publish-errand__field publish-errand__half">
            <text>到*</text>
            <input v-model="form.toLocation" placeholder="哪里" />
          </view>
        </view>
        <view class="publish-errand__field">
          <text>任务酬金 (元)*</text>
          <input v-model="form.reward" type="digit" placeholder="¥ 0.00" />
        </view>
      </view>
      <button class="publish-errand__button" @tap="submit">立即发布</button>
    </view>
  </view>
</template>

<script setup>
import { reactive } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import IconBox from "@/components/IconBox.vue";
import PhotoSlots from "@/components/PhotoSlots.vue";
import { useBusinessStore } from "@/store/business";

const businessStore = useBusinessStore();
const types = ["代买物品", "取送快递", "代办事务", "其他服务"];
const form = reactive({
  runType: "代买物品",
  description: "",
  fromLocation: "",
  toLocation: "",
  reward: "",
  deadline: "",
  remark: "",
});

async function submit() {
  if (!form.runType || !form.description || !form.fromLocation || !form.toLocation || !form.reward || !form.deadline) {
    uni.showToast({ title: "请完整填写跑腿信息", icon: "none" });
    return;
  }
  try {
    await businessStore.createErrand({ ...form, reward: Number(form.reward), imageList: [] });
    uni.showToast({ title: "发布成功", icon: "none" });
    uni.navigateBack({ delta: 1 });
  } catch (error) {}
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.publish-errand {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-56;
  }

  &__label {
    display: block;
    margin-bottom: $spacing-24;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__type {
    width: 48%;
    min-height: 152rpx;
    margin-right: 4%;
    margin-bottom: $spacing-24;
    padding: $spacing-32;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
  }

  &__type:nth-child(2n) {
    margin-right: 0;
  }

  &__type--active {
    box-shadow: inset 0 0 0 4rpx $primary;
  }

  &__type-icon {
    width: 56rpx;
    height: 56rpx;
    margin-bottom: $spacing-16;
  }

  &__type text {
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__card {
    margin-top: $spacing-24;
    padding: $spacing-32;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
  }

  &__field {
    margin-bottom: $spacing-28;
  }

  &__field text {
    display: block;
    margin-bottom: $spacing-12;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__field input,
  &__field textarea {
    width: 100%;
    padding: 0 $spacing-28;
    border-radius: $radius-lg;
    background: $surface_container_high;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__field input {
    height: 88rpx;
  }

  &__field textarea {
    height: 220rpx;
    padding-top: $spacing-24;
  }

  &__half {
    width: 48%;
  }

  &__button {
    height: 104rpx;
    margin-top: $spacing-40;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-base-rpx;
  }
}
</style>
