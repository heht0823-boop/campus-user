import { defineStore } from "pinia";
import { createFeedback, getFeedbackDetail, getFeedbacks, submitFeedbackSatisfaction } from "@/apis/feedback";

function mapFeedback(item = {}) {
  return {
    id: item.id,
    userId: item.userId,
    userName: item.userName || "",
    userAvatar: item.userAvatar || "",
    title: item.title || "",
    content: item.content || "",
    status: item.status,
    statusText: item.status === 1 ? "已回复" : "处理中",
    handleDepartment: item.handleDepartment || "",
    handleContent: item.handleContent || "",
    handleTime: item.handleTime || "",
    satisfaction: item.satisfaction,
    imageList: Array.isArray(item.imageList) ? item.imageList : [],
    createTime: item.createTime || "",
  };
}

export const useFeedbackStore = defineStore("feedback", {
  state: () => ({
    list: [],
    detail: null,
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
    async fetchList(params = {}) {
      const page = params.page || 1;
      return this.runWithLoading(async () => {
        const res = await getFeedbacks({ page, pageSize: params.pageSize || this.size });
        const list = (res.list || []).map(mapFeedback);
        this.list = page === 1 ? list : this.list.concat(list);
        this.total = res.total || 0;
        this.page = res.page || page;
        this.size = res.pageSize || params.pageSize || this.size;
        return res;
      });
    },
    setDetail(id) {
      this.detail = this.list.find((item) => String(item.id) === String(id)) || null;
      return this.detail;
    },
    async fetchDetail(id) {
      return this.runWithLoading(async () => {
        const res = await getFeedbackDetail(id);
        this.detail = mapFeedback(res);
        return this.detail;
      });
    },
    async publish(data) {
      return this.runWithLoading(async () => {
        const res = await createFeedback(data);
        await this.fetchList({ page: 1, pageSize: this.size });
        return res;
      });
    },
    async submitSatisfaction(feedbackId, satisfaction) {
      return this.runWithLoading(async () => {
        const res = await submitFeedbackSatisfaction({ feedbackId, satisfaction });
        await this.fetchList({ page: 1, pageSize: this.size });
        return res;
      });
    },
  },
});
