<template>
  <view class="min-h-screen bg-page pb-120">
    <!-- 内容区域 -->
    <view class="p-32 px-24">
      <!-- 卡片信息 -->
      <view class="bg-white rounded-lg p-24 mb-32 shadow-sm">
        <text class="text-sm text-secondary mb-8 block">卡号</text>
        <text class="text-base text-primary font-medium">{{
          cardStore.cardInfo?.card_no || "加载中..."
        }}</text>
      </view>

      <!-- 认证信息 -->
      <view class="bg-white rounded-lg p-32 mb-32 shadow-sm">
        <text class="text-base font-bold text-primary mb-32 block"
          >身份认证</text
        >

        <view class="mb-24">
          <text class="text-sm text-secondary mb-8 block">校园卡卡号</text>
          <input
            class="w-full p-16 border border-light rounded-md text-base text-primary h-80 line-height-48"
            v-model="form.cardNo"
            placeholder="请输入校园卡卡号"
            maxlength="20"
          />
        </view>

        <view class="mb-24">
          <text class="text-sm text-secondary mb-8 block">学号</text>
          <input
            class="w-full p-16 border border-light rounded-md text-base text-primary h-80 line-height-48"
            v-model="form.studentId"
            placeholder="请输入学号"
            maxlength="20"
          />
        </view>
      </view>

      <!-- 注意事项 -->
      <view class="bg-white rounded-lg p-32 mb-32 shadow-sm">
        <text class="text-base font-bold text-primary mb-24 block"
          >解挂注意事项</text
        >
        <view class="flex flex-col gap-16">
          <view class="flex items-start">
            <text class="text-secondary mr-12 text-base">•</text>
            <text class="flex-1 text-sm text-secondary line-height">
              解挂后卡片将恢复正常使用状态
            </text>
          </view>
          <view class="flex items-start">
            <text class="text-secondary mr-12 text-base">•</text>
            <text class="flex-1 text-sm text-secondary line-height">
              解挂操作需要身份验证，确保是卡片本人操作
            </text>
          </view>
          <view class="flex items-start">
            <text class="text-secondary mr-12 text-base">•</text>
            <text class="flex-1 text-sm text-secondary line-height">
              解挂后请妥善保管好您的校园卡
            </text>
          </view>
          <view class="flex items-start">
            <text class="text-secondary mr-12 text-base">•</text>
            <text class="flex-1 text-sm text-secondary line-height">
              如有疑问，请联系校园卡服务中心：12345678
            </text>
          </view>
        </view>
      </view>
    </view>

    <!-- 确认按钮 -->
    <view
      class="fixed bottom-0 left-0 right-0 p-24 bg-white border-t border-light shadow-sm"
    >
      <view
        class="w-full p-20 bg-primary text-white rounded-md text-base font-medium text-center transition"
        @click="showConfirmDialog"
      >
        确认解挂
      </view>
    </view>

    <!-- 确认提示框 -->
    <confirm-dialog
      :visible="confirmDialogData.visible"
      :title="confirmDialogData.title"
      :message="confirmDialogData.message"
      :confirm-text="confirmDialogData.confirmText"
      :cancel-text="confirmDialogData.cancelText"
      @confirm="handleConfirm"
      @cancel="handleCancel"
      @close="handleClose"
    />
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import confirmDialog from "@/components/confirmDialog.vue";
import { useCardStore } from "@/store/card";

const cardStore = useCardStore();

// 表单数据
const form = ref({
  cardNo: "",
  studentId: "",
});

// 确认提示框
const confirmDialogData = ref({
  visible: false,
  title: "确认解挂",
  message: "您确定要解除此校园卡的挂失状态吗？解挂后卡片将恢复正常使用。",
  confirmText: "确认解挂",
  cancelText: "取消",
});

// 页面加载时获取卡片信息
onMounted(async () => {
  try {
    await cardStore.fetchCardInfo();
  } catch (error) {
    console.error("获取卡片信息失败:", error);
  }
});

// 显示确认提示框
const showConfirmDialog = () => {
  // 验证表单
  if (!form.value.cardNo) {
    uni.showToast({ title: "请输入校园卡卡号", icon: "none" });
    return;
  }
  if (!form.value.studentId) {
    uni.showToast({ title: "请输入学号", icon: "none" });
    return;
  }
  confirmDialogData.value.visible = true;
};

// 处理确认
const handleConfirm = async () => {
  confirmDialogData.value.visible = false;
  uni.showLoading({ title: "解挂中..." });
  try {
    await cardStore.unReportLoss({
      cardNo: form.value.cardNo,
      studentId: form.value.studentId,
    });
    uni.showToast({
      title: "解挂成功",
      icon: "success",
      duration: 2000,
    });
    // 2秒后返回上一页
    setTimeout(() => {
      uni.navigateBack();
    }, 2000);
  } catch (error) {
    uni.showToast({
      title: "解挂失败",
      icon: "none",
    });
  } finally {
    uni.hideLoading();
  }
};

// 处理取消
const handleCancel = () => {
  confirmDialogData.value.visible = false;
};

// 处理关闭
const handleClose = () => {
  confirmDialogData.value.visible = false;
};
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

/* 页面个性化样式 */
.min-h-screen {
  min-height: 100vh;
}

.pb-120 {
  padding-bottom: 120rpx;
}

.w-full {
  width: 100%;
}

.h-80 {
  height: 80rpx;
}

.line-height-48 {
  line-height: 48rpx;
}

.mb-8 {
  margin-bottom: $spacing-8;
}

.mb-12 {
  margin-bottom: $spacing-12;
}

.mb-16 {
  margin-bottom: $spacing-16;
}

.mb-24 {
  margin-bottom: $spacing-24;
}

.mb-32 {
  margin-bottom: $spacing-32;
}

.p-16 {
  padding: $spacing-16;
}

.p-20 {
  padding: $spacing-20;
}

.mr-12 {
  margin-right: $spacing-12;
}

.flex-1 {
  flex: 1;
}

/* 输入框样式 */
input:focus {
  border-color: $primary;
}

/* 交互样式 */
.transition {
  transition: $transition-base;
}

.transition:active {
  opacity: 0.8;
}
</style>
