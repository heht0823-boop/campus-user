import { defineStore } from "pinia";
import {
  getCardInfo,
  getCardPayCode,
  getCardRecords,
  getConsumptionStats,
  rechargeCard,
  reportCardLoss,
} from "@/apis/card";

function mapRecord(item = {}) {
  return {
    id: item.id,
    amount: item.amount,
    type: item.type,
    typeText: item.type === 1 ? "充值" : "消费",
    location: item.location || "",
    orderNo: item.orderNo || "",
    createTime: item.createTime || "",
  };
}

export const useCardStore = defineStore("card", {
  state: () => ({
    card: null,
    payCode: null,
    consumptionStats: null,
    records: [],
    statsDetail: null,
    isLoading: false,
    error: null,
    total: 0,
    page: 1,
    size: 20,
  }),
  actions: {
    async runWithLoading(task) {
      this.isLoading = true;
      this.error = null;
      try {
        return await task();
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async fetchInfo(params = {}) {
      return this.runWithLoading(async () => {
        const res = await getCardInfo({ page: params.page || 1, pageSize: params.pageSize || this.size });
        this.card = res.card || null;
        this.consumptionStats = res.consumptionStats || null;
        const records = res.records || {};
        this.records = (records.list || []).map(mapRecord);
        this.total = records.total || 0;
        this.page = records.page || 1;
        this.size = records.pageSize || this.size;
        return res;
      });
    },
    async fetchRecords(params = {}) {
      const page = params.page || 1;
      return this.runWithLoading(async () => {
        const res = await getCardRecords({ page, pageSize: params.pageSize || this.size });
        const list = (res.list || []).map(mapRecord);
        this.records = page === 1 ? list : this.records.concat(list);
        this.total = res.total || 0;
        this.page = res.page || page;
        this.size = res.pageSize || params.pageSize || this.size;
        return res;
      });
    },
    async fetchPayCode() {
      return this.runWithLoading(async () => {
        const res = await getCardPayCode();
        this.payCode = res;
        this.card = {
          ...(this.card || {}),
          cardId: res.cardId,
          cardNo: res.cardNo,
          balance: res.balance,
        };
        return res;
      });
    },
    async fetchStats(params = {}) {
      return this.runWithLoading(async () => {
        const res = await getConsumptionStats({ page: params.page || 1, pageSize: params.pageSize || this.size });
        this.statsDetail = res;
        this.records = (res.records?.list || []).map(mapRecord);
        return res;
      });
    },
    async recharge(data) {
      return this.runWithLoading(async () => {
        const res = await rechargeCard(data);
        await this.fetchInfo({ page: 1, pageSize: this.size });
        return res;
      });
    },
    async lossReport(data) {
      return this.runWithLoading(async () => {
        const res = await reportCardLoss(data);
        await this.fetchInfo({ page: 1, pageSize: this.size });
        return res;
      });
    },
  },
});
