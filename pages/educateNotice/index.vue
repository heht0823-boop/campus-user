<template>
  <view class="">
    <!-- 顶部标签栏 -->
    <view class="">
      <view
        class=""
        :class=""
        v-for="item in tabs"
        :key="item.key"
        @click="switchTab(item.key)"
      >
        <text class="">{{ item.label }}</text>
        <view v-if="activeTab === item.key" class=""></view>
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="eduStore.isLoading" class="">
      <text class="">加载中...</text>
    </view>

    <!-- 公告列表 -->
    <view v-else-if="activeTab === 'notice'" class="">
      <view
        class=""
        v-for="(item, index) in eduStore.noticeList"
        :key="item.id || index"
        @click="toDetail(item.id)"
      >
        <view class="">
          <text class="">{{ item.title }}</text>
          <text class="">{{ item.created_at || item.date }}</text>
        </view>
        <text class="" v-if="item.is_read === 0">未读</text>
      </view>
      <empty
        v-if="(eduStore.noticeList || []).length === 0"
        content="暂无公告"
        class=""
      />
    </view>

    <!-- 选课 -->
    <view v-else-if="activeTab === 'course'" class="">
      <view
        class=""
        v-for="(item, index) in eduStore.courseList || []"
        :key="item.id || index"
      >
        <view class="">
          <text class="">{{ item.course_name || item.name }}</text>
          <text class=""
            >{{ item.teacher }}｜{{ item.course_time || item.time }}｜{{
              item.credit
            }}学分</text
          >
        </view>
        <view
          class=""
          :class=""
          @click="selectCourse(item.id)"
        >
          {{ item.is_selected ? "已选" : "选课" }}
        </view>
      </view>
      <empty
        v-if="(eduStore.courseList || []).length === 0"
        content="暂无课程"
        class=""
      />
    </view>

    <!-- 评教 -->
    <view v-else-if="activeTab === 'evaluate'" class="">
      <view
        class=""
        v-for="(item, index) in eduStore.evaluateList || []"
        :key="item.id || index"
      >
        <view class="">
          <text class="">{{
            item.course_name || item.courseName
          }}</text>
          <text class="">{{ item.teacher }}</text>
        </view>
        <view
          class=""
          :class=""
          @click="toEvaluate(item.id)"
        >
          {{ item.is_evaluated ? "已评教" : "去评教" }}
        </view>
      </view>
      <empty
        v-if="(eduStore.evaluateList || []).length === 0"
        content="暂无评教任务"
        class=""
      />
    </view>

    <!-- 通知 -->
    <view v-else-if="activeTab === 'notify'" class="">
      <view
        class=""
        v-for="(item, index) in eduStore.notificationList || []"
        :key="item.id || index"
      >
        <text class="">{{ item.title }}</text>
        <text class="">{{ item.created_at || item.date }}</text>
      </view>
      <empty
        v-if="(eduStore.notificationList || []).length === 0"
        content="暂无通知"
        class=""
      />
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import empty from "@/components/empty.vue";
import { useEduStore } from "@/store/edu";

const tabs = ref([
  { key: "notice", label: "公告" },
  { key: "course", label: "选课" },
  { key: "evaluate", label: "评教" },
  { key: "notify", label: "通知" },
]);
const activeTab = ref("notice");

const eduStore = useEduStore();

const switchTab = async (key) => {
  activeTab.value = key;
  if (key === "notice") {
    await eduStore.fetchNoticeList();
  } else if (key === "course") {
    await eduStore.fetchCourseList();
  } else if (key === "evaluate") {
    await eduStore.fetchEvaluateList();
  } else if (key === "notify") {
    await eduStore.fetchNotificationList();
  }
};

const toDetail = (id) => {
  uni.navigateTo({
    url: `/pages/educateNotice/detail?id=${id}`,
  });
};

const selectCourse = (id) => {
  uni.navigateTo({
    url: `/pages/educateNotice/courseDetail?id=${id}`,
  });
};

const toEvaluate = (id) => {
  uni.navigateTo({
    url: `/pages/educateNotice/evaluate?id=${id}`,
  });
};

onMounted(async () => {
  try {
    await eduStore.fetchNoticeList();
  } catch (error) {
    console.error("获取公告列表失败:", error);
  }
});
</script>

<style scoped>

@import "@/styles/variables.scss";

  min-height: 100vh;
  background-color: $bg-page;
  padding-bottom: $spacing-96;
}

  display: flex;
  background-color: $bg-white;
  border-bottom: $border-width solid $border-light;
  position: sticky;
  top: 0;
  z-index: 10;
}

  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: $spacing-20 0;
  position: relative;
  min-width: 25%;
}

  color: $text-primary;
  font-weight: $font-weight-medium;
}

  font-size: $font-size-base;
  color: $text-regular;
}

  color: $primary;
  font-weight: $font-weight-medium;
}

  width: 40rpx;
  height: 6rpx;
  background-color: $primary;
  border-radius: 3rpx;
  position: absolute;
  bottom: 0;
  left: 50%;
  margin-left: -20rpx;
}

  display: flex;
  align-items: center;
  justify-content: center;
  height: 400rpx;
  color: $text-secondary;
  opacity: 0.8;
}

  font-size: $font-size-base;
}

  padding: $spacing-20 $spacing-24;
}

  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: $spacing-24;
  border-bottom: $border-width solid $border-light;
}

  opacity: 0.7;
}

  flex: 1;
}

  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  color: $primary;
  display: block;
  margin-bottom: $spacing-12;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

  font-size: $font-size-sm;
  color: $text-secondary;
  display: block;
}

  padding: $spacing-8 $spacing-16;
  background-color: rgba($primary, 0.1);
  color: $primary;
  font-size: $font-size-sm;
  border-radius: 32rpx;
}

  background-color: $bg-white;
  border-radius: $border-radius-md;
  box-shadow: $shadow-sm;
  padding: $spacing-24;
  margin-bottom: $spacing-16;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

  flex: 1;
}

  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  color: $primary;
  display: block;
  margin-bottom: $spacing-12;
}

  font-size: $font-size-sm;
  color: $text-secondary;
  display: block;
}

  padding: $spacing-12 $spacing-20;
  border-radius: $border-radius-sm;
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;
}

  opacity: 0.8;
}

  background-color: $bg-gray;
  color: $text-regular;
}

  background-color: $primary;
  color: $text-white;
}

  background-color: $bg-white;
  border-radius: $border-radius-md;
  box-shadow: $shadow-sm;
  padding: $spacing-24;
  margin-bottom: $spacing-16;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

  flex: 1;
}

  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  color: $primary;
  display: block;
  margin-bottom: $spacing-12;
}

  font-size: $font-size-sm;
  color: $text-secondary;
  display: block;
}

  padding: $spacing-12 $spacing-20;
  border-radius: $border-radius-sm;
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;
}

  opacity: 0.8;
}

  background-color: $bg-gray;
  color: $text-regular;
}

  background-color: $primary;
  color: $text-white;
}

  padding: $spacing-24;
  border-bottom: $border-width solid $border-light;
}

  opacity: 0.7;
}

  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  color: $primary;
  display: block;
  margin-bottom: $spacing-12;
}

  font-size: $font-size-sm;
  color: $text-secondary;
  display: block;
}

  padding: $spacing-64;
}

</style>
