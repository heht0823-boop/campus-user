<template>
  <view class="page-container import-page">
    <view class="page-header">
      <AppHeader title="导入课表" show-back />
    </view>

    <view class="page-body import-page__body">
      <view class="import-page__card">
        <view class="import-page__section-title import-page__section-title--blue">
          <view></view>
          <text>基础信息</text>
        </view>

        <view class="import-page__field">
          <text class="import-page__label">课程名称</text>
          <input v-model="form.name" placeholder="输入课程名 (如: 宏观经济学)" placeholder-class="import-page__placeholder" />
        </view>

        <view class="import-page__field import-page__field--last">
          <text class="import-page__label">选择学期</text>
          <view class="import-page__input-with-icon import-page__input-with-icon--right">
            <input v-model="form.semester" placeholder="如 2026-2027-1" placeholder-class="import-page__placeholder" />
            <image src="/static/icons/semester_icon.png" mode="aspectFit" />
          </view>
        </view>
      </view>

      <view class="import-page__card">
        <text class="import-page__label">导入说明</text>
        <text>此处用于把教务系统中已存在的课程加入个人课表。上课时间、教师和地点以系统课程安排为准；冲突或满员时不会导入。</text>
      </view>

      <button class="import-page__submit" :disabled="timetableStore.isLoading" @tap="submit">
        <text>保存并提交</text>
        <image src="/static/icons/export_timetable_right.png" mode="aspectFit" />
      </button>
    </view>
  </view>
</template>

<script setup>
import { reactive } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import { useTimetableStore } from "@/store/timetable";

const timetableStore = useTimetableStore();
const now = new Date();
const academicStartYear = now.getMonth() >= 7 ? now.getFullYear() : now.getFullYear() - 1;
const defaultSemester = `${academicStartYear}-${academicStartYear + 1}-${now.getMonth() >= 7 ? 1 : 2}`;
const form = reactive({
  name: "",
  semester: defaultSemester,
});

async function submit() {
  const name = form.name.trim();
  if (!name) {
    uni.showToast({ title: "请输入课程名称", icon: "none" });
    return;
  }
  try {
    const res = await timetableStore.importList([
      {
        name,
        semester: form.semester.trim(),
      },
    ]);
    uni.showToast({ title: `成功${res.success || 0}门，失败${res.failed || 0}门`, icon: "none" });
    if (Number(res.failed || 0) === 0) uni.navigateBack({ delta: 1 });
  } catch (error) {}
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.import-page {
  min-height: 100vh;
  background: $surface;

  &__share {
    width: 42rpx;
    height: 42rpx;
  }

  &__body {
    padding: $spacing-32 $spacing-32 $spacing-64;
  }

  &__card {
    margin-bottom: $spacing-40;
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 12rpx 36rpx rgba(16, 42, 86, 0.08);
  }

  &__section-title {
    display: flex;
    align-items: center;
    margin-bottom: $spacing-40;
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    font-weight: $font-weight-medium;
  }

  &__section-title > view {
    width: 10rpx;
    height: 48rpx;
    margin-right: $spacing-16;
    border-radius: $radius-sm;
  }

  &__section-title--blue > view {
    background: $primary;
  }

  &__section-title--green > view {
    background: $tertiary;
  }

  &__section-title--light > view {
    background: $primary_container;
  }

  &__field {
    margin-bottom: $spacing-40;
  }

  &__field--last {
    margin-bottom: 0;
  }

  &__label {
    display: block;
    margin-bottom: $spacing-24;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__field input {
    height: 56rpx;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__field > input,
  &__input-with-icon {
    height: 96rpx;
    padding: 0 $spacing-28;
    box-sizing: border-box;
    border-radius: $radius-lg;
    background: $surface_container_low;
  }

  &__placeholder {
    color: $text-placeholder;
    font-size: $font-size-base-rpx;
  }

  &__select-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: $spacing-40;
  }

  &__select,
  &__input-with-icon {
    display: flex;
    align-items: center;
  }

  &__select {
    justify-content: space-between;
  }

  &__select text {
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__select image {
    width: 28rpx;
    height: 28rpx;
  }

  &__input-with-icon image {
    flex-shrink: 0;
    width: 40rpx;
    height: 40rpx;
    margin-right: $spacing-20;
  }

  &__input-with-icon input {
    flex: 1;
    min-width: 0;
  }

  &__input-with-icon--right image {
    margin-right: 0;
    margin-left: $spacing-20;
  }

  &__week-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: $spacing-24;
  }

  &__week-head &__section-title {
    margin-bottom: 0;
  }

  &__select-all {
    width: 72rpx;
    height: 44rpx;
    padding: 0;
    border-radius: 22rpx;
    background: $surface_container_low;
    color: $primary;
    font-size: $font-size-xs-rpx;
    line-height: 44rpx;
  }

  &__weeks {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: $spacing-28 $spacing-32;
    padding: 0 $spacing-28;
  }

  &__week {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 72rpx;
    height: 72rpx;
    padding: 0;
    border-radius: $radius-md;
    background: $surface_container_low;
    color: $primary;
    font-size: $font-size-xs-rpx;
    line-height: 72rpx;
  }

  &__week--active {
    background: $primary;
    color: $on_primary;
    box-shadow: $shadow-sm;
  }

  &__submit {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 104rpx;
    margin-top: $spacing-72;
    padding: 0;
    border-radius: 52rpx;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-base-rpx;
    line-height: 104rpx;
    box-shadow: $shadow-md;
  }

  &__submit image {
    width: 30rpx;
    height: 30rpx;
    margin-left: $spacing-12;
  }
}
</style>
