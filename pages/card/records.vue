<template>
  <view class="page-container records-page">
    <view class="page-header">
      <AppHeader title="交易记录" show-back />
    </view>

    <view class="page-body records-page__body">
      <view class="records-page__filters flex-start">
        <view class="records-page__filter flex-start" @tap="chooseMonth">
          <text>{{ activeMonth }}</text>
          <image src="/static/icons/pay_record_bottom.png" mode="aspectFit" />
        </view>
        <view class="records-page__filter flex-start" @tap="chooseCategory">
          <text>{{ categoryLabel }}</text>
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
          :page-size="cardStore.size || 20" :render-item="renderCard"
          @loadmore="loadMoreRecords" />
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
const selectedCategory = ref("all");
const categories = [
  { label: "全部类别", value: "all" },
  { label: "收入", value: "income" },
  { label: "全部支出", value: "expense" },
  { label: "餐饮", value: "eating" },
  { label: "购物", value: "shopping" },
  { label: "娱乐", value: "entertainment" },
];
const activeMonth = computed(() => {
  const value = selectedMonth.value.replace("-", "年");
  return `${value}月`;
});
const categoryLabel = computed(() => categories.find((item) => item.value === selectedCategory.value)?.label || "全部类别");
const incomeTotal = computed(() => Number(cardStore.billSummary?.incomeTotal || 0));
const expenseTotal = computed(() => Number(cardStore.billSummary?.expenseTotal || 0));

async function loadRecords(page = 1, append = false) {
  try {
    await cardStore.fetchRecords({
      page,
      pageSize: cardStore.size || 20,
      month: selectedMonth.value,
      category: selectedCategory.value,
      append,
    });
  } catch (error) {}
}

function loadMoreRecords() {
  const nextPage = cardStore.page + 1;
  loadRecords(nextPage, true);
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
      loadRecords(1);
    },
  });
}

function chooseCategory() {
  uni.showActionSheet({
    itemList: categories.map((item) => item.label),
    success: ({ tapIndex }) => {
      selectedCategory.value = categories[tapIndex].value;
      loadRecords(1);
    },
  });
}

function money(value) {
  return Number(value || 0).toFixed(2);
}

function formatTime(value) {
  return value ? String(value).slice(5, 16).replace("T", " ") : "";
}

function recordIcon(item) {
  if (item.type === 1) return "/static/icons/card_recharge.png";
  const text = String(item.location || "");
  if (text.includes("超市")) return "/static/icons/card_shop.png";
  if (text.includes("食堂") || text.includes("餐饮")) return "/static/icons/card_eat.png";
  return "/static/icons/card_pay.png";
}

function recordTitle(item) {
  const orderNo = String(item.orderNo || "");
  if (orderNo.startsWith("ADMIN-REFUND") || orderNo.startsWith("REFUND")) return "订单退款";
  if (
    orderNo.startsWith("ADMIN-SETTLE") ||
    orderNo.startsWith("SETTLE") ||
    orderNo.startsWith("INCOME")
  ) {
    return "订单结算";
  }
  if (orderNo.startsWith("RECHARGE")) return "校园卡充值";
  if (orderNo.startsWith("PAYCODE")) return item.location || "校园商户";
  if (orderNo.startsWith("PAY-")) return "订单支付";
  if (orderNo.startsWith("ADMIN")) return "余额调整";
  return item.location || (item.type === 1 ? "校园卡收入" : "校园卡消费");
}

function renderCard(item) {
  return h('view', { class: 'records-page__item' }, [
    h('view', { class: 'records-page__icon flex-center' + (item.type === 1 ? ' records-page__icon--income' : '') }, [
      h('image', { src: recordIcon(item), mode: 'aspectFit' })
    ]),
    h('view', { class: 'records-page__copy' }, [
      h('text', { class: 'records-page__name ellipsis' }, recordTitle(item)),
      h('text', { class: 'records-page__time' }, formatTime(item.createTime))
    ]),
    h('view', { class: 'records-page__money' }, [
      h('text', { class: item.type === 1 ? 'records-page__income' : '' }, (item.type === 1 ? '+' : '-') + money(item.amount)),
      h('text', {}, item.orderNo || '校园卡')
    ])
  ])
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
