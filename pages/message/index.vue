<template>
  <view class="page-container">
    <view class="nav-bar">
      <view class="nav-left" @click="goBack">
        <image src="/static/icons/arrow-left.png" class="icon-back"></image>
      </view>
      <text class="nav-title">消息通知</text>
      <view class="nav-right" @click="markReadAll">
        <text class="text-desc">全部已读</text>
      </view>
    </view>

    <view class="list-wrap mt-20">
      <view v-if="messageList.length === 0">
        <empty :content="暂未更多消息"/>
      </view>

      <view v-else>
        <view
          class="card message-item"
          v-for="item in messageList"
          :key="item.id"
          @click="goDetail"
          :data-id="item.id"
        >
          <view class="msg-left">
            <view class="avatar-wrap">
              <image :src="iconMap[item.type]" class="msg-avatar"></image>
              <view class="dot" v-if="!item.isRead"></view>
            </view>
          </view>
          <view class="msg-content">
            <view class="flex justify-between align-center">
              <text class="text-title">{{ item.title }}</text>
              <text class="text-tip">{{ item.time }}</text>
            </view>
            <text class="text-desc mt-10">{{ item.content }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import empty from '@/components/empty.vue'

const iconMap = ref({
  comment: "/static/icons/functionIcon/评论.png",
  notice: "/static/icons/functionIcon/通知.png",
  like: "/static/icons/functionIcon/点赞.png",
  system: "/static/icons/functionIcon/系统维护.png",
});

const messageList = ref([
  {
    id: 1,
    type: "comment",
    title: "有人评论了你",
    content:
      "你好，请问锦江学院图书馆的开放时间是多少？我想去借阅一些学术资料，谢谢。",
    time: "10:45",
    isRead: false,
  },
  {
    id: 2,
    type: "notice",
    title: "校园公告更新",
    content:
      "关于2024年春季学期奖学金评选工作的通知已发布，请符合条件的同学在规定时间内提交申请。",
    time: "09:12",
    isRead: true,
  },
  {
    id: 3,
    type: "like",
    title: "收到一个点赞",
    content: '"校园摄影大赛"中的照片获得了新的赞。',
    time: "昨天 18:30",
    isRead: true,
  },
  {
    id: 4,
    type: "system",
    title: "系统维护通知",
    content:
      "教务系统将于本周六凌晨2:00至4:00进行例行维护，届时登录服务可能受到影响，请合理安排时间。",
    time: "2024-05-20",
    isRead: true,
  },
]);

const getMessageList = () => {
  // 未来写接口
};

onMounted(() => {
  getMessageList();
});

const goBack = () => {
  uni.navigateBack();
};

const markReadAll = () => {
  uni.showModal({
    title: "提示",
    content: "确定标记所有消息为已读？",
    success: (res) => {
      if (res.confirm) {
        messageList.value = messageList.value.map((item) => ({
          ...item,
          isRead: true,
        }));
        uni.showToast({ title: "已全部标记", icon: "success" });
      }
    },
  });
};

const goDetail = (e) => {
  const id = parseInt(e.currentTarget.dataset.id);

  messageList.value = messageList.value.map((item) => {
    if (item.id === id) return { ...item, isRead: true };
    return item;
  });

  uni.navigateTo({
    url: `/pages/message/detail/detail?id=${id}`,
  });
};
</script>

<style scoped>
.nav-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  padding: 20rpx 30rpx;
}
.nav-left,
.nav-right {
  width: 60rpx;
}
.icon-back,
.icon-check {
  width: 32rpx;
  height: 32rpx;
}
.nav-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
}

.message-item {
  display: flex;
  align-items: flex-start;
}
.msg-left {
  flex-shrink: 0;
}
.avatar-wrap {
  position: relative;
}
.msg-avatar {
  width: 100rpx;
  height: 100rpx;
  background: #ffffff;
}
.dot {
  position: absolute;
  top: 0;
  right: 0;
  width: 16rpx;
  height: 16rpx;
  background: #ff4d4f;
  border-radius: 50%;
}
.msg-content {
  flex: 1;
  margin-left: 20rpx;
}

.flex {
  display: flex;
}
.justify-between {
  justify-content: space-between;
}
.align-center {
  align-items: center;
}
.mt-10 {
  margin-top: 10rpx;
}
.mt-20 {
  margin-top: 20rpx;
}
</style>
