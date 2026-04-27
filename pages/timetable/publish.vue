<template>
  <view class="page-container import-page">
    <view class="page-header">
      <AppHeader title="导入课表" show-back />
    </view>

    <view class="page-body import-page__body">
      <view class="import-page__card">
        <view class="import-page__section-title flex-start">
          <view class="import-page__bar"></view>
          <text>课程名称</text>
        </view>
        <view v-for="(item, index) in courseData" :key="index" class="import-page__input-row flex-between">
          <input
            v-model="item.name"
            class="import-page__input"
            placeholder="输入课程名称"
            placeholder-class="import-page__placeholder"
          />
          <text v-if="courseData.length > 1" class="import-page__remove" @tap="removeCourse(index)">×</text>
        </view>
        <button class="import-page__add" @tap="addCourse">添加一门</button>
      </view>

      <button class="import-page__submit" :disabled="timetableStore.isLoading" @tap="submit">保存并提交</button>
    </view>
  </view>
</template>

<script setup>
import { ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import { useTimetableStore } from "@/store/timetable";

const timetableStore = useTimetableStore();
const courseData = ref([{ name: "" }]);

function addCourse() {
  courseData.value.push({ name: "" });
}

function removeCourse(index) {
  courseData.value.splice(index, 1);
}

async function submit() {
  const payload = courseData.value.map((item) => ({ name: item.name.trim() })).filter((item) => item.name);
  if (!payload.length) {
    uni.showToast({ title: "请输入课程名称", icon: "none" });
    return;
  }
  try {
    const res = await timetableStore.importList(payload);
    uni.showToast({ title: `成功${res.success || 0}门，失败${res.failed || 0}门`, icon: "none" });
    uni.navigateBack({ delta: 1 });
  } catch (error) {}
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.import-page {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-32;
  }

  &__card {
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__section-title {
    margin-bottom: $spacing-32;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    font-weight: $font-weight-medium;
  }

  &__bar {
    width: 10rpx;
    height: 48rpx;
    margin-right: $spacing-16;
    border-radius: $radius-sm;
    background: $primary;
  }

  &__input-row {
    height: 96rpx;
    margin-bottom: $spacing-24;
    padding: 0 $spacing-24;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__input {
    flex: 1;
    height: 96rpx;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__remove {
    width: 56rpx;
    color: $error-color;
    font-size: $font-size-2xl-rpx;
    text-align: right;
  }

  &__add {
    height: 80rpx;
    border-radius: $radius-xl;
    background: $surface_container;
    color: $primary;
    font-size: $font-size-sm-rpx;
  }

  &__submit {
    height: 104rpx;
    margin-top: $spacing-56;
    border-radius: 52rpx;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-base-rpx;
    box-shadow: $shadow-md;
  }
}
</style>
