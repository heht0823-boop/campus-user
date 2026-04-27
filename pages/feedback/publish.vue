<template>
  <view class="page-container publish-feedback">
    <view class="page-header"><AppHeader title="发布反馈" show-back><template #right><image class="publish-feedback__avatar" src="http://default.png" mode="aspectFill"/></template></AppHeader></view>
    <view class="page-body publish-feedback__body">
      <text class="publish-feedback__title">发布反馈</text><text class="publish-feedback__desc">您的建议是校园不断进化的原动力。请告诉我们您的想法。</text>
      <view class="publish-feedback__field"><text>反馈标题</text><input v-model="form.title" placeholder="简明扼要地描述问题..." /></view>
      <view class="publish-feedback__field"><text>反馈内容</text><textarea v-model="form.content" placeholder="请详细描述您遇到的情况或建议..." /></view>
      <PhotoSlots />
      <text class="publish-feedback__category-title">反馈类别</text>
      <view class="publish-feedback__categories flex-start"><text v-for="item in categories" :key="item" :class="{ 'publish-feedback__cat-active': form.feedbackType===item }" @tap="form.feedbackType=item">{{ item }}</text></view>
      <button class="publish-feedback__button" @tap="submit">立即提交反馈 ▷</button>
    </view>
  </view>
</template>
<script setup>
import { reactive } from "vue";import AppHeader from "@/components/AppHeader.vue";import PhotoSlots from "@/components/PhotoSlots.vue";import { useFeedbackStore } from "@/store/feedback";
const feedbackStore=useFeedbackStore();const categories=["设施报修","校园生活","教学建议","其他"];const form=reactive({title:"",content:"",feedbackType:"设施报修"});
async function submit(){if(!form.title||!form.content){uni.showToast({title:"请填写反馈标题和内容",icon:"none"});return;}try{await feedbackStore.publish({...form,imageList:[]});uni.showToast({title:"提交成功",icon:"none"});uni.navigateBack({delta:1});}catch(e){}}
</script>
<style lang="scss" scoped>
@import "@/styles/variables.scss";
.publish-feedback{min-height:100vh;background:$surface;&__body{padding:$spacing-48 $spacing-40;}&__avatar{width:64rpx;height:64rpx;border-radius:$radius-full;}&__title{display:block;color:$text-primary;font-size:$font-size-3xl-rpx;}&__desc{display:block;margin:$spacing-16 0 $spacing-48;color:$text-secondary;font-size:$font-size-sm-rpx;line-height:1.6;}&__field{margin-bottom:$spacing-36;}&__field text,&__category-title{display:block;margin-bottom:$spacing-14;color:$primary;font-size:$font-size-xs-rpx;}&__field input,&__field textarea{width:100%;padding:0 $spacing-28;border-radius:$radius-lg;background:#d8e2ff;color:$text-primary;font-size:$font-size-sm-rpx;}&__field input{height:96rpx;}&__field textarea{height:300rpx;padding-top:$spacing-28;}&__categories text{margin-right:$spacing-16;padding:$spacing-14 $spacing-24;border-radius:$radius-xl;background:$surface_container_low;color:$text-secondary;font-size:$font-size-xs-rpx;}&__cat-active{background:$primary!important;color:$on_primary!important;box-shadow:$shadow-md;}&__button{height:104rpx;margin-top:$spacing-80;border-radius:$radius-xl;background:linear-gradient(135deg,$primary,$primary_container);color:$on_primary;font-size:$font-size-base-rpx;}}
</style>
