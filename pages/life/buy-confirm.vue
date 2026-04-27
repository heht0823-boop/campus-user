<template>
  <view class="page-container buy-page">
    <view class="page-header"><AppHeader title="确认购买" show-back><template #right><image class="buy-page__avatar" src="http://default.png" mode="aspectFill"/></template></AppHeader></view>
    <view class="page-body buy-page__body">
      <StateBlock v-if="!detail" empty empty-text="未找到商品信息" @retry="loadDetail"/>
      <template v-else>
        <text class="buy-page__title">核对订单信息</text><text class="buy-page__desc">请在支付前确认商品详情及联系方式</text>
        <view class="buy-page__product"><image :src="detail.image" mode="aspectFill"/><view><text>{{detail.title}}</text><text>{{detail.location}}</text><text>¥ {{money(detail.price)}}</text></view></view>
        <text class="buy-page__section">收货及联系信息</text><input v-model="contactName" placeholder="请输入姓名"/><input v-model="contactPhone" placeholder="1xx xxxx xxxx"/><textarea v-model="address" placeholder="请填写校区、楼栋或约定见面位置"/>
        <view class="buy-page__safe">校园安全保障：交易前请核实对方身份，建议在校园公共场所进行线下交易。</view>
        <view class="buy-page__footer"><view><text>待支付金额</text><text>¥ {{money(detail.price)}}</text></view><button @tap="showNoApi">立即确认购买</button></view>
      </template>
    </view>
  </view>
</template>
<script setup>
import { computed,onMounted,ref } from "vue";import { onLoad } from "@dcloudio/uni-app";import AppHeader from "@/components/AppHeader.vue";import StateBlock from "@/components/StateBlock.vue";import { useBusinessStore } from "@/store/business";
const businessStore=useBusinessStore();let id="";const detail=computed(()=>businessStore.detail);const contactName=ref("");const contactPhone=ref("");const address=ref("");
async function loadDetail(){if(!businessStore.setDetail(id,"second")){await businessStore.fetchSecondHandList({page:1,pageSize:50});businessStore.setDetail(id,"second");}}
function money(v){return Number(v||0).toFixed(2)} function showNoApi(){uni.showToast({title:"接口文档未提供二手下单接口",icon:"none"});}
onLoad(o=>{id=o?.id||""});onMounted(loadDetail);
</script>
<style lang="scss" scoped>
@import "@/styles/variables.scss";
.buy-page{min-height:100vh;background:$surface;&__body{padding:$spacing-40;padding-bottom:180rpx;}&__avatar{width:64rpx;height:64rpx;border-radius:$radius-full;}&__title{display:block;color:$text-primary;font-size:$font-size-3xl-rpx;}&__desc{display:block;margin:$spacing-16 0 $spacing-40;color:$text-secondary;font-size:$font-size-sm-rpx;}&__product{display:flex;padding:$spacing-40;border-radius:$radius-2xl;background:$surface_container_lowest;box-shadow:$shadow-ambient;}.buy-page__product image{width:160rpx;height:160rpx;margin-right:$spacing-32;border-radius:$radius-lg;}.buy-page__product view text{display:block;}.buy-page__product view text:first-child{color:$text-primary;font-size:$font-size-lg-rpx;}.buy-page__product view text:nth-child(2){margin:$spacing-12 0;color:$text-secondary;font-size:$font-size-xs-rpx;}.buy-page__product view text:last-child{color:$primary;font-size:$font-size-xl-rpx;}&__section{display:block;margin:$spacing-48 0 $spacing-24;color:$text-primary;font-size:$font-size-base-rpx;}input,textarea{width:100%;margin-bottom:$spacing-24;padding:0 $spacing-28;border-radius:$radius-lg;background:#d8e2ff;color:$text-primary;font-size:$font-size-sm-rpx;}input{height:104rpx;}textarea{height:180rpx;padding-top:$spacing-28;}&__safe{margin-top:$spacing-24;padding:$spacing-28;border-radius:$radius-lg;background:$bg-success;color:$tertiary;font-size:$font-size-xs-rpx;line-height:1.6;}&__footer{position:fixed;left:0;right:0;bottom:0;padding:$spacing-28 $spacing-40;background:$surface_container_lowest;box-shadow:$shadow-lg;}.buy-page__footer text:first-child{display:block;color:$text-secondary;font-size:$font-size-xs-rpx;}.buy-page__footer text:last-child{color:$text-primary;font-size:$font-size-2xl-rpx;}.buy-page__footer button{height:96rpx;margin-top:$spacing-24;border-radius:$radius-xl;background:linear-gradient(135deg,$primary,$primary_container);color:$on_primary;font-size:$font-size-base-rpx;}}
</style>
