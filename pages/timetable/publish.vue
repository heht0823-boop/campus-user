<template>
  <view class="timetable-publish-page">
    <!-- 基础信息 -->
    <view class="timetable-publish-page__card">
      <view class="timetable-publish-page__section-title">基础信息</view>
      <view class="timetable-publish-page__form-item">
        <view class="timetable-publish-page__label">课程名</view>
        <input
          class="timetable-publish-page__input"
          v-model="formData.courseName"
          placeholder="请输入课程名称"
        />
      </view>
      <view class="timetable-publish-page__form-item">
        <view class="timetable-publish-page__label">授课老师</view>
        <input
          class="timetable-publish-page__input"
          v-model="formData.teacherName"
          placeholder="请输入老师姓名"
        />
      </view>
    </view>

    <!-- 时间地点 -->
    <view class="timetable-publish-page__card">
      <view class="timetable-publish-page__section-title">时间地点</view>
      <view class="timetable-publish-page__row">
        <!-- 星期选择 -->
        <view
          class="timetable-publish-page__form-item timetable-publish-page__form-item--half"
        >
          <view class="timetable-publish-page__label">上课星期</view>
          <picker
            mode="selector"
            :range="weekOptions"
            :value="selectedWeekIndex"
            @change="onWeekChange"
            class="timetable-publish-page__select-box"
          >
            <view class="timetable-publish-page__select-inner">
              <text class="timetable-publish-page__select-text">{{
                selectedWeekText
              }}</text>
              <image
                class="timetable-publish-page__icon-arrow"
                src="/static/icons/arrow-down.png"
              />
            </view>
          </picker>
        </view>

        <!-- 节次选择 -->
        <view
          class="timetable-publish-page__form-item timetable-publish-page__form-item--half"
        >
          <view class="timetable-publish-page__label">上课节次</view>
          <picker
            mode="selector"
            :range="sectionOptions"
            :value="selectedSectionIndex"
            @change="onSectionChange"
            class="timetable-publish-page__select-box"
          >
            <view class="timetable-publish-page__select-inner">
              <text class="timetable-publish-page__select-text"
                >{{ selectedSectionText }}节</text
              >
              <image
                class="timetable-publish-page__icon-arrow"
                src="/static/icons/arrow-down.png"
              />
            </view>
          </picker>
        </view>
      </view>

      <view class="timetable-publish-page__row">
        <!-- 开始时间 -->
        <view
          class="timetable-publish-page__form-item timetable-publish-page__form-item--half"
        >
          <view class="timetable-publish-page__label">开始时间</view>
          <input
            class="timetable-publish-page__input"
            v-model="formData.startTime"
            placeholder="如：08:00"
          />
        </view>

        <!-- 结束时间 -->
        <view
          class="timetable-publish-page__form-item timetable-publish-page__form-item--half"
        >
          <view class="timetable-publish-page__label">结束时间</view>
          <input
            class="timetable-publish-page__input"
            v-model="formData.endTime"
            placeholder="如：09:35"
          />
        </view>
      </view>

      <view class="timetable-publish-page__form-item">
        <view class="timetable-publish-page__label">上课地点</view>
        <input
          class="timetable-publish-page__input"
          v-model="formData.classroom"
          placeholder="如：10-501"
        />
      </view>

      <view class="timetable-publish-page__form-item">
        <view class="timetable-publish-page__label">学期</view>
        <picker
          mode="selector"
          :range="semesterOptions"
          :value="semesterIndex"
          @change="onSemesterChange"
          class="timetable-publish-page__select-box"
        >
          <view class="timetable-publish-page__select-inner">
            <text class="timetable-publish-page__select-text">{{
              timetableStore.currentSemester || "选择学期"
            }}</text>
            <image
              class="timetable-publish-page__icon-arrow"
              src="/static/icons/arrow-down.png"
            />
          </view>
        </picker>
      </view>
    </view>

    <!-- 周次选择 -->
    <view class="timetable-publish-page__card">
      <view class="timetable-publish-page__section-header">
        <view class="timetable-publish-page__section-title"
          >周次选择（多选）</view
        >
        <view
          class="timetable-publish-page__quick-btn"
          @click="toggleSelectAll"
        >
          <text class="timetable-publish-page__text-tip">快速全选</text>
        </view>
      </view>
      <view class="timetable-publish-page__week-grid">
        <view
          v-for="week in weekList"
          :key="week"
          class="timetable-publish-page__week-item"
          :class="{
            'timetable-publish-page__week-item--active':
              selectedWeeks.includes(week),
          }"
          @click="toggleWeek(week)"
        >
          <text class="timetable-publish-page__week-num">{{ week }}</text>
          <text class="timetable-publish-page__week-text">周</text>
        </view>
      </view>
      <view class="timetable-publish-page__tip-box">
        <text class="timetable-publish-page__text-tip"
          >提示：选中的周次将自动生成到您的个人课表中，请核对排课安排。</text
        >
      </view>
    </view>

    <!-- 提交按钮 -->
    <view class="timetable-publish-page__submit-box">
      <view class="timetable-publish-page__btn" @click="handleSubmit"
        >立即提交并同步</view
      >
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useTimetableStore } from "@/store/timetable";

