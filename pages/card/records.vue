<template>
  <view class="page-container records-page">
    <view class="page-header"><AppHeader title="交易记录" show-back><template #right><text class="records-page__more">...</text></template></AppHeader></view>
    <view class="page-body records-page__body">
      <text class="records-page__title">流水明细</text>
      <view class="records-page__filters flex-start"><text>2023年10月</text><text>全部类别</text></view>
      <StateBlock v-if="cardStore.isLoading || cardStore.error || !cardStore.records.length" :loading="cardStore.isLoading" :error="cardStore.error" :empty="!cardStore.isLoading && !cardStore.records.length" empty-text="暂无交易记录" @retry="loadRecords" />
      <view v-else>
        <view v-for="item in cardStore.records" :key="item.id" class="records-page__item">
          <IconBox class="records-page__icon" :glyph="item.type === 1 ? '+' : '□'" />
          <view><text>{{ item.location || item.typeText }}</text><text>{{ formatTime(item.createTime) }}</text></view>
          <view><text :class="{ 'records-page__income': item.type === 1 }">{{ item.type === 1 ? "+" : "-" }}{{ money(item.amount) }}</text><text>订单 {{ item.orderNo }}</text></view>
        </view>
      </view>
    </view>
    <TabShell active="/pages/education/index" />
  </view>
</template>

<script setup>
import { onMounted } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import IconBox from "@/components/IconBox.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useCardStore } from "@/store/card";
const cardStore = useCardStore();
async function loadRecords(){try{await cardStore.fetchRecords({page:1,pageSize:30});}catch(e){}}
function money(v){return Number(v||0).toFixed(2);}
function formatTime(v){return v ? String(v).slice(5,16).replace("T"," ") : "";}
onMounted(loadRecords);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";
.records-page{min-height:100vh;padding-bottom:160rpx;background:$surface;&__body{padding:$spacing-16 $spacing-32 $spacing-48;}&__more{color:$primary;font-size:$font-size-lg-rpx;}&__title{display:block;color:$text-primary;font-size:$font-size-3xl-rpx;margin-bottom:$spacing-28;}&__filters{margin-bottom:$spacing-48;}&__filters text{margin-right:$spacing-20;padding:$spacing-12 $spacing-24;border-radius:$radius-xl;background:$surface_container_low;color:$text-secondary;font-size:$font-size-sm-rpx;}&__item{display:flex;align-items:center;min-height:120rpx;margin-bottom:$spacing-24;padding:$spacing-24;border-radius:$radius-2xl;background:$surface_container_lowest;box-shadow:$shadow-ambient;}&__icon{width:72rpx;height:72rpx;margin-right:$spacing-24;}&__item view:nth-child(2){flex:1;min-width:0;}&__item view:nth-child(2) text:first-child{display:block;color:$text-primary;font-size:$font-size-base-rpx;}&__item view:nth-child(2) text:last-child,&__item view:last-child text:last-child{color:$text-secondary;font-size:$font-size-xs-rpx;}&__item view:last-child{text-align:right;}&__item view:last-child text:first-child{display:block;color:$text-primary;font-size:$font-size-base-rpx;}&__income{color:$tertiary!important;}}
</style>
