<template>
  <view class="bg-page p-20">
    <!-- 基础信息 -->
    <view class="bg-white rounded-lg p-24 mb-20">
      <view class="text-base font-bold text-primary mb-32">
        <view class="bg-primary rounded-full"></view>
        基础信息
      </view>
      <view class="mb-32">
        <view class="text-base text-primary mb-20">课程名</view>
        <input
          class="w-full bg-light rounded-md px-20 text-base text-primary border border-light"
          v-model="formData.courseName"
          placeholder="请输入课程名称"
        />
      </view>
      <view class="mb-32">
        <view class="text-base text-primary mb-20">授课老师</view>
        <input
          class="w-full bg-light rounded-md px-20 text-base text-primary border border-light"
          v-model="formData.teacherName"
          placeholder="请输入老师姓名"
        />
      </view>
    </view>

    <!-- 时间地点 -->
    <view class="bg-white rounded-lg p-24 mb-20">
      <view class="text-base font-bold text-primary mb-32">
        <view class="bg-primary rounded-full"></view>
        时间地点
      </view>
      <view class="flex mb-32">
        <!-- 星期选择 -->
        <view class="flex-1">
          <view class="text-base text-primary mb-20">上课星期</view>
          <picker
            mode="selector"
            :range="weekOptions"
            :value="selectedWeekIndex"
            @change="onWeekChange"
            class="w-full bg-light rounded-md px-20 border border-light"
          >
            <view class="flex w-full">
              <text class="text-base text-primary">{{
                selectedWeekText
              }}</text>
              <image
                class=""
                src="/static/icons/arrow-down.png"
              />
            </view>
          </picker>
        </view>

        <!-- 节次选择 -->
        <view class="flex-1">
          <view class="text-base text-primary mb-20">上课节次</view>
          <picker
            mode="selector"
            :range="sectionOptions"
            :value="selectedSectionIndex"
            @change="onSectionChange"
            class="w-full bg-light rounded-md px-20 border border-light"
          >
            <view class="flex w-full">
              <text class="text-base text-primary"
                >{{ selectedSectionText }}节</text
              >
              <image
                class=""
                src="/static/icons/arrow-down.png"
              />
            </view>
          </picker>
        </view>
      </view>

      <view class="flex mb-32">
        <!-- 开始时间 -->
        <view class="flex-1">
          <view class="text-base text-primary mb-20">开始时间</view>
          <input
            class="w-full bg-light rounded-md px-20 text-base text-primary border border-light"
            v-model="formData.startTime"
            placeholder="如：08:00"
          />
        </view>

        <!-- 结束时间 -->
        <view class="flex-1">
          <view class="text-base text-primary mb-20">结束时间</view>
          <input
            class="w-full bg-light rounded-md px-20 text-base text-primary border border-light"
            v-model="formData.endTime"
            placeholder="如：09:35"
          />
        </view>
      </view>

      <view class="mb-32">
        <view class="text-base text-primary mb-20">上课地点</view>
        <input
          class="w-full bg-light rounded-md px-20 text-base text-primary border border-light"
          v-model="formData.classroom"
          placeholder="如：10-501"
        />
      </view>

      <view class="mb-32">
        <view class="text-base text-primary mb-20">学期</view>
        <picker
          mode="selector"
          :range="semesterOptions"
          :value="semesterIndex"
          @change="onSemesterChange"
          class="w-full bg-light rounded-md px-20 border border-light"
        >
          <view class="flex w-full">
            <text class="text-base text-primary">{{
              timetableStore.currentSemester || "选择学期"
            }}</text>
            <image
              class=""
              src="/static/icons/arrow-down.png"
            />
          </view>
        </picker>
      </view>
    </view>

    <!-- 周次选择 -->
    <view class="bg-white rounded-lg p-24 mb-20">
      <view class="flex mb-32">
        <view class="text-base font-bold text-primary">
          <view class="bg-primary rounded-full"></view>
          周次选择（多选）
        </view>
        <view
          class="px-20 py-12 rounded-full"
          @click="toggleSelectAll"
        >
          <text class="text-sm text-secondary">快速全选</text>
        </view>
      </view>
      <view class="flex flex-wrap mb-32">
        <view
          v-for="week in weekList"
          :key="week"
          class="flex-col bg-light rounded-lg text-primary m-12"
          :class=""
          @click="toggleWeek(week)"
        >
          <text class="text-lg font-bold">{{ week }}</text>
          <text class="text-sm mt-4">周</text>
        </view>
      </view>
      <view class="bg-light rounded-lg p-20">
        <text class="text-sm text-secondary"
          >提示：选中的周次将自动生成到您的个人课表中，请核对排课安排。</text
        >

      </view>
    </view>

    <!-- 提交按钮 -->
    <view class="p-32">
      <view class="bg-primary rounded-lg p-24 text-white text-base font-medium text-center" @click="handleSubmit"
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

.h-92 {
  height: 92rpx;
}

.h-120 {
  height: 120rpx;
}

.h-32 {
  height: 32rpx;
}

.w-6 {
  width: 6rpx;
}

.w-8 {
  width: 8rpx;
}

.h-8 {
  height: 8rpx;
}

.p-20 {
  padding: 20rpx;
}

.mb-20 {
  margin-bottom: 20rpx;
}

.mb-32 {
  margin-bottom: 32rpx;
}

.pl-20 {
  padding-left: 20rpx;
}

.relative {
  position: relative;
}

.absolute {
  position: absolute;
}

.left-0 {
  left: 0;
}

.top-1/2 {
  top: 50%;
}

.-translate-y-1/2 {
  transform: translateY(-50%);
}

.-mx-12 {
  margin-left: -12rpx;
  margin-right: -12rpx;
}

.m-12 {
  margin: 12rpx;
}

.flex-col {
  flex-direction: column;
}

.items-center {
  align-items: center;
}

.justify-center {
  justify-content: center;
}

.justify-between {
  justify-content: space-between;
}

.w-full {
  width: 100%;
}

.h-full {
  height: 100%;
}

.block {
  display: block;
}

.text-center {
  text-align: center;
}

.rounded-full {
  border-radius: 9999rpx;
}

/* 交互样式 */
.view:active {
  opacity: 0.9;
}