const timetableStore = useTimetableStore();

// 表单数据
const formData = ref({
  courseName: "",
  teacherName: "",
  classroom: "",
  startTime: "08:00",
  endTime: "09:35",
  semester: "",
});

// 星期选择
const weekOptions = ref(["周一", "周二", "周三", "周四", "周五"]);
const selectedWeekIndex = ref(0);
const selectedWeekText = computed(
  () => weekOptions.value[selectedWeekIndex.value],
);

// 节次选择
const sectionOptions = ref(["1-2", "3-4", "5-6", "7-8", "9-10"]);
const selectedSectionIndex = ref(0);
const selectedSectionText = computed(
  () => sectionOptions.value[selectedSectionIndex.value],
);

// 周次数据
const weekList = ref([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
]);
const selectedWeeks = ref([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
]);

// 学期相关
const semesters = computed(() => {
  return timetableStore.semesters || [];
});

const semesterOptions = computed(() => {
  return semesters.value.map((item) => item.name);
});

const semesterIndex = ref(0);

// 切换周次
const toggleWeek = (week) => {
  const idx = selectedWeeks.value.indexOf(week);
  if (idx > -1) {
    selectedWeeks.value.splice(idx, 1);
  } else {
    selectedWeeks.value.push(week);
  }
};

// 全选/取消
const toggleSelectAll = () => {
  if (selectedWeeks.value.length === weekList.value.length) {
    selectedWeeks.value = [];
  } else {
    selectedWeeks.value = [...weekList.value];
  }
};

// 选择星期
const onWeekChange = (e) => {
  selectedWeekIndex.value = e.detail.value;
};

// 选择节次
const onSectionChange = (e) => {
  selectedSectionIndex.value = e.detail.value;
  // 根据节次设置默认时间
  const section = sectionOptions.value[e.detail.value];
  switch (section) {
    case "1-2":
      formData.value.startTime = "08:00";
      formData.value.endTime = "09:35";
      break;
    case "3-4":
      formData.value.startTime = "10:00";
      formData.value.endTime = "11:35";
      break;
    case "5-6":
      formData.value.startTime = "14:00";
      formData.value.endTime = "15:35";
      break;
    case "7-8":
      formData.value.startTime = "16:00";
      formData.value.endTime = "17:35";
      break;
    case "9-10":
      formData.value.startTime = "19:00";
      formData.value.endTime = "20:35";
      break;
  }
};

// 选择学期
const onSemesterChange = (e) => {
  const index = e.detail.value;
  semesterIndex.value = index;
  if (semesters.value[index]) {
    formData.value.semester = semesters.value[index].id;
  }
};
// 获取学期列表
const fetchSemesterList = async () => {
  try {
    await timetableStore.fetchSemesterList();
    // 设置默认学期
    if (semesters.value.length > 0 && !formData.value.semester) {
      formData.value.semester = semesters.value[0].id;
    }
  } catch (error) {
    console.error("获取学期列表失败:", error);
  }
};

