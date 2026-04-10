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
          {{ form.dept || '请选择所属院系' }}
        </text>
        <image src="/static/icons/arrow-down.png" class="icon-arrow"></image>
      </view>

      <!-- 专业选择 -->
      <view class="input flex-between mt-20" @click="openMajorPicker">
        <text :class="form.major ? 'text-content' : 'text-tip'">
          {{ form.major || '请选择所学专业' }}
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
      <button class="btn" @click="handleSubmit">提交认证</button>
    </view>

    <!-- 底部版权文字 -->
    <view class="copyright text-tip">
      JINJIANG COLLEGE ECOSYSTEM
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({
  studentId: '',
  realName: '',
  dept: '',
  major: ''
})

// 模拟院系数据
const deptList = ref([
  '计算机学院', '商学院', '艺术学院', '土木工程学院', '外国语学院'
])

// 模拟专业数据
const majorList = ref([
  '软件工程', '电子商务', '视觉传达', '土木工程', '英语'
])

const openDeptPicker = () => {
  uni.showActionSheet({
    itemList: deptList.value,
    success: (res) => {
      form.value.dept = deptList.value[res.tapIndex]
    }
  })
}

const openMajorPicker = () => {
  uni.showActionSheet({
    itemList: majorList.value,
    success: (res) => {
      form.value.major = majorList.value[res.tapIndex]
    }
  })
}

const handleSubmit = () => {
  if (!form.value.studentId || !form.value.realName || !form.value.dept || !form.value.major) {
    uni.showToast({ title: '请填写完整信息', icon: 'none' })
    return
  }
  
  uni.showLoading({ title: '认证中...' })
  setTimeout(() => {
    uni.hideLoading()
    uni.showToast({ title: '认证成功', icon: 'success' })
    // 跳转至认证成功页
    uni.navigateTo({ url: '/pages/other/verifySuccess' })
  }, 1500)
}
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
@import '@/styles/variables.scss';

.header-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60rpx 40rpx 20rpx;
}

.shield-icon {
  width: 120rpx;
  height: 120rpx;
  background: $main-color;
  border-radius: 50%;
  padding: 20rpx;
  color: #fff;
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
  left: 20rpx;
  right: 20rpx;
}

.copyright {
  text-align: center;
  font-size: $font-tip;
  margin-bottom: 40rpx;
}
</style>