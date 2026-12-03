<template>
  <view class="page-container stats-page">
    <view class="page-header">
      <AppHeader title="消费统计" show-back />
    </view>

    <view class="page-body stats-page__body">
      <view class="stats-page__month" @tap="chooseMonth">
        <text>{{ activeMonth }}</text>
        <image src="/static/icons/pay_record_bottom.png" mode="aspectFit" />
      </view>

      <StateBlock
        v-if="cardStore.isLoading || cardStore.error"
        :loading="cardStore.isLoading"
        :error="cardStore.error"
        :empty="false"
        @retry="loadStats"
      />

      <template v-else>
        <view class="stats-page__hero">
          <text>本月总支出（元）</text>
          <text>{{ money(totalExpense) }}</text>
          <view class="stats-page__growth">
            <text>⌁ {{ growthText }}</text>
          </view>
        </view>

        <view class="stats-page__card">
          <view class="stats-page__card-head flex-between">
            <text>支出趋势</text>
            <text>本月每日</text>
          </view>
          <view v-if="hasTrendData" class="stats-page__trend">
            <view
              v-for="(item, index) in trend"
              :key="`${item.date}-${index}`"
              class="stats-page__bar"
              :class="{ 'stats-page__bar--active': index === activeTrendIndex }"
              :style="{ height: `${barHeight(item.amount)}rpx` }"
            >
              <text v-if="index === activeTrendIndex"
                >¥{{ shortMoney(item.amount) }}</text
              >
            </view>
          </view>
          <view v-else class="stats-page__empty-card">
            <text>暂无支出趋势</text>
            <text>所选月份没有消费记录。</text>
          </view>
        </view>

        <view class="stats-page__card">
          <text class="stats-page__section-title">分类占比</text>
          <view v-if="hasBreakdown" class="stats-page__category">
            <view
              class="stats-page__donut flex-center"
              :style="{ background: donutBackground }"
            >
              <view class="stats-page__donut-core flex-col-center">
                <text>主要类别</text>
                <text>{{ mainCategory.name }}</text>
              </view>
            </view>
            <view class="stats-page__legend">
              <view
                v-for="item in categories"
                :key="item.key"
                class="stats-page__legend-row flex-between"
              >
                <view class="flex-start">
                  <text
                    class="stats-page__dot"
                    :style="{ background: item.color }"
                  ></text>
                  <text>{{ item.name }}</text>
                </view>
                <text>{{ item.percent }}%</text>
              </view>
            </view>
          </view>
          <view v-else class="stats-page__empty-card">
            <text>暂无分类占比</text>
            <text>消费数据同步后会按餐饮、购物、娱乐和其他分类展示。</text>
          </view>
        </view>

        <view class="stats-page__section-row flex-between">
          <text>收支明细</text>
          <text @tap="goRecords">全部账单 ›</text>
        </view>

        <view v-if="cardStore.records.length" class="stats-page__records">
          <VirtualList
            :list="cardStore.records"
            :item-h="80"
            :height="'calc(100vh - 780rpx)'"
            :loading="cardStore.isLoading"
            :total="cardStore.total"
            :page-size="cardStore.size || 10" :render-item="renderCard"
            @loadmore="loadMoreRecords" />
        </view>

        <view v-else class="stats-page__empty-list">
          <image src="/static/icons/card_check.png" mode="aspectFit" />
          <text>暂无收支明细</text>
          <text>完成充值或消费后，账单会自动同步到这里。</text>
        </view>
      </template>
    </view>
    <TabShell active="/pages/life/index" />
  </view>
</template>

