<template>
  <view class="page-container">
    <!-- 顶部状态卡片 -->
    <view class="card">
      <view class="flex-between">
        <text class="text-title">订单状态</text>
        <text class="tag">{{ orderInfo.status }}</text>
      </view>
      <view class="divider"></view>
      <view class="mt-20">
        <text class="text-main" style="font-size: 40rpx; font-weight: bold;">¥{{ orderInfo.price }}</text>
        <text class="text-desc ml-20">预计酬金</text>
      </view>
    </view>

    <!-- 任务详情卡片 -->
    <view class="card">
      <text class="text-title">任务详情</text>
      <view class="divider mt-20"></view>

      <view class="mt-30">
        <view class="flex-between mb-20">
          <text class="text-desc">服务类型</text>
          <text class="text-content">{{ orderInfo.typeName }}</text>
        </view>
        <view class="flex-between mb-20">
          <text class="text-desc">下单时间</text>
          <text class="text-content">{{ orderInfo.createTime }}</text>
        </view>
        <view class="flex-between mb-20">
          <text class="text-desc">取/送地址</text>
          <text class="text-content" style="text-align:right;flex:1;margin-left:20rpx;">{{ orderInfo.address }}</text>
        </view>
      </view>
    </view>

    <!-- 需求描述卡片 -->
    <view class="card">
      <text class="text-title">需求备注</text>
      <view class="divider mt-20"></view>
      <text class="text-content mt-20">{{ orderInfo.remark || '暂无额外备注' }}</text>
    </view>

    <!-- 发布人信息卡片（预留头像/昵称） -->
    <view class="card">
      <text class="text-title">发布人信息</text>
      <view class="divider mt-20"></view>
      <view class="flex mt-30">
        <image src="/static/avatar/default.png" class="user-avatar"></image>
        <view class="ml-30 flex-1">
          <text class="text-content">{{ orderInfo.nickName }}</text>
          <view class="text-desc mt-10">校园实名认证用户</view>
        </view>
      </view>
    </view>

    <!-- 底部操作按钮区（根据状态显示不同按钮） -->
    <view class="p-30">
      <!-- 待接单 -->
      <view v-if="orderInfo.status === '待接单'" class="btn" @click="acceptOrder">
        立即接单
      </view>
      <!-- 进行中 -->
      <view v-if="orderInfo.status === '进行中'" class="btn" style="background:#666;" @click="finishOrder">
        确认完成
      </view>
      <!-- 已完成/已关闭 无操作按钮 -->
      <view v-if="orderInfo.status === '已完成' || orderInfo.status === '已关闭'" class="btn" style="background:#999;">
        订单已结束
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref} from 'vue'

// 模拟订单详情数据（后期后端/云开发直接替换，视图不动）
const orderInfo = ref({
  id: '',
  typeName: '代取快递',
  price: 5.0,
  status: '待接单', // 待接单 / 进行中 / 已完成 / 已关闭
  createTime: '2026-04-05 16:30',
  address: '学校北门快递站 → 宿舍楼3栋',
  remark: '麻烦轻拿轻放，都是易碎物品，尽快送达',
  nickName: '匿名同学'
})
// 接单操作
const acceptOrder = () => {
  uni.showModal({
    title: '确认接单',
    content: '确定要承接该跑腿任务吗？',
    success: res => {
      if(res.confirm){
        orderInfo.value.status = '进行中'
        uni.showToast({ title: '接单成功' })
        // 后期对接接口更新订单状态
      }
    }
  })
}

// 完成订单
const finishOrder = () => {
  uni.showModal({
    title: '确认完成',
    content: '确定任务已经完成？',
    success: res => {
      if(res.confirm){
        orderInfo.value.status = '已完成'
        uni.showToast({ title: '订单已完成' })
      }
    }
  })
}
</script>

<style lang="scss" scoped>
@import '@/styles/common.scss';
@import '@/styles/variables.scss';

.ml-20{margin-left:$spacing-20;}
.ml-30{margin-left:$spacing-30;}
.mt-10{margin-top:10rpx;}
</style>