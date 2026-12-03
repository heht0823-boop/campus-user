import { defineStore } from "pinia";
import { beginLoading, endLoading } from "@/utils/loadingCounter";
import { ref } from "vue";
import {
  getCardInfo,
  getCardPayCode,
  getCardRecords,
  getConsumptionStats,
  cancelCardLoss,
  rechargeCard,
  reportCardLoss,
} from "@/apis/card";

function mapRecord(item = {}) {
  return {
    id: item.id,
    amount: item.amount,
    type: item.type,
    location: item.location || "",
    orderNo: item.orderNo || "",
    createTime: item.createTime || "",
  };
}

export const useCardStore = defineStore("card", () => {
  const card = ref(null);
  const payCode = ref(null);
  const consumptionStats = ref(null);
  const records = ref([]);
  const statsDetail = ref(null);
  const billSummary = ref({ incomeTotal: 0, expenseTotal: 0 });
  const billFilters = ref({ month: "", category: "all" });
  const isLoading = ref(false);
  const error = ref(null);
  const total = ref(0);
  const page = ref(1);
  const size = ref(20);

  async function runWithLoading(task) {
    beginLoading(isLoading);
    error.value = null;
    try {
      return await task();
    } catch (err) {
      error.value = err;
      throw err;
    } finally {
      endLoading(isLoading);
    }
  }

  async function fetchInfo(params = {}) {
    return runWithLoading(async () => {
      const res = await getCardInfo({ page: params.page || 1, pageSize: params.pageSize || size.value });
      card.value = res.card || null;
      consumptionStats.value = res.consumptionStats || null;
      const recordData = res.records || {};
      records.value = (recordData.list || []).map(mapRecord);
      total.value = recordData.total || 0;
      page.value = recordData.page || 1;
      size.value = recordData.pageSize || size.value;
      return res;
    });
  }

  async function fetchRecords(params = {}) {
    const nextPage = params.page || 1;
    return runWithLoading(async () => {
      const res = await getCardRecords({
        page: nextPage,
        pageSize: params.pageSize || size.value,
        month: params.month,
        category: params.category,
      });
      const list = (res.list || []).map(mapRecord);
      records.value = params.append && nextPage > 1 ? records.value.concat(list) : list;
      total.value = res.total || 0;
      page.value = res.page || nextPage;
      size.value = res.pageSize || params.pageSize || size.value;
      billSummary.value = res.summary || { incomeTotal: 0, expenseTotal: 0 };
      billFilters.value = res.filters || billFilters.value;
      return res;
    });
  }

  async function fetchPayCode() {
    return runWithLoading(async () => {
      const res = await getCardPayCode();
      payCode.value = res;
      card.value = {
        ...(card.value || {}),
        cardId: res.cardId,
        cardNo: res.cardNo,
        balance: res.balance,
      };
      return res;
    });
  }

  async function fetchStats(params = {}) {
    const nextPage = params.page || 1;
    return runWithLoading(async () => {
      const res = await getConsumptionStats({
        page: nextPage,
        pageSize: params.pageSize || size.value,
        month: params.month,
      });
      statsDetail.value = res;
      const recordData = res.records || {};
      const nextList = (recordData.list || []).map(mapRecord);
      records.value = params.append && nextPage > 1 ? records.value.concat(nextList) : nextList;
      total.value = recordData.total || 0;
      page.value = recordData.page || nextPage;
      size.value = recordData.pageSize || params.pageSize || size.value;
      return res;
    });
  }

  async function recharge(data) {
    return runWithLoading(async () => {
      const res = await rechargeCard(data);
      await fetchInfo({ page: 1, pageSize: size.value });
      return res;
    });
  }

  async function lossReport(data) {
    return runWithLoading(async () => {
      const res = await reportCardLoss(data);
      await fetchInfo({ page: 1, pageSize: size.value });
      return res;
    });
  }

  async function lossCancel(data) {
    return runWithLoading(async () => {
      const res = await cancelCardLoss(data);
      await fetchInfo({ page: 1, pageSize: size.value });
      return res;
    });
  }

  function $resetSession() {
    card.value = null;
    payCode.value = null;
    consumptionStats.value = null;
    records.value = [];
    statsDetail.value = null;
    billSummary.value = { incomeTotal: 0, expenseTotal: 0 };
    billFilters.value = { month: "", category: "all" };
    isLoading.value = false;
    error.value = null;
    total.value = 0;
    page.value = 1;
  }

  return {
    card,
    payCode,
    consumptionStats,
    records,
    statsDetail,
    billSummary,
    billFilters,
    isLoading,
    error,
    total,
    page,
    size,
    runWithLoading,
    fetchInfo,
    fetchRecords,
    fetchPayCode,
    fetchStats,
    recharge,
    lossReport,
    lossCancel,
    $resetSession,
  };
});