<script setup>
import { h, computed, onMounted, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import VirtualList from "@/components/VirtualList.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useCardStore } from "@/store/card";

const cardStore = useCardStore();
const now = new Date();
const selectedMonth = ref(`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`);
const trend = computed(() =>
  Array.isArray(cardStore.statsDetail?.trend)
    ? cardStore.statsDetail.trend
    : [],
);
const breakdown = computed(() => cardStore.statsDetail?.breakdown || {});
const totalExpense = computed(() =>
  Number(cardStore.statsDetail?.thisMonthTotal || 0),
);
const hasTrendData = computed(() => trend.value.some((item) => Number(item.amount || 0) > 0));
const percentChange = computed(() =>
  Number(cardStore.statsDetail?.percentChange || 0).toFixed(1),
);
const growthText = computed(() => {
  const value = Number(percentChange.value);
  if (value > 0) return `比上月增加 ${value.toFixed(1)}%`;
  if (value < 0) return `比上月减少 ${Math.abs(value).toFixed(1)}%`;
  return "与上月持平";
});
const activeTrendIndex = computed(() => {
  if (!hasTrendData.value) return -1;
  let index = 0;
  trend.value.forEach((item, current) => {
    if (Number(item.amount || 0) > Number(trend.value[index]?.amount || 0))
      index = current;
  });
  return index;
});
const activeMonth = computed(() => {
  const [year, month] = selectedMonth.value.split("-");
  return `${year}年${Number(month)}月`;
});

const categories = computed(() => [
  {
    key: "eating",
    name: "餐饮",
    percent: percent("eatingPercent"),
    color: "$primary",
  },
  {
    key: "shopping",
    name: "购物",
    percent: percent("shoppingPercent"),
    color: "$success-color",
  },
  {
    key: "entertainment",
    name: "娱乐",
    percent: percent("entertainmentPercent"),
    color: "$accent-pink",
  },
  {
    key: "other",
    name: "其他",
    percent: percent("otherPercent"),
    color: "$text-secondary",
  },
]);
const hasBreakdown = computed(() =>
  categories.value.some((item) => item.percent > 0),
);
const mainCategory = computed(() =>
  categories.value.reduce(
    (max, item) => (item.percent > max.percent ? item : max),
    categories.value[0],
  ),
);
const donutBackground = computed(() => {
  let start = 0;
  const segments = categories.value
    .map((item) => {
      const end = start + item.percent;
      const value = `${item.color} ${start}% ${end}%`;
      start = end;
      return value;
    })
    .join(", ");
  return `conic-gradient(${segments || "$primary-tint 0% 100%"})`;
});

async function loadStats(page = 1, append = false) {
  try {
    const nextPage = Number(page) || 1;
    await cardStore.fetchStats({
      page: nextPage,
      pageSize: cardStore.size || 10,
      month: selectedMonth.value,
      append,
    });
  } catch (error) {}
}

function loadMoreRecords() {
  const nextPage = cardStore.page + 1;
  loadStats(nextPage, true);
}

function chooseMonth() {
  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - index, 1);
    return {
      value: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`,
      label: `${date.getFullYear()}年${date.getMonth() + 1}月`,
    };
  });
  uni.showActionSheet({
    itemList: months.map((item) => item.label),
    success: ({ tapIndex }) => {
      selectedMonth.value = months[tapIndex].value;
      loadStats(1);
    },
  });
}

function percent(key) {
  return Math.max(0, Number(breakdown.value?.[key] || 0));
}

function money(value) {
  return Number(value || 0).toFixed(2);
}

function shortMoney(value) {
  return Number(value || 0).toFixed(0);
}

function barHeight(value) {
  const max = Math.max(
    ...trend.value.map((item) => Number(item.amount || 0)),
    1,
  );
  return Math.max(48, Math.round((Number(value || 0) / max) * 170));
}

function formatTime(value) {
  return value ? String(value).slice(5, 16).replace("T", " ") : "";
}

function goRecords() {
  uni.navigateTo({ url: "/pages/card/records" });
}

function recordIcon(item) {
  if (item.type === 1) return "/static/icons/card_recharge.png";
  const text = String(item.location || "");
  if (text.includes("超市")) return "/static/icons/card_shop.png";
  return "/static/icons/card_eat.png";
}

function typeName(item) {
  if (item.type === 1) return "充值";
  const text = String(item.location || "");
  if (text.includes("超市")) return "购物";
  return "餐饮";
}

function recordTitle(item) {
  return item.location || (item.type === 1 ? "校园卡充值" : "校园卡消费");
}

function renderCard(item) {
  return h('view', { class: 'stats-page__record' }, [
    h('view', { class: 'stats-page__record-icon flex-center' + (item.type === 1 ? ' stats-page__record-icon--income' : '') }, [
      h('image', { src: recordIcon(item), mode: 'aspectFit' })
    ]),
    h('view', { class: 'stats-page__record-copy' }, [
      h('text', { class: 'stats-page__record-title ellipsis' }, recordTitle(item)),
      h('text', { class: 'stats-page__record-time' }, formatTime(item.createTime) + ' \u00b7 \u6821\u56ed\u5361\u652f\u4ed8')
    ]),
    h('view', { class: 'stats-page__record-money' }, [
      h('text', { class: item.type === 1 ? 'stats-page__income' : '' }, (item.type === 1 ? '+' : '-') + money(item.amount)),
      h('text', {}, typeName(item))
    ])
  ])
}
onMounted(loadStats);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.stats-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-48;
  }

  &__export {
    width: 38rpx;
    height: 38rpx;
  }

  &__month {
    display: inline-flex;
    align-items: center;
    height: 64rpx;
    padding: 0 $spacing-24;
    border-radius: $radius-xl;
    background: $surface_container_low;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__month image {
    width: 22rpx;
    height: 22rpx;
    margin-left: $spacing-12;
  }

  &__hero {
    margin-top: $spacing-32;
    padding: $spacing-56 $spacing-64;
    border-radius: $radius-2xl;
    background: $gradient-primary;
    color: $on_primary;
    box-shadow: 0 18rpx 44rpx rgba(47, 107, 255, 0.22);
  }

  &__hero > text {
    display: block;
  }

  &__hero > text:first-child {
    color: rgba(255, 255, 255, 0.75);
    font-size: $font-size-sm-rpx;
  }

  &__hero > text:nth-child(2) {
    margin: $spacing-16 0 $spacing-24;
    font-size: 72rpx;
    line-height: 1.05;
  }

  &__growth {
    display: inline-flex;
    padding: $spacing-8 $spacing-24;
    border-radius: $radius-xl;
    background: rgba(255, 255, 255, 0.14);
    color: rgba(255, 255, 255, 0.86);
    font-size: $font-size-xs-rpx;
  }

  &__card {
    margin-top: $spacing-40;
    padding: $spacing-40;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 18rpx 44rpx rgba(16, 42, 86, 0.08);
  }

  &__card-head text:first-child,
  &__section-title {
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__card-head text:last-child {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__trend {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    height: 240rpx;
    margin-top: $spacing-32;
    padding: 0 $spacing-16;
  }

  &__bar {
    position: relative;
    width: 56rpx;
    border-radius: $radius-sm $radius-sm 0 0;
    background: $primary-tint;
  }

  &__bar:nth-child(2n) {
    background: $primary-tint;
  }

  &__bar--active {
    background: $primary !important;
  }

  &__bar text {
    position: absolute;
    left: 50%;
    top: -44rpx;
    transform: translateX(-50%);
    padding: $spacing-4 $spacing-12;
    border-radius: $radius-md;
    background: $primary;
    color: $on_primary;
    font-size: 20rpx;
  }

  &__category {
    display: flex;
    align-items: center;
    margin-top: $spacing-40;
  }

  &__donut {
    flex-shrink: 0;
    width: 224rpx;
    height: 224rpx;
    margin-right: $spacing-48;
    border-radius: $radius-full;
  }

  &__donut-core {
    width: 138rpx;
    height: 138rpx;
    border-radius: $radius-full;
    background: $surface_container_lowest;
  }

  &__donut-core text:first-child {
    color: $text-secondary;
    font-size: 20rpx;
  }

  &__donut-core text:last-child {
    margin-top: $spacing-4;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
    font-weight: $font-weight-medium;
  }

  &__legend {
    flex: 1;
    min-width: 0;
  }

  &__legend-row {
    margin-bottom: $spacing-18;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__dot {
    width: 14rpx;
    height: 14rpx;
    margin-right: $spacing-16;
    border-radius: $radius-full;
  }

  &__empty-card,
  &__empty-list {
    padding: $spacing-48 $spacing-32;
    border-radius: $radius-xl;
    background: $surface_container_low;
    text-align: center;
  }

  &__empty-card {
    margin-top: $spacing-32;
  }

  &__empty-card text,
  &__empty-list text {
    display: block;
  }

  &__empty-card text:first-child,
  &__empty-list text:first-of-type {
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__empty-card text:last-child,
  &__empty-list text:last-child {
    margin-top: $spacing-12;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.6;
  }

  &__section-row {
    margin: $spacing-48 0 $spacing-24;
  }

  &__section-row text:first-child {
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__section-row text:last-child {
    color: $primary;
    font-size: $font-size-sm-rpx;
  }

  &__record {
    display: flex;
    align-items: center;
    min-height: 132rpx;
    margin-bottom: $spacing-24;
    padding: $spacing-24 $spacing-32;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 12rpx 36rpx rgba(16, 42, 86, 0.08);
  }

  &__record-icon {
    flex-shrink: 0;
    width: 72rpx;
    height: 72rpx;
    margin-right: $spacing-24;
    border-radius: $radius-lg;
    background: #e6f1f5;
  }

  &__record-icon--income {
    background: $tertiary_container;
  }

  &__record-icon image {
    width: 42rpx;
    height: 42rpx;
  }

  &__record-copy {
    flex: 1;
    min-width: 0;
    margin-right: $spacing-20;
  }

  &__record-title,
  &__record-time {
    display: block;
  }

  &__record-title {
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__record-time {
    margin-top: $spacing-6;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__record-money {
    flex-shrink: 0;
    text-align: right;
  }

  &__record-money text:first-child {
    display: block;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__record-money text:last-child {
    display: block;
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__income {
    color: $tertiary !important;
  }

  &__empty-list {
    margin-top: $spacing-24;
  }

  &__empty-list image {
    width: 80rpx;
    height: 80rpx;
    margin-bottom: $spacing-20;
  }
}
</style>
