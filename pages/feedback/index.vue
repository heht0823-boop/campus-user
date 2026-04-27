<template>
  <view class="page-container feedback-page">
    <view class="page-header"><AppHeader title="反馈列表" show-back><template #right><image class="feedback-page__avatar" src="http://default.png" mode="aspectFill"/></template></AppHeader></view>
    <view class="page-body feedback-page__body">
      <view class="feedback-page__seg flex-between"><text class="feedback-page__active">全部反馈</text><text>我的反馈</text></view>
      <StateBlock v-if="feedbackStore.isLoading || feedbackStore.error || !feedbackStore.list.length" :loading="feedbackStore.isLoading" :error="feedbackStore.error" :empty="!feedbackStore.isLoading && !feedbackStore.list.length" empty-text="暂无反馈" @retry="loadList"/>
      <view v-else>
        <view v-for="item in feedbackStore.list" :key="item.id" class="feedback-page__card" @tap="openDetail(item)">
          <view class="flex-between"><text class="feedback-page__status">{{ item.statusText }}</text><text class="feedback-page__time">{{ formatDate(item.createTime) }}</text></view>
          <text class="feedback-page__title">{{ item.title }}</text>
          <text class="feedback-page__content ellipsis-3">{{ item.content }}</text>
          <view v-if="item.handleContent" class="feedback-page__reply">后勤部：{{ item.handleContent }}</view>
        </view>
      </view>
      <button class="feedback-page__button" @tap="goPublish">提交新反馈</button>
    </view>
    <TabShell active="/pages/mine/index"/>
  </view>
</template>
<script setup>
import { onMounted } from "vue";import AppHeader from "@/components/AppHeader.vue";import StateBlock from "@/components/StateBlock.vue";import TabShell from "@/components/TabShell.vue";import { useFeedbackStore } from "@/store/feedback";
const feedbackStore=useFeedbackStore();async function loadList(){try{await feedbackStore.fetchList({page:1,pageSize:20});}catch(e){}}
function openDetail(item){feedbackStore.detail=item;uni.navigateTo({url:`/pages/feedback/detail?id=${item.id}`});} function goPublish(){uni.navigateTo({url:"/pages/feedback/publish"});} function formatDate(v){return v?String(v).slice(0,10):""}
onMounted(loadList);
</script>
<style lang="scss" scoped>
@import "@/styles/variables.scss";
.feedback-page{min-height:100vh;padding-bottom:160rpx;background:$surface;&__body{padding:$spacing-24 $spacing-40;}&__avatar{width:64rpx;height:64rpx;border-radius:$radius-full;}&__seg{height:96rpx;margin-bottom:$spacing-32;padding:$spacing-10;border-radius:$radius-xl;background:$surface_container_low;}&__seg text{width:50%;height:76rpx;border-radius:$radius-lg;text-align:center;line-height:76rpx;color:$text-secondary;font-size:$font-size-sm-rpx;}&__active{background:$surface_container_lowest;color:$primary!important;}&__card{margin-bottom:$spacing-32;padding:$spacing-40;border-radius:$radius-2xl;background:$surface_container_lowest;box-shadow:$shadow-ambient;}&__status{padding:$spacing-8 $spacing-20;border-radius:$radius-xl;background:$bg-success;color:$tertiary;font-size:$font-size-xs-rpx;}&__time{color:$text-secondary;font-size:$font-size-xs-rpx;}&__title{display:block;margin-top:$spacing-28;color:$text-primary;font-size:$font-size-lg-rpx;}&__content{display:block;margin-top:$spacing-16;color:$text-secondary;font-size:$font-size-sm-rpx;line-height:1.6;}&__reply{margin-top:$spacing-24;padding:$spacing-20;border-radius:$radius-lg;background:$surface_container_low;color:$primary;font-size:$font-size-xs-rpx;}&__button{position:fixed;left:$spacing-40;right:$spacing-40;bottom:150rpx;height:96rpx;border-radius:$radius-xl;background:linear-gradient(135deg,$primary,$primary_container);color:$on_primary;font-size:$font-size-base-rpx;}}
</style>
