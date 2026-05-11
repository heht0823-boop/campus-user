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

        <VirtualList
          :list="cardStore.records"
          :item-h="80"
          :height="'calc(100vh - 440rpx)'"
          :loading="cardStore.isLoading"
          :total="cardStore.total"
          :page-size="cardStore.size || 20"
          @loadmore="loadMoreRecords"
        >
          <template #default="{ item }">
            <view class="records-page__item">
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
          </template>
        </VirtualList>
      </template>
    </view>
    <TabShell active="/pages/education/index" />
  </view>
</template>

<script setup>
import { computed, onMounted } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import VirtualList from "@/components/VirtualList.vue";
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
    padding: $spacing-24 $spacing-32 $spacing-64;
  }

  &__title {
    display: block;
    color: $text-primary;
    font-size: $font-size-4xl-rpx;
    font-weight: 600;
  }

  &__filters {
    gap: 24rpx;
    margin: 24rpx 0 32rpx;
  }

  &__filter {
    gap: 8rpx;
    padding: 12rpx 24rpx;
    border-radius: 28rpx;
    background: $surface_container_low;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__filter image {
    width: 20rpx;
    height: 20rpx;
  }

  &__summary {
    margin-bottom: 20rpx;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__item {
    display: flex;
    align-items: center;
    padding: 20rpx 0;
    border-bottom: 2rpx solid #f0f2f8;
  }

  &__icon {
    width: 72rpx;
    height: 72rpx;
    border-radius: $radius-xl;
    background: #eef6ff;
    margin-right: 20rpx;
  }

  &__icon image {
    width: 36rpx;
    height: 36rpx;
  }

  &__icon--income {
    background: #f0fdf4;
  }

  &__copy {
    flex: 1;
    min-width: 0;
  }

  &__name {
    display: block;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__time {
    color: $text-secondary;
    font-size: 22rpx;
  }

  &__money {
    text-align: right;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
    font-weight: 600;
  }

  &__money text:last-child {
    display: block;
    color: $text-secondary;
    font-size: 20rpx;
    font-weight: normal;
  }

  &__income {
    color: #16a34a !important;
  }
}
</style>
