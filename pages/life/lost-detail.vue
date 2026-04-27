<template>
  <view class="page-container lost-detail">
    <view class="page-header"><AppHeader title="失物招领详情" show-back><template #right><image class="lost-detail__avatar" src="http://default.png" mode="aspectFill"/></template></AppHeader></view>
    <view class="page-body lost-detail__body">
      <StateBlock v-if="businessStore.isLoading || businessStore.error || !detail" :loading="businessStore.isLoading" :error="businessStore.error" :empty="!businessStore.isLoading && !detail" empty-text="未找到失物详情" @retry="loadDetail"/>
      <template v-else>
        <view class="lost-detail__cover-wrap"><image class="lost-detail__cover" :src="detail.image" mode="aspectFill"/><text>{{detail.status===1?'寻找中':'已处理'}}</text></view>
        <view class="lost-detail__main"><text class="lost-detail__title">{{ detail.title }}</text><view class="lost-detail__meta"><text>遗失/拾取时间</text><text>{{ detail.eventTime || detail.createTime }}</text></view><view class="lost-detail__meta"><text>遗失/拾取地点</text><text>{{ detail.location }}</text></view><view class="lost-detail__meta"><text>物品类型/名称</text><text>{{ detail.name || detail.title }}</text></view></view>
        <view class="lost-detail__desc"><text>详细描述</text><text>{{ detail.description || detail.remark }}</text></view>
        <view v-if="detail.publisherName || detail.userId" class="lost-detail__publisher"><image :src="detail.publisherAvatar" mode="aspectFill"/><view><text>{{ detail.publisherName }}</text><text v-if="detail.userId">发布人</text></view></view>
        <view v-if="detail.comments.length"><text class="lost-detail__section">评论互动 ({{detail.comments.length}})</text><view v-for="item in detail.comments" :key="item.id" class="lost-detail__comment">{{item.userName}}：{{item.content}}</view></view>
        <button class="lost-detail__contact" @tap="goChat">联系发布者</button>
      </template>
    </view>
  </view>
</template>
<script setup>
import { computed,onMounted } from "vue";import { onLoad } from "@dcloudio/uni-app";import AppHeader from "@/components/AppHeader.vue";import StateBlock from "@/components/StateBlock.vue";import { useBusinessStore } from "@/store/business";
const businessStore=useBusinessStore();let id="";const detail=computed(()=>businessStore.detail);async function loadDetail(){try{if(!businessStore.setDetail(id,"lost")){await businessStore.fetchList({moduleType:"lost",page:1,pageSize:50});businessStore.setDetail(id,"lost");}}catch(e){}}
function goChat(){if(!detail.value.userId){uni.showToast({title:"接口数据缺少发布者ID",icon:"none"});return;}uni.navigateTo({url:`/pages/chat/index?targetUserId=${detail.value.userId}`});}
onLoad(o=>{id=o?.id||""});onMounted(loadDetail);
</script>
<style lang="scss" scoped>
@import "@/styles/variables.scss";
.lost-detail{min-height:100vh;background:$surface;&__body{padding:$spacing-32;padding-bottom:150rpx;}&__avatar{width:64rpx;height:64rpx;border-radius:$radius-full;}&__cover-wrap{position:relative;}.lost-detail__cover{width:100%;height:500rpx;border-radius:$radius-2xl;background:$surface_container;}.lost-detail__cover-wrap text{position:absolute;left:$spacing-32;top:$spacing-32;padding:$spacing-10 $spacing-24;border-radius:$radius-xl;background:$tertiary_container;color:$tertiary;font-size:$font-size-xs-rpx;}&__main,&__desc,&__publisher{margin-top:$spacing-32;padding:$spacing-40;border-radius:$radius-2xl;background:$surface_container_lowest;box-shadow:$shadow-ambient;}&__title{display:block;color:$text-primary;font-size:$font-size-2xl-rpx;line-height:1.3;}&__meta{margin-top:$spacing-24;padding:$spacing-24;border-radius:$radius-lg;background:$surface_container_low;}.lost-detail__meta text:first-child{display:block;color:$text-secondary;font-size:$font-size-xs-rpx;}.lost-detail__meta text:last-child{display:block;margin-top:$spacing-8;color:$text-primary;font-size:$font-size-sm-rpx;}&__desc text:first-child{display:block;margin-bottom:$spacing-24;color:$text-primary;font-size:$font-size-lg-rpx;}.lost-detail__desc text:last-child{color:$text-secondary;font-size:$font-size-base-rpx;line-height:1.8;}&__publisher{display:flex;align-items:center;}.lost-detail__publisher image{width:80rpx;height:80rpx;margin-right:$spacing-24;border-radius:$radius-lg;}.lost-detail__publisher view text:first-child{display:block;color:$text-primary;font-size:$font-size-base-rpx;}.lost-detail__publisher view text:last-child{color:$tertiary;font-size:$font-size-xs-rpx;}&__section{display:block;margin:$spacing-40 0 $spacing-20;color:$text-primary;font-size:$font-size-lg-rpx;}&__comment{margin-bottom:$spacing-20;padding:$spacing-24;border-radius:$radius-xl;background:$surface_container_lowest;color:$text-secondary;font-size:$font-size-sm-rpx;}&__contact{position:fixed;left:$spacing-32;right:$spacing-32;bottom:$spacing-32;height:96rpx;border-radius:$radius-xl;background:linear-gradient(135deg,$primary,$primary_container);color:$on_primary;font-size:$font-size-base-rpx;}}
</style>
