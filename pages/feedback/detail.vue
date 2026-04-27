<template>
  <view class="page-container feedback-detail">
    <view class="page-header"><AppHeader title="反馈详情" show-back><template #right><image class="feedback-detail__avatar" src="http://default.png" mode="aspectFill"/></template></AppHeader></view>
    <view class="page-body feedback-detail__body">
      <StateBlock v-if="feedbackStore.isLoading || feedbackStore.error || !detail" :loading="feedbackStore.isLoading" :error="feedbackStore.error" :empty="!feedbackStore.isLoading && !detail" empty-text="未找到反馈详情" @retry="loadDetail"/>
      <template v-else>
        <view class="feedback-detail__card"><view class="flex-between"><text class="feedback-detail__title">{{detail.title}}</text><text class="feedback-detail__status">{{detail.statusText}}</text></view><text class="feedback-detail__time">{{detail.createTime}}</text><view class="feedback-detail__content">{{detail.content}}</view><image class="feedback-detail__image" src="http://default.png" mode="aspectFill"/></view>
        <text class="feedback-detail__section">官方回复</text>
        <view v-if="detail.handleContent" class="feedback-detail__reply"><view class="flex-start"><image src="http://default.png" mode="aspectFill"/><view><text>{{detail.handleDepartment}}</text><text>CAMPUS INFRASTRUCTURE DEPT.</text></view></view><text>{{detail.handleContent}}</text><view class="feedback-detail__reply-time">回复时间：{{detail.handleTime}}</view></view>
        <view v-if="detail.status === 1" class="feedback-detail__satisfaction"><text>您对本次处理满意吗?</text><view class="flex-center"><button @tap="submit(5)">满意</button><button @tap="submit(3)">一般</button><button @tap="submit(1)">不满</button></view></view>
      </template>
    </view>
  </view>
</template>
<script setup>
import { computed,onMounted } from "vue";import { onLoad } from "@dcloudio/uni-app";import AppHeader from "@/components/AppHeader.vue";import StateBlock from "@/components/StateBlock.vue";import { useFeedbackStore } from "@/store/feedback";
const feedbackStore=useFeedbackStore();let id="";const detail=computed(()=>feedbackStore.detail);async function loadDetail(){try{if(!feedbackStore.setDetail(id)){await feedbackStore.fetchList({page:1,pageSize:50});feedbackStore.setDetail(id);}}catch(e){}}
async function submit(v){try{await feedbackStore.submitSatisfaction(id,v);uni.showToast({title:"感谢评价",icon:"none"});}catch(e){}}
onLoad(o=>{id=o?.id||""});onMounted(loadDetail);
</script>
<style lang="scss" scoped>
@import "@/styles/variables.scss";
.feedback-detail{min-height:100vh;background:$surface;&__body{padding:$spacing-32;}&__avatar{width:64rpx;height:64rpx;border-radius:$radius-full;}&__card,&__reply,&__satisfaction{padding:$spacing-40;border-radius:$radius-2xl;background:$surface_container_lowest;box-shadow:$shadow-ambient;}&__title{flex:1;color:$text-primary;font-size:$font-size-lg-rpx;line-height:1.4;}&__status{padding:$spacing-8 $spacing-20;border-radius:$radius-xl;background:$bg-success;color:$tertiary;font-size:$font-size-xs-rpx;}&__time{display:block;margin-top:$spacing-16;color:$text-secondary;font-size:$font-size-xs-rpx;}&__content{margin-top:$spacing-28;padding:$spacing-28;border-radius:$radius-lg;background:$surface_container_low;color:$text-secondary;font-size:$font-size-base-rpx;line-height:1.8;}&__image{width:100%;height:260rpx;margin-top:$spacing-28;border-radius:$radius-lg;background:$surface_container;}&__section{display:block;margin:$spacing-48 0 $spacing-24;color:$text-primary;font-size:$font-size-base-rpx;}.feedback-detail__reply image{width:72rpx;height:72rpx;margin-right:$spacing-20;border-radius:$radius-full;}.feedback-detail__reply view view text:first-child{display:block;color:$text-primary;font-size:$font-size-sm-rpx;}.feedback-detail__reply view view text:last-child{color:$text-secondary;font-size:$font-size-xs-rpx;}.feedback-detail__reply>text{display:block;margin-top:$spacing-28;color:$text-secondary;font-size:$font-size-base-rpx;line-height:1.8;}&__reply-time{margin-top:$spacing-28;color:$text-secondary;font-size:$font-size-xs-rpx;}&__satisfaction{margin-top:$spacing-40;background:$surface_container_low;text-align:center;}&__satisfaction>text{color:$primary;font-size:$font-size-base-rpx;}.feedback-detail__satisfaction button{width:120rpx;height:64rpx;margin:$spacing-24 $spacing-12 0;border-radius:$radius-full;background:$surface_container_lowest;color:$text-primary;font-size:$font-size-xs-rpx;}}
</style>
