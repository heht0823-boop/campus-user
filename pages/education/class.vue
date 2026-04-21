<template>
  <view class="bg-page">
    <!-- 班级信息 -->
    <view v-if="classInfo" class="bg-white rounded-lg shadow-sm m-24 overflow-hidden">
      <view class="flex p-32 bg-primary text-white">
        <view class="rounded-full flex-center mr-24">
          <text class="text-xl font-bold text-white">{{
            classInfo.class_name?.charAt(0) || "班"
          }}</text>
        </view>
        <view class="flex-1">
          <text class="text-lg font-bold mb-8">{{
            classInfo.class_name || "未命名班级"
          }}</text>
          <text class="text-sm">班级码: {{ classInfo.class_code || "无" }}</text>
        </view>
      </view>
      <view class="flex p-24 border-light">
        <view class="flex-1 text-center">
          <text class="text-xl font-bold text-primary">{{
            classInfo.member_count || 0
          }}</text>
          <text class="text-sm text-secondary mt-4">成员</text>
        </view>
        <view class="bg-light"></view>
        <view class="flex-1 text-center">
          <text class="text-xl font-bold text-primary">{{
            classInfo.announcement_count || 0
          }}</text>
          <text class="text-sm text-secondary mt-4">公告</text>
        </view>
      </view>
    </view>

    <!-- 未加入班级 -->
    <view v-else class="px-24 text-center">
      <image
        src="/static/icons/class.png"
        class="mb-32 opacity-50"
      ></image>
      <text class="text-base text-secondary mb-32">您还未加入班级</text>
      <view class="bg-primary rounded-lg py-20" @click="showJoinClassDialog">
        <text class="text-base text-white font-medium">立即加入</text>
      </view>
    </view>

    <!-- 班级公告 -->
    <view
      v-if="classInfo && announcements.length > 0"
      class="bg-white rounded-lg shadow-sm m-24 overflow-hidden"
    >
      <view class="p-24 border-light">
        <text class="text-base font-bold text-primary">班级公告</text>
      </view>
      <view class="p-16">
        <view
          v-for="(announcement, index) in announcements"
          :key="index"
          class="p-20 border-light"
        >
          <view class="flex mb-12">
            <text class="text-base font-medium text-primary flex-1">{{
              announcement.title || "无标题"
            }}</text>
            <text class="text-xs text-tip ml-16">{{
              formatTime(announcement.created_at)
            }}</text>
          </view>
          <text class="text-sm text-secondary">{{
            announcement.content || "无内容"
          }}</text>
        </view>
      </view>
    </view>

    <!-- 班级成员 -->
    <view v-if="classInfo && members.length > 0" class="bg-white rounded-lg shadow-sm m-24 overflow-hidden">
      <view class="p-24 border-light">
        <text class="text-base font-bold text-primary">班级成员</text>
      </view>
      <view class="p-16">
        <view
          v-for="(member, index) in members"
          :key="index"
          class="flex p-20 border-light"
        >
          <view class="rounded-full overflow-hidden mr-20">
            <image
              :src="member.avatar || '/static/icons/avatar.png'"
              class="w-full"
            ></image>
          </view>
          <view class="flex-1">
            <text class="text-base text-primary mb-4">{{
              member.name || "未命名"
            }}</text>
            <text class="text-xs text-tip">{{
              member.role === "teacher" ? "教师" : "学生"
            }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 加入班级弹窗 -->
    <view
      v-if="joinClassDialog.visible"
      class="flex"
      @click="joinClassDialog.visible = false"
    >
      <view class="bg-white rounded-lg p-32" @click.stop>
        <text class="text-lg font-bold text-primary text-center mb-32">加入班级</text>
        <view class="mb-32">
          <text class="text-base text-secondary mb-16">请输入班级码</text>
          <input
            class="w-full p-16 border border-light rounded-md text-base text-primary"
            v-model="joinClassDialog.classCode"
            placeholder="请输入6位班级码"
            maxlength="6"
          />
        </view>
        <view class="flex">
          <view
            class="flex-1 p-16 rounded-md bg-light text-center"
            @click="joinClassDialog.visible = false"
          >
            <text class="text-base text-primary">取消</text>
          </view>
          <view
            class="flex-1 p-16 rounded-md bg-primary text-center"
            @click="joinClass"
          >
            <text class="text-base text-white">确定</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useUserStore } from "@/store/user";

const userStore = useUserStore();

// 班级信息
const classInfo = ref(null);
const members = ref([]);
const announcements = ref([]);

// 加入班级弹窗
const joinClassDialog = ref({
  visible: false,
  classCode: "",
});

// 页面加载时获取班级信息
onMounted(async () => {
  await fetchClassInfo();
});

// 获取班级信息
const fetchClassInfo = async () => {
  uni.showLoading({ title: "加载中..." });
  try {
    const info = await userStore.fetchClassInfo();
    if (info) {
      classInfo.value = info;
      // 模拟数据
      members.value = [
        {
          id: 1,
          name: "张老师",
          avatar: "/static/icons/avatar.png",
          role: "teacher",
        },
        {
          id: 2,
          name: "李同学",
          avatar: "/static/icons/avatar.png",
          role: "student",
        },
        {
          id: 3,
          name: "王同学",
          avatar: "/static/icons/avatar.png",
          role: "student",
        },
        {
          id: 4,
          name: "赵同学",
          avatar: "/static/icons/avatar.png",
          role: "student",
        },
      ];
      announcements.value = [
        {
          id: 1,
          title: "关于期中考试",
          content: "期中考试将在下周进行，请同学们做好准备。",
          created_at: new Date().toISOString(),
        },
        {
          id: 2,
          title: "班级活动通知",
          content:
            "本周末将组织班级户外拓展活动，请有意参加的同学在班长处报名。",
          created_at: new Date(Date.now() - 86400000).toISOString(),
        },
      ];
    }
  } catch (error) {
    console.error("获取班级信息失败:", error);
    uni.showToast({ title: "获取班级信息失败", icon: "none" });
  } finally {
    uni.hideLoading();
  }
};

// 格式化时间
const formatTime = (time) => {
  if (!time) return "";
  const date = new Date(time);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

// 显示加入班级弹窗
const showJoinClassDialog = () => {
  joinClassDialog.value.visible = true;
};

// 加入班级
const joinClass = async () => {
  if (!joinClassDialog.value.classCode) {
    uni.showToast({ title: "请输入班级码", icon: "none" });
    return;
  }

  uni.showLoading({ title: "加入中..." });
  try {
    await userStore.joinClass({
      class_id: joinClassDialog.value.classCode,
      semester: "2025-2026春", // 这里可以根据实际情况获取当前学期
    });
    uni.showToast({ title: "加入成功", icon: "success" });
    joinClassDialog.value.visible = false;
    // 刷新班级信息
    await fetchClassInfo();
  } catch (error) {
    console.error("加入班级失败:", error);
    uni.showToast({ title: "加入失败", icon: "none" });
  } finally {
    uni.hideLoading();
  }
};
</script>

<style scoped>

@import "@/styles/variables.scss";

  width: 120rpx;
}

  height: 120rpx;
}

  width: 160rpx;
}

  height: 160rpx;
}

  width: 80rpx;
}

  height: 80rpx;
}

  width: 400rpx;
}

  height: 48rpx;
}

  width: 1rpx;
}

.m-24 {
  margin: 24rpx;
}

  padding: 96rpx;
}

  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}

  z-index: 100;
}

  justify-content: space-between;
}

.overflow-hidden {
  overflow: hidden;
}

</style>
