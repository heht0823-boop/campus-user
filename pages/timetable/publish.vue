<template>
  <view class="page-container">
    <!-- 顶部导航栏 -->
    <view class="nav-bar">
      <view class="nav-left" @click="goBack">
        <image class="icon-arrow" src="/static/icons/arrow-left.png" />
      </view>
      <view class="nav-title">手动导入课表</view>
      <view class="nav-right"></view>
    </view>

    <!-- 基础信息 -->
    <view class="card">
      <view class="section-title">基础信息</view>
      <view class="form-item">
        <view class="label text-content">课程名</view>
        <input
          class="input mt-20"
          v-model="formData.courseName"
          placeholder="请输入课程名称"
        />
      </view>
      <view class="form-item mt-30">
        <view class="label text-content">授课老师</view>
        <input
          class="input mt-20"
          v-model="formData.teacherName"
          placeholder="请输入老师姓名"
        />
      </view>
    </view>

    <!-- 时间地点 -->
    <view class="card mt-20">
      <view class="section-title">时间地点</view>
      <view class="row">
        <!-- 星期选择 -->
        <view class="form-item half">
          <view class="label text-content">上课星期</view>
          <picker
            mode="selector"
            :range="weekOptions"
            :value="selectedWeekIndex"
            @change="onWeekChange"
            class="input select-box mt-20"
          >
            <view class="select-inner">
              <text class="select-text">{{ selectedWeekText }}</text>
              <image class="icon-arrow" src="/static/icons/arrow-down.png" />
            </view>
          </picker>
        </view>

        <!-- 节次选择 -->
        <view class="form-item half ml-20">
          <view class="label text-content">上课节次</view>
          <picker
            mode="selector"
            :range="sectionOptions"
            :value="selectedSectionIndex"
            @change="onSectionChange"
            class="input select-box mt-20"
          >
            <view class="select-inner">
              <text class="select-text">{{ selectedSectionText }}节</text>
              <image class="icon-arrow" src="/static/icons/arrow-down.png" />
            </view>
          </picker>
        </view>
      </view>

      <view class="row mt-30">
        <!-- 开始时间 -->
        <view class="form-item half">
          <view class="label text-content">开始时间</view>
          <input
            class="input mt-20"
            v-model="formData.startTime"
            placeholder="如：08:00"
          />
        </view>

        <!-- 结束时间 -->
        <view class="form-item half ml-20">
          <view class="label text-content">结束时间</view>
          <input
            class="input mt-20"
            v-model="formData.endTime"
            placeholder="如：09:35"
          />
        </view>
      </view>

      <view class="form-item mt-30">
        <view class="label text-content">上课地点</view>
        <input
          class="input mt-20"
          v-model="formData.classroom"
          placeholder="如：10-501"
        />
      </view>

      <view class="form-item mt-30">
        <view class="label text-content">学期</view>
        <picker
          mode="selector"
          :range="semesterOptions"
          :value="semesterIndex"
          @change="onSemesterChange"
          class="input select-box mt-20"
        >
          <view class="select-inner">
            <text class="select-text">{{
              formData.semester || "选择学期"
            }}</text>
            <image class="icon-arrow" src="/static/icons/arrow-down.png" />
          </view>
        </picker>
      </view>
    </view>

    <!-- 周次选择 -->
    <view class="card mt-20">
      <view class="section-header">
        <view class="section-title">周次选择（多选）</view>
        <view class="quick-btn" @click="toggleSelectAll">
          <text class="text-tip">快速全选</text>
        </view>
      </view>
      <view class="week-grid mt-30">
        <view
          v-for="week in weekList"
          :key="week"
          class="week-item"
          :class="{ active: selectedWeeks.includes(week) }"
          @click="toggleWeek(week)"
        >
          <text class="week-num">{{ week }}</text>
          <text class="week-text">周</text>
        </view>
      </view>
      <view class="tip-box mt-30">
        <text class="text-tip"
          >提示：选中的周次将自动生成到您的个人课表中，请核对排课安排。</text
        >
      </view>
    </view>

    <!-- 提交按钮 -->
    <view class="submit-box">
      <view class="btn" @click="handleSubmit">立即提交并同步</view>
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

// 返回
const goBack = () => {
  uni.navigateBack();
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

<style lang="scss" scoped>
@import "@/styles/variables.scss";
@import "@/styles/common.scss";

.nav-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 30rpx;
  background: $bg-white;

  .nav-title {
    font-size: $font-title;
    font-weight: bold;
    color: $main-color;
  }
}

.section-title {
  font-size: $font-content;
  font-weight: bold;
  color: $text-title;
  position: relative;
  padding-left: 20rpx;
  margin-bottom: 20rpx;

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 6rpx;
    height: 32rpx;
    background: $main-color;
    border-radius: 3rpx;
  }
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.quick-btn {
  background: rgba($main-color, 0.1);
  padding: 10rpx 20rpx;
  border-radius: 30rpx;
}

.row {
  display: flex;
  gap: 20rpx;
}

.form-item {
  flex: 1;
}

/* 选择器内部布局 */
.select-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 100%;
}
picker.input {
  display: block;
  min-height: 92rpx;
  padding: 20rpx;
  box-sizing: border-box;
}

.select-text {
  color: $text-title;
  font-size: $font-content;
}

.week-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20rpx;
}

.week-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: $bg-gray;
  border-radius: 20rpx;
  height: 120rpx;
  color: $text-title;

  &.active {
    background: $main-color;
    color: #fff;
  }
}

.tip-box {
  background: $bg-gray;
  border-radius: 20rpx;
  padding: 20rpx;
}

.submit-box {
  padding: 30rpx;
}
</style>
