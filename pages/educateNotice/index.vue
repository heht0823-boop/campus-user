<template>
  <view class="page-container">
    <!-- 顶部标签栏 -->
    <view class="top-tabs">
      <view
        class="top-tab"
        :class="{ active: activeTab === item.key }"
        v-for="item in tabs"
        :key="item.key"
        @click="activeTab = item.key"
      >
        {{ item.label }}
      </view>
    </view>

    <!-- 公告列表 -->
    <view v-if="activeTab === 'notice'" class="mt-20">
      <view class="list-item" v-for="item in noticeList" :key="item.id" @click="toDetail">
        <view class="flex-between">
          <view>
            <view class="text-content">{{ item.title }}</view>
            <view class="text-tip mt-20">{{ item.date }}</view>
          </view>
          <view class="tag" v-if="item.status === 0">未读</view>
        </view>
      </view>
      <empty v-if="!noticeList.length" content="暂无公告" />
    </view>

    <!-- 选课 -->
    <view v-if="activeTab === 'course'" class="mt-20">
      <view class="card" v-for="item in courseList" :key="item.id">
        <view class="flex-between">
          <view>
            <view class="text-content">{{ item.name }}</view>
            <view class="text-tip mt-20">{{ item.teacher }}｜{{ item.time }}｜{{ item.credit }}学分</view>
          </view>
          <view class="btn btn-small" :class="{ 'bg-gray': item.selected }" @click="selectCourse">
            {{ item.selected ? '已选' : '选课' }}
          </view>
        </view>
      </view>
      <empty v-if="!courseList.length" content="暂无课程" />
    </view>

    <!-- 评教 -->
   <view v-if="activeTab === 'evaluate'" class="mt-20">
     <view class="card" v-for="item in evaluateList" :key="item.id">
       <view class="flex-between">
         <view>
           <view class="text-content">{{ item.courseName }}</view>
           <view class="text-tip mt-20">{{ item.teacher }}</view>
         </view>
         <view class="btn btn-small" :class="{ 'bg-gray': item.done }" @click="toEvaluate">
           {{ item.done ? '已评教' : '去评教' }}
         </view>
       </view>
     </view>
     <empty v-if="!evaluateList.length" content="暂无评教任务" />
   </view>

    <!-- 通知 -->
    <view v-if="activeTab === 'notify'" class="mt-20">
      <view class="list-item" v-for="item in notifyList" :key="item.id">
        <view class="text-content">{{ item.title }}</view>
        <view class="text-tip mt-20">{{ item.date }}</view>
      </view>
      <empty v-if="!notifyList.length" content="暂无通知" />
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import empty from '@/components/empty.vue'

const tabs = ref([
  { key: 'notice', label: '公告' },
  { key: 'course', label: '选课' },
  { key: 'evaluate', label: '评教' },
  { key: 'notify', label: '通知' }
])
const activeTab = ref('notice')

const noticeList = ref([
  { id: 1, title: '2026春季选课时间通知', date: '2026-04-06', status: 0 },
  { id: 2, title: '期末评教截止提醒', date: '2026-04-05', status: 1 },
  { id: 3, title: '清明节调课公告', date: '2026-04-03', status: 1 }
])

const courseList = ref([
  { id: 1, name: '大学物理', teacher: '张教授', time: '周一 1-2节', credit: 3, selected: true },
  { id: 2, name: '高等数学', teacher: '李教授', time: '周三 3-4节', credit: 4, selected: false },
  { id: 3, name: '大学英语', teacher: '王老师', time: '周五 5-6节', credit: 2, selected: true }
])

const evaluateList = ref([
  { id: 1, courseName: '大学物理', teacher: '张教授', done: false },
  { id: 2, courseName: '高等数学', teacher: '李教授', done: true },
  { id: 3, courseName: '程序设计', teacher: '赵老师', done: false }
])

const notifyList = ref([
  { id: 1, title: '选课系统已开放', date: '2026-04-06' },
  { id: 2, title: '评教将于4月10日截止', date: '2026-04-05' }
])

const toDetail = () => uni.navigateTo({ url: '/pages/educateNotice/noticeDetail' })
const selectCourse = () => uni.navigateTo({ url: '/pages/educateNotice/courseDetail' })
const toEvaluate = () => uni.navigateTo({ url: '/pages/educateNotice/evaluate' })
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
.btn-small {
  width: auto;
  min-width: 120rpx;
}
</style>