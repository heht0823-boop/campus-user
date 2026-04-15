<template>
  <view class="mine-identify-page">
    <!-- 顶部图标与标题 -->
    <view class="mine-identify-page__header-card">
      <image
        src="/static/icons/实名认证.png"
        class="mine-identify-page__shield-icon"
      ></image>
      <view class="mine-identify-page__text-title">学生身份验证</view>
      <view class="mine-identify-page__text-tip">
        请填写您的真实学籍信息，验证成功后即可解锁校园专属服务。
      </view>
    </view>

    <!-- 加载状态 -->
    <view
      v-if="userStore.isLoading"
      class="mine-identify-page__loading-container"
    >
      <text>加载中...</text>
    </view>

    <view v-else>
      <!-- 表单卡片 -->
      <view class="mine-identify-page__card">
        <input
          class="mine-identify-page__input"
          v-model="form.studentId"
          placeholder="请输入学号"
        />

        <input
          class="mine-identify-page__input mine-identify-page__input--mt-20"
          v-model="form.realName"
          placeholder="请输入真实姓名"
        />

        <!-- 院系选择 -->
        <view
          class="mine-identify-page__input mine-identify-page__input--flex-between"
          @click="openDeptPicker"
        >
          <text
            :class="
              form.dept
                ? 'mine-identify-page__text-content'
                : 'mine-identify-page__text-tip'
            "
          >
            {{ form.dept || "请选择所属院系" }}
          </text>
          <image
            src="/static/icons/arrow-down.png"
            class="mine-identify-page__icon-arrow"
          ></image>
        </view>

        <!-- 专业选择 -->
        <view
          class="mine-identify-page__input mine-identify-page__input--flex-between mine-identify-page__input--mt-20"
          @click="openMajorPicker"
        >
          <text
            :class="
              form.major
                ? 'mine-identify-page__text-content'
                : 'mine-identify-page__text-tip'
            "
          >
            {{ form.major || "请选择所学专业" }}
          </text>
          <image
            src="/static/icons/arrow-down.png"
            class="mine-identify-page__icon-arrow"
          ></image>
        </view>
      </view>

      <!-- 提示文本 -->
      <view class="mine-identify-page__info-tip mine-identify-page__text-tip">
        <image
          src="/static/icons/info.png"
          class="mine-identify-page__info-icon"
        ></image>
        <text class="mine-identify-page__info-text">
          您的信息将仅用于校内身份校验，我们严格遵守《隐私保护政策》保护您的个人隐私安全。
        </text>
      </view>

      <!-- 底部按钮 -->
      <view class="mine-identify-page__footer-btn">
        <button
          class="mine-identify-page__btn"
          @click="handleSubmit"
          :disabled="userStore.isLoading"
        >
          {{ userStore.isLoading ? "认证中..." : "提交认证" }}
        </button>
      </view>

      <!-- 底部版权文字 -->
      <view class="mine-identify-page__copyright mine-identify-page__text-tip">
        JINJIANG COLLEGE ECOSYSTEM
      </view>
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
    await userStore.submitIdentify({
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
@import "@/styles/variables.scss";

.mine-identify-page {
  min-height: 100vh;
  background-color: $bg-page;

  &__header-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 60rpx $spacing-32 $spacing-16;
  }

  &__shield-icon {
    width: 120rpx;
    height: 120rpx;
    background: $primary;
    border-radius: $border-radius-full;
    padding: $spacing-16;
  }

  &__text-title {
    font-size: $font-size-xl;
    font-weight: $font-weight-bold;
    color: $text-primary;
    margin-top: $spacing-20;
  }

  &__text-tip {
    font-size: $font-size-xs;
    color: $text-placeholder;
    margin-top: $spacing-12;
  }

  &__loading-container {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 400rpx;
    color: $text-placeholder;
  }

  &__card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    padding: $spacing-24;
    margin: $spacing-20 $spacing-24;
    box-shadow: $shadow-sm;
  }

  &__input {
    width: 100%;
    padding: $spacing-16;
    border: $border-width solid $border-light;
    border-radius: $border-radius-md;
    font-size: $font-size-base;
    color: $text-primary;
    background-color: $bg-light;

    &--mt-20 {
      margin-top: $spacing-20;
    }

    &--flex-between {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
  }

  &__text-content {
    font-size: $font-size-base;
    color: $text-primary;
  }

  &__icon-arrow {
    width: 24rpx;
    height: 24rpx;
    opacity: 0.6;
  }

  &__info-tip {
    display: flex;
    align-items: flex-start;
    line-height: 1.5;
    margin: $spacing-20 $spacing-24;
  }

  &__info-icon {
    width: 32rpx;
    height: 32rpx;
    margin-top: 4rpx;
  }

  &__info-text {
    flex: 1;
    margin-left: $spacing-12;
  }

  &__footer-btn {
    position: fixed;
    bottom: 80rpx;
    left: $spacing-24;
    right: $spacing-24;
  }

  &__btn {
    background-color: $primary;
    border-radius: $border-radius-lg;
    padding: $spacing-24;
    color: $text-white;
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    text-align: center;
    border: none;
    transition: opacity $transition-base;

    &:active {
      opacity: 0.9;
    }

    &:disabled {
      opacity: 0.6;
    }
  }

  &__copyright {
    text-align: center;
    font-size: $font-size-xs;
    margin-bottom: $spacing-32;
  }
}
</style>
