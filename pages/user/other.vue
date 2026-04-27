<template>
  <view class="page-container other-page">
    <view class="page-header"><AppHeader title="主页详情" show-back><template #right><text class="other-page__more">⋯</text></template></AppHeader></view>
    <view class="page-body other-page__body">
      <StateBlock v-if="!detail?.publisherName && !detail?.userId" empty empty-text="暂无可展示的用户信息" />
      <template v-else>
        <image class="other-page__cover" src="http://default.png" mode="aspectFill"/>
        <view class="other-page__profile">
        <image class="other-page__avatar" :src="detail?.publisherAvatar || 'http://default.png'" mode="aspectFill"/>
        <view class="other-page__actions flex-end"><button @tap="goChat">私信</button><button>关注</button></view>
        <text class="other-page__name">{{ detail?.publisherName || detail?.sellerName }}</text>
        <text class="other-page__meta">来自当前业务发布信息</text>
        <view class="other-page__stats flex-between"><view><text>{{ detail ? 1 : 0 }}</text><text>发布动态</text></view><view><text>{{ detail?.likeCount || 0 }}</text><text>获得点赞</text></view></view>
        </view>
        <text class="other-page__section">动态</text>
        <view class="other-page__post"><image :src="detail.image" mode="aspectFill"/><text>{{ detail.title }}</text><text>{{ detail.createTime }}</text></view>
      </template>
    </view>
  </view>
</template>
<script setup>
import { computed } from "vue";import AppHeader from "@/components/AppHeader.vue";import StateBlock from "@/components/StateBlock.vue";import { useBusinessStore } from "@/store/business";
const businessStore=useBusinessStore();const detail=computed(()=>businessStore.detail);function goChat(){if(!detail.value?.userId){uni.showToast({title:"接口数据缺少用户ID",icon:"none"});return;}uni.navigateTo({url:`/pages/chat/index?targetUserId=${detail.value.userId}`});}
</script>
<style lang="scss" scoped>
@import "@/styles/variables.scss";
.other-page{min-height:100vh;background:$surface;&__more{color:$text-primary;font-size:$font-size-xl-rpx;}&__cover{width:100%;height:360rpx;background:$surface_container;}&__body{padding-bottom:$spacing-64;}&__profile{margin:-80rpx $spacing-32 0;padding:$spacing-40;border-radius:$radius-2xl;background:$surface_container_lowest;box-shadow:$shadow-ambient;position:relative;}&__avatar{width:128rpx;height:128rpx;border-radius:$radius-full;box-shadow:0 0 0 8rpx #fff;}&__actions{position:absolute;right:$spacing-40;top:$spacing-48;}.other-page__actions button{width:120rpx;height:64rpx;margin-left:$spacing-16;border-radius:$radius-xl;background:$surface_container_low;color:$primary;font-size:$font-size-sm-rpx;}.other-page__actions button:last-child{background:linear-gradient(135deg,$primary,$primary_container);color:$on_primary;}&__name{display:block;margin-top:$spacing-24;color:$text-primary;font-size:$font-size-2xl-rpx;}&__meta{display:block;margin-top:$spacing-12;color:$text-secondary;font-size:$font-size-sm-rpx;}&__stats{margin-top:$spacing-32;}.other-page__stats view{width:47%;padding:$spacing-28;border-radius:$radius-lg;background:$surface_container_low;text-align:center;}.other-page__stats text:first-child{display:block;color:$text-primary;font-size:$font-size-xl-rpx;}.other-page__stats text:last-child{color:$text-secondary;font-size:$font-size-xs-rpx;}&__section{display:block;margin:$spacing-48 $spacing-32 $spacing-24;color:$text-primary;font-size:$font-size-lg-rpx;}&__post{margin:0 $spacing-32;padding:$spacing-24;border-radius:$radius-xl;background:$surface_container_lowest;}.other-page__post image{width:100%;height:260rpx;border-radius:$radius-lg;}.other-page__post text:nth-child(2){display:block;margin-top:$spacing-16;color:$text-primary;font-size:$font-size-base-rpx;}.other-page__post text:last-child{color:$text-secondary;font-size:$font-size-xs-rpx;}}
</style>