// 提交
const handleSubmit = async () => {
  // 验证表单
  if (!formData.value.courseName) {
    uni.showToast({ title: "请输入课程名称", icon: "none" });
    return;
  }
  if (!formData.value.teacherName) {
    uni.showToast({ title: "请输入老师姓名", icon: "none" });
    return;
  }
  if (!formData.value.classroom) {
    uni.showToast({ title: "请输入上课地点", icon: "none" });
    return;
  }
  if (!formData.value.semester) {
    uni.showToast({ title: "请选择学期", icon: "none" });
    return;
  }
  if (selectedWeeks.value.length === 0) {
    uni.showToast({ title: "请选择周次", icon: "none" });
    return;
  }

  // 准备提交数据
  const data = {
    courses: [
      {
        courseName: formData.value.courseName,
        teacherName: formData.value.teacherName,
        classroom: formData.value.classroom,
        dayOfWeek: selectedWeekIndex.value + 1, // 转换为1-7的数字
        section: selectedSectionText.value,
        startTime: formData.value.startTime,
        endTime: formData.value.endTime,
        weeks: selectedWeeks.value,
        color: "#4CAF50", // 默认颜色
        semester: formData.value.semester,
      },
    ],
  };

  try {
    await timetableStore.importCourses(data);
    uni.showToast({ title: "提交成功", icon: "success" });
    // 提交成功后返回上一页
    setTimeout(() => {
      uni.navigateBack();
    }, 1500);
  } catch (error) {
    console.error("提交失败:", error);
    uni.showToast({ title: "提交失败", icon: "none" });
  }
};

onMounted(async () => {
  await fetchSemesterList();
});
</script>

<style scoped lang="scss">
@import "@/styles/variables.scss";

.timetable-publish-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding: $spacing-20;

  &__card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    padding: $spacing-24;
    margin-bottom: $spacing-20;
  }

  &__section-title {
    font-size: $font-size-base;
    font-weight: $font-weight-bold;
    color: $text-primary;
    position: relative;
    padding-left: $spacing-20;
    margin-bottom: $spacing-32;

    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
      width: 6rpx;
      height: 32rpx;
      background: $primary;
      border-radius: 3rpx;
    }
  }

  &__section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__quick-btn {
    background: rgba($primary, 0.1);
    padding: $spacing-12 $spacing-20;
    border-radius: 30rpx;
  }

  &__row {
    display: flex;
    gap: $spacing-20;
  }

  &__form-item {
    flex: 1;
    margin-bottom: $spacing-32;

    &:last-child {
      margin-bottom: 0;
    }

    &--half {
      flex: 1;
    }
  }

  &__label {
    font-size: $font-size-base;
    color: $text-primary;
    margin-bottom: $spacing-20;
    display: block;
  }

  &__input {
    width: 100%;
    height: 92rpx;
    background-color: $bg-light;
    border-radius: $border-radius-md;
    padding: 0 $spacing-20;
    font-size: $font-size-base;
    color: $text-primary;
    border: $border-width solid $border-light;
    box-sizing: border-box;
  }

  &__select-box {
    width: 100%;
    height: 92rpx;
    background-color: $bg-light;
    border-radius: $border-radius-md;
    padding: 0 $spacing-20;
    border: $border-width solid $border-light;
    box-sizing: border-box;
    display: block;
  }

  &__select-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    height: 100%;
  }

  &__select-text {
    color: $text-primary;
    font-size: $font-size-base;
  }

  &__icon-arrow {
    width: 8rpx;
    height: 8rpx;
  }

  &__week-grid {
    display: flex;
    flex-wrap: wrap;
    margin: 0 -$spacing-12;
  }

  &__week-item {
    width: calc(20% - #{$spacing-20});
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: $bg-light;
    border-radius: $border-radius-lg;
    height: 120rpx;
    color: $text-primary;
    margin: $spacing-12;

    &--active {
      background: $primary;
      color: $text-white;
    }
  }

  &__week-num {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
  }

  &__week-text {
    font-size: $font-size-sm;
    margin-top: $spacing-4;
  }

  &__tip-box {
    background: $bg-light;
    border-radius: $border-radius-lg;
    padding: $spacing-20;
  }

  &__text-tip {
    font-size: $font-size-sm;
    color: $text-secondary;
  }

  &__submit-box {
    padding: $spacing-32;
  }

  &__btn {
    background-color: $primary;
    border-radius: $border-radius-lg;
    padding: $spacing-24;
    color: $text-white;
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    text-align: center;
    transition: opacity $transition-base;

    &:active {
      opacity: 0.9;
    }
  }
}
</style>
