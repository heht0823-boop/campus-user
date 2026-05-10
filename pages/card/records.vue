<template>
  <view class="page-container records-page">
    <view class="page-header">
      <AppHeader title="交易记录" show-back />
    </view>

    <view class="page-body records-page__body">
      <text class="records-page__title">流水明细</text>
      <view class="records-page__filters flex-start">
        <view class="records-page__filter flex-start">
          <text>{{ activeMonth }}</text>
          <image src="/static/icons/pay_record_bottom.png" mode="aspectFit" />
        </view>
        <view class="records-page__filter flex-start">
          <text>全部类别</text>
          <image src="/static/icons/pay_record_category.png" mode="aspectFit" />
        </view>
      </view>

      <StateBlock
        v-if="
          cardStore.isLoading || cardStore.error || !cardStore.records.length
        "
        :loading="cardStore.isLoading"
        :error="cardStore.error"
        :empty="!cardStore.isLoading && !cardStore.records.length"
        empty-text="暂无交易记录"
        @retry="loadRecords"
      />

      <template v-else>
        <view class="records-page__summary flex-between">
          <text>本月</text>
          <text
            >支出 ¥{{ money(expenseTotal) }} / 收入 ¥{{
              money(incomeTotal)
            }}</text
          >
        </view>

        <view class="records-page__list">
          <view
            v-for="item in cardStore.records"
            :key="item.id"
            class="records-page__item"
          >
            <view
              class="records-page__icon flex-center"
              :class="{ 'records-page__icon--income': item.type === 1 }"
            >
              <image :src="recordIcon(item)" mode="aspectFit" />
            </view>
            <view class="records-page__copy">
              <text class="records-page__name ellipsis">{{
                recordTitle(item)
              }}</text>
              <text class="records-page__time">{{
                formatTime(item.createTime)
              }}</text>
            </view>
            <view class="records-page__money">
              <text :class="{ 'records-page__income': item.type === 1 }">
                {{ item.type === 1 ? "+" : "-" }}{{ money(item.amount) }}
              </text>
              <text>{{ item.orderNo || "校园卡" }}</text>
            </view>
          </view>
        </view>

        <view class="records-page__end">
          <LoadMore
            :loading="cardStore.isLoading"
            :has-more="cardStore.records.length < cardStore.total"
            :total="cardStore.total"
            :current-length="cardStore.records.length"
            @loadmore="loadMoreRecords"
          />
        </view>
      </template>
    </view>
    <TabShell active="/pages/education/index" />
  </view>
</template>

<script setup>
import { computed, onMounted } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import LoadMore from "@/components/LoadMore.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useCardStore } from "@/store/card";

const cardStore = useCardStore();
const activeMonth = computed(() => {
  const first = cardStore.records[0]?.createTime;
  if (!first) return "本月";
  const value = String(first).slice(0, 7).replace("-", "年");
  return `${value}月`;
});
const incomeTotal = computed(() =>
  cardStore.records
    .filter((item) => item.type === 1)
    .reduce((sum, item) => sum + Number(item.amount || 0), 0),
);
const expenseTotal = computed(() =>
  cardStore.records
    .filter((item) => item.type !== 1)
    .reduce((sum, item) => sum + Number(item.amount || 0), 0),
);

async function loadRecords(page = 1) {
  try {
    await cardStore.fetchRecords({ page, pageSize: cardStore.size || 20 });
  } catch (error) {}
}

function loadMoreRecords() {
  const nextPage = cardStore.page + 1;
  cardStore.fetchRecords({ page: nextPage, pageSize: cardStore.size || 20 });
}

function money(value) {
  return Number(value || 0).toFixed(2);
}

function formatTime(value) {
  return value ? String(value).slice(5, 16).replace("T", " ") : "";
}

function recordIcon(item) {
  if (item.type === 1) return "/static/icons/card_eat.png";
  const text = String(item.location || "");
  if (text.includes("超市")) return "/static/icons/card_shop.png";
  return "/static/icons/card_eat.png";
}

function recordTitle(item) {
  return item.location || (item.type === 1 ? "校园卡充值" : "校园卡消费");
}

onMounted(loadRecords);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.records-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: $spacing-32 $spacing-32 $spacing-48;
  }

  &__title {
    display: block;
    margin-bottom: $spacing-24;
    color: $text-primary;
    font-size: $font-size-3xl-rpx;
    line-height: 1.1;
  }

  &__filters {
    margin-bottom: $spacing-48;
  }

  &__filter {
    height: 64rpx;
    margin-right: $spacing-20;
    padding: 0 $spacing-24;
    border-radius: $radius-xl;
    background: $surface_container_low;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__filter image {
    width: 22rpx;
    height: 22rpx;
    margin-left: $spacing-10;
  }

  &__summary {
    margin-bottom: $spacing-24;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__item {
    display: flex;
    align-items: center;
    min-height: 132rpx;
    margin-bottom: $spacing-24;
    padding: $spacing-24 $spacing-32;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 12rpx 36rpx rgba(42, 78, 148, 0.08);
  }

  &__icon {
    flex-shrink: 0;
    width: 72rpx;
    height: 72rpx;
    margin-right: $spacing-24;
    border-radius: $radius-lg;
    background: #e6f1f5;
  }

  &__icon--income {
    background: #d4f8c9;
  }

  &__icon image {
    width: 42rpx;
    height: 42rpx;
  }

  &__copy {
    flex: 1;
    min-width: 0;
    margin-right: $spacing-20;
  }

  &__name,
  &__time {
    display: block;
  }

  &__name {
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__time {
    margin-top: $spacing-6;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__money {
    flex-shrink: 0;
    text-align: right;
  }

  &__money text:first-child {
    display: block;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__money text:last-child {
    display: block;
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__income {
    color: $tertiary !important;
  }

  &__end {
    padding: $spacing-56 0 $spacing-24;
    text-align: center;
  }

  &__end view {
    width: 64rpx;
    height: 6rpx;
    margin: 0 auto $spacing-20;
    border-radius: $radius-sm;
    background: $surface_container_high;
  }

  &__end text {
    color: $text-placeholder;
    font-size: $font-size-xs-rpx;
  }
}
</style>
