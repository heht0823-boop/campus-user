<template>
  <view class="page-container stats-page">
    <view class="page-header"><AppHeader title="消费统计" show-back><template #right><text class="stats-page__share">⇧</text></template></AppHeader></view>
    <view class="page-body stats-page__body">
      <StateBlock v-if="cardStore.isLoading || cardStore.error || !cardStore.statsDetail" :loading="cardStore.isLoading" :error="cardStore.error" :empty="!cardStore.isLoading && !cardStore.statsDetail" empty-text="暂无消费统计" @retry="loadStats" />
      <template v-else>
        <view class="stats-page__hero"><text>本月总支出（元）</text><text>{{ money(cardStore.statsDetail.thisMonthTotal) }}</text><text>比上月增加 {{ cardStore.statsDetail.percentChange || 0 }}%</text></view>
        <view class="stats-page__card"><view class="flex-between"><text>支出趋势</text><text>最近30天</text></view><view class="stats-page__bars flex-end"><view v-for="item in trend" :key="item.date" :style="{height: `${barHeight(item.amount)}rpx`}"></view></view></view>
        <view class="stats-page__card"><text class="stats-page__section">分类占比</text><view class="stats-page__legend"><text>餐饮 {{ breakdown.eatingPercent || 0 }}%</text><text>购物 {{ breakdown.shoppingPercent || 0 }}%</text><text>娱乐 {{ breakdown.entertainmentPercent || 0 }}%</text><text>其他 {{ breakdown.otherPercent || 0 }}%</text></view></view>
        <view class="stats-page__section-row flex-between"><text>收支明细</text><text @tap="goRecords">全部账单 ›</text></view>
        <view v-for="item in cardStore.records" :key="item.id" class="stats-page__record"><IconBox class="stats-page__icon" :glyph="item.type===1?'+':'□'"/><view><text>{{item.location || item.typeText}}</text><text>{{formatTime(item.createTime)}}</text></view><text>{{item.type===1?'+':'-'}}{{money(item.amount)}}</text></view>
      </template>
    </view>
    <TabShell active="/pages/education/index" />
  </view>
</template>
<script setup>
import { computed, onMounted } from "vue";import AppHeader from "@/components/AppHeader.vue";import IconBox from "@/components/IconBox.vue";import StateBlock from "@/components/StateBlock.vue";import TabShell from "@/components/TabShell.vue";import { useCardStore } from "@/store/card";
const cardStore=useCardStore();const trend=computed(()=>cardStore.statsDetail?.trend||[]);const breakdown=computed(()=>cardStore.statsDetail?.breakdown||{});
async function loadStats(){try{await cardStore.fetchStats({page:1,pageSize:10});}catch(e){}}
function money(v){return Number(v||0).toFixed(2)} function barHeight(v){return Math.max(40, Math.min(180, Number(v||0)*3));} function formatTime(v){return v?String(v).slice(5,16).replace("T"," "):""} function goRecords(){uni.navigateTo({url:"/pages/card/records"})}
onMounted(loadStats);
</script>
<style lang="scss" scoped>
@import "@/styles/variables.scss";
.stats-page{min-height:100vh;padding-bottom:160rpx;background:$surface;&__body{padding:$spacing-16 $spacing-32 $spacing-48;}&__share{color:$primary;font-size:$font-size-xl-rpx;}&__hero{padding:$spacing-48;border-radius:$radius-2xl;background:linear-gradient(135deg,$primary,$primary_container);color:$on_primary;}&__hero text{display:block;}&__hero text:first-child,&__hero text:last-child{opacity:.75;font-size:$font-size-sm-rpx;}&__hero text:nth-child(2){margin:$spacing-16 0;font-size:$font-size-5xl-rpx;}&__card{margin-top:$spacing-40;padding:$spacing-40;border-radius:$radius-2xl;background:$surface_container_lowest;box-shadow:$shadow-ambient;}&__card text:first-child,&__section{color:$text-primary;font-size:$font-size-lg-rpx;}&__card text:last-child{color:$text-secondary;font-size:$font-size-sm-rpx;}&__bars{height:220rpx;margin-top:$spacing-32;align-items:flex-end;}&__bars view{width:52rpx;margin-right:$spacing-16;border-radius:$radius-sm $radius-sm 0 0;background:$surface_container_high;}&__bars view:nth-child(4){background:$primary;}&__legend{margin-top:$spacing-28;display:flex;flex-direction:column;}&__legend text{margin-bottom:$spacing-12;color:$text-secondary;font-size:$font-size-sm-rpx;}&__section-row{margin:$spacing-48 0 $spacing-24;}&__section-row text:first-child{color:$text-primary;font-size:$font-size-lg-rpx;}.stats-page__section-row text:last-child{color:$primary;font-size:$font-size-sm-rpx;}&__record{display:flex;align-items:center;margin-bottom:$spacing-20;padding:$spacing-24;border-radius:$radius-xl;background:$surface_container_lowest;}&__icon{width:72rpx;height:72rpx;margin-right:$spacing-24;}&__record view{flex:1;}.stats-page__record view text:first-child{display:block;color:$text-primary;font-size:$font-size-sm-rpx;}.stats-page__record view text:last-child{color:$text-secondary;font-size:$font-size-xs-rpx;}&__record>text{color:$text-primary;font-size:$font-size-base-rpx;}}
</style>
