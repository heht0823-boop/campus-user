<template>
  <view class="page-container">
    <!-- 顶部图标与标题 -->
    <view class="header-card">
      <image src="/static/icons/shield.png" class="shield-icon"></image>
      <view class="text-title mt-20">学生身份验证</view>
      <view class="text-tip mt-10">
        请填写您的真实学籍信息，验证成功后即可解锁校园专属服务。
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="userStore.isLoading" class="loading-container">
      <text>加载中...</text>
    </view>

    <view v-else>
      <!-- 表单卡片 -->
      <view class="card">
        <input
          class="input"
          v-model="form.studentId"
          placeholder="请输入学号"
        />

        <input
          class="input mt-20"
          v-model="form.realName"
          placeholder="请输入真实姓名"
        />

        <!-- 院系选择 -->
        <view class="input flex-between" @click="openDeptPicker">
          <text :class="form.dept ? 'text-content' : 'text-tip'">
            {{ form.dept || "请选择所属院系" }}
          </text>
          <image src="/static/icons/arrow-down.png" class="icon-arrow"></image>
        </view>

        <!-- 专业选择 -->
        <view class="input flex-between mt-20" @click="openMajorPicker">
          <text :class="form.major ? 'text-content' : 'text-tip'">
            {{ form.major || "请选择所学专业" }}
          </text>
          <image src="/static/icons/arrow-down.png" class="icon-arrow"></image>
        </view>
      </view>

      <!-- 提示文本 -->
      <view class="info-tip text-tip mt-20 ml-20 mr-20">
        <image src="/static/icons/info.png" class="info-icon"></image>
        <text class="ml-10">
          您的信息将仅用于校内身份校验，我们严格遵守《隐私保护政策》保护您的个人隐私安全。
        </text>
      </view>

      <!-- 底部按钮 -->
      <view class="footer-btn">
        <button
          class="btn"
          @click="handleSubmit"
          :disabled="userStore.isLoading"
        >
          {{ userStore.isLoading ? "认证中..." : "提交认证" }}
        </button>
      </view>

      <!-- 底部版权文字 -->
      <view class="copyright text-tip"> JINJIANG COLLEGE ECOSYSTEM </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useUserStore } from "@/store/user";

// 表单数据
const form = ref({
  studentId: "",
  realName: "",
  dept: "",
  major: "",
});

// 院系和专业数据
const deptList = ref([]);
const majorList = ref([]);

// 用户 store
const userStore = useUserStore();

// 打开院系选择器
const openDeptPicker = () => {
  if (deptList.value.length === 0) {
    uni.showToast({ title: "院系数据加载中", icon: "none" });
    return;
  }

  uni.showActionSheet({
    itemList: deptList.value,
    success: (res) => {
      form.value.dept = deptList.value[res.tapIndex];
      // 重置专业选择
      form.value.major = "";
    },
  });
};

// 打开专业选择器
const openMajorPicker = () => {
  if (majorList.value.length === 0) {
    uni.showToast({ title: "专业数据加载中", icon: "none" });
    return;
  }

  uni.showActionSheet({
    itemList: majorList.value,
    success: (res) => {
      form.value.major = majorList.value[res.tapIndex];
    },
  });
};

// 提交认证
const handleSubmit = async () => {
  if (
    !form.value.studentId ||
    !form.value.realName ||
    !form.value.dept ||
    !form.value.major
  ) {
    uni.showToast({ title: "请填写完整信息", icon: "none" });
    return;
  }

  try {
    await userStore.verifyStudent({
      student_id: form.value.studentId,
      real_name: form.value.realName,
      college: form.value.dept,
      major: form.value.major,
    });
    uni.showToast({ title: "认证成功", icon: "success" });
    // 跳转回我的页面
    uni.navigateBack();
  } catch (error) {
    uni.showToast({ title: error.message || "认证失败", icon: "none" });
  }
};

// 页面加载时获取数据
onMounted(async () => {
  try {
    // 这里可以调用接口获取院系和专业列表
    // 暂时使用模拟数据
    deptList.value = [
      "计算机学院",
      "商学院",
      "艺术学院",
      "土木工程学院",
      "外国语学院",
    ];
    majorList.value = ["软件工程", "电子商务", "视觉传达", "土木工程", "英语"];
  } catch (error) {
    console.error("获取数据失败:", error);
  }
});
</script>

<style lang="scss" scoped>
@import "@/styles/common.scss";
@import "@/styles/variables.scss";

.header-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60rpx $spacing-32 $spacing-16;
}

.shield-icon {
  width: 120rpx;
  height: 120rpx;
  background: $main-color;
  border-radius: $border-radius-full;
  padding: $spacing-16;
  color: $text-white;
}

.info-tip {
  display: flex;
  align-items: flex-start;
  line-height: 1.5;
}

.info-icon {
  width: 32rpx;
  height: 32rpx;
  margin-top: 4rpx;
}

.footer-btn {
  position: fixed;
  bottom: 80rpx;
  left: $spacing-16;
  right: $spacing-16;
}

.copyright {
  text-align: center;
  font-size: $font-tip;
  margin-bottom: $spacing-32;
}
</style>
