<template>
  <view class="page-container import-page">
    <view class="page-header">
      <AppHeader title="导出课表" show-back>
        <template #right>
          <image class="import-page__share" src="/static/icons/three_bot.png" mode="aspectFit" />
        </template>
      </AppHeader>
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

        <view class="import-page__field">
          <text class="import-page__label">任课老师</text>
          <input v-model="form.teacher" placeholder="输入老师姓名" placeholder-class="import-page__placeholder" />
        </view>
      </view>

      <view class="import-page__card">
        <view class="import-page__section-title import-page__section-title--green">
          <view></view>
          <text>时间与地点</text>
        </view>

        <view class="import-page__select-grid">
          <view class="import-page__field">
            <text class="import-page__label">星期</text>
            <view class="import-page__select" @tap="nextWeekday">
              <text>{{ activeWeekday.label }}</text>
              <image src="/static/icons/arrow_bottom.png" mode="aspectFit" />
            </view>
          </view>

          <view class="import-page__field">
            <text class="import-page__label">节次</text>
            <view class="import-page__select" @tap="nextSection">
              <text>{{ activeSection }}</text>
              <image src="/static/icons/arrow_bottom.png" mode="aspectFit" />
            </view>
          </view>
        </view>

        <view class="import-page__field">
          <text class="import-page__label">教室地点</text>
          <view class="import-page__input-with-icon">
            <image src="/static/icons/address.png" mode="aspectFit" />
            <input v-model="form.location" placeholder="如: 理工楼 A302" placeholder-class="import-page__placeholder" />
          </view>
        </view>

        <view class="import-page__field import-page__field--last">
          <text class="import-page__label">选择学期</text>
          <view class="import-page__input-with-icon import-page__input-with-icon--right">
            <input v-model="form.semester" placeholder="2023-2024 秋季学期" placeholder-class="import-page__placeholder" />
            <image src="/static/icons/semester_icon.png" mode="aspectFit" />
          </view>
        </view>
      </view>

      <view class="import-page__card">
        <view class="import-page__week-head">
          <view class="import-page__section-title import-page__section-title--light">
            <view></view>
            <text>上课周次</text>
          </view>
          <button class="import-page__select-all" @tap="toggleAllWeeks">全选</button>
        </view>

        <view class="import-page__weeks">
          <button
            v-for="week in weeks"
            :key="week"
            class="import-page__week"
            :class="{ 'import-page__week--active': selectedWeeks.includes(week) }"
            @tap="toggleWeek(week)"
          >
            {{ week }}
          </button>
        </view>
      </view>

      <button class="import-page__submit" :disabled="timetableStore.isLoading" @tap="submit">
        <text>保存并提交</text>
        <image src="/static/icons/export_timetable_right.png" mode="aspectFit" />
      </button>
    </view>
  </view>
</template>

<script setup>
import { computed, reactive, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import { useTimetableStore } from "@/store/timetable";

const timetableStore = useTimetableStore();
const weekdays = [
  { value: 1, label: "周一" },
  { value: 2, label: "周二" },
  { value: 3, label: "周三" },
  { value: 4, label: "周四" },
  { value: 5, label: "周五" },
  { value: 6, label: "周六" },
  { value: 7, label: "周日" },
];
const sections = ["第1-2节", "第3-4节", "第5-6节", "第7-8节", "第9-10节"];
const weeks = Array.from({ length: 18 }, (_, index) => index + 1);
const weekdayIndex = ref(0);
const sectionIndex = ref(0);
const selectedWeeks = ref([...weeks]);
const form = reactive({
  name: "",
  teacher: "",
  location: "",
  semester: "2023-2024 秋季学期",
});

const activeWeekday = computed(() => weekdays[weekdayIndex.value]);
const activeSection = computed(() => sections[sectionIndex.value]);

function nextWeekday() {
  weekdayIndex.value = (weekdayIndex.value + 1) % weekdays.length;
}

function nextSection() {
  sectionIndex.value = (sectionIndex.value + 1) % sections.length;
}

function toggleWeek(week) {
  selectedWeeks.value = selectedWeeks.value.includes(week)
    ? selectedWeeks.value.filter((item) => item !== week)
    : selectedWeeks.value.concat(week).sort((a, b) => a - b);
}

function toggleAllWeeks() {
  selectedWeeks.value = selectedWeeks.value.length === weeks.length ? [] : [...weeks];
}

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
        teacher: form.teacher.trim(),
        weekday: activeWeekday.value.value,
        section: activeSection.value,
        location: form.location.trim(),
        semester: form.semester.trim(),
        weeks: selectedWeeks.value,
      },
    ]);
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
    box-shadow: 0 12rpx 36rpx rgba(42, 78, 148, 0.08);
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
