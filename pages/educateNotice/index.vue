<template>
  <view class="page-container">
    <!-- 顶部标签栏 -->
    <view class="top-tabs">
      <view
        class="top-tab"
        :class="{ active: activeTab === item.key }"
        v-for="item in tabs"
        :key="item.key"
        @click="switchTab(item.key)"
      >
        {{ item.label }}
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="eduStore.isLoading" class="loading-container">
      <text>加载中...</text>
    </view>

    <!-- 公告列表 -->
    <view v-else-if="activeTab === 'notice'" class="mt-20">
      <view class="notice-item" v-for="(item, index) in eduStore.noticeList" :key="item.id || index" @click="toDetail(item.id)">
        <view class="flex-between">
          <view>
            <view class="notice-title">{{ item.title }}</view>
            <view class="notice-meta">{{ item.created_at || item.date }}</view>
          </view>
          <view class="notice-badge" v-if="item.is_read === 0">未读</view>
        </view>
      </view>
      <empty v-if="(eduStore.noticeList || []).length === 0" content="暂无公告" />
    </view>

    <!-- 选课 -->
    <view v-else-if="activeTab === 'course'" class="mt-20">
      <view class="card" v-for="(item, index) in (eduStore.courseList || [])" :key="item.id || index">
        <view class="flex-between">
          <view>
            <view class="text-content">{{ item.course_name || item.name }}</view>
            <view class="text-tip mt-20">{{ item.teacher }}｜{{ item.course_time || item.time }}｜{{ item.credit }}学分</view>
          </view>
          <view class="btn btn-small" :class="{ 'bg-gray': item.is_selected }" @click="selectCourse(item.id)">
            {{ item.is_selected ? '已选' : '选课' }}
          </view>
        </view>
      </view>
      <empty v-if="(eduStore.courseList || []).length === 0" content="暂无课程" />
    </view>

    <!-- 评教 -->
   <view v-else-if="activeTab === 'evaluate'" class="mt-20">
     <view class="card" v-for="(item, index) in (evaluateList || [])" :key="item.id || index">
       <view class="flex-between">
         <view>
           <view class="text-content">{{ item.course_name || item.courseName }}</view>
           <view class="text-tip mt-20">{{ item.teacher }}</view>
         </view>
         <view class="btn btn-small" :class="{ 'bg-gray': item.is_evaluated }" @click="toEvaluate(item.id)">
           {{ item.is_evaluated ? '已评教' : '去评教' }}
         </view>
       </view>
     </view>
     <empty v-if="(evaluateList || []).length === 0" content="暂无评教任务" />
   </view>

    <!-- 通知 -->
    <view v-else-if="activeTab === 'notify'" class="mt-20">
      <view class="list-item" v-for="(item, index) in (notifyList || [])" :key="item.id || index">
        <view class="text-content">{{ item.title }}</view>
        <view class="text-tip mt-20">{{ item.created_at || item.date }}</view>
      </view>
      <empty v-if="(notifyList || []).length === 0" content="暂无通知" />
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import empty from '@/components/empty.vue'
import { useEduStore } from '@/store/edu'

const tabs = ref([
  { key: 'notice', label: '公告' },
  { key: 'course', label: '选课' },
  { key: 'evaluate', label: '评教' },
  { key: 'notify', label: '通知' }
])
const activeTab = ref('notice')

// 教育 store
const eduStore = useEduStore()

// 评教和通知列表（暂时使用模拟数据，后续可添加对应接口）
const evaluateList = ref([])
const notifyList = ref([])

// 切换标签
const switchTab = async (key) => {
  activeTab.value = key
  if (key === 'notice') {
    await eduStore.fetchNoticeList()
  } else if (key === 'course') {
    await eduStore.fetchCourseList()
  }
}

// 跳转公告详情
const toDetail = (id) => {
  uni.navigateTo({
    url: `/pages/educateNotice/noticeDetail?id=${id}`
  })
}

// 跳转课程详情
const selectCourse = (id) => {
  uni.navigateTo({
    url: `/pages/educateNotice/courseDetail?id=${id}`
  })
}

// 跳转评教页面
const toEvaluate = (id) => {
  uni.navigateTo({
    url: `/pages/educateNotice/evaluate?id=${id}`
  })
}

// 页面加载时获取数据
onMounted(async () => {
  try {
    await eduStore.fetchNoticeList()
  } catch (error) {
    console.error('获取公告列表失败:', error)
  }
})
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
.btn-small {
  width: auto;
  min-width: 120rpx;
}
</style>