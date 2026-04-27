import { defineStore } from "pinia";
import { searchAll } from "@/apis/search";
import { chatWithAi } from "@/apis/ai";

function mapResult(item = {}) {
  const typeMap = {
    lost: "失物",
    run: "跑腿",
    second: "二手",
    feedback: "反馈",
    post: "动态",
    course: "课程",
  };
  const type = item.type || "";
  return {
    id: item.id,
    type,
    typeText: typeMap[type] || "结果",
    title: item.title || item.name || "",
    description: item.description || item.content || "",
    location: item.location || item.startLocation || item.endLocation || "",
    price: item.price,
    viewCount: item.viewCount || 0,
    credit: item.credit,
    teacher: item.teacher || "",
    college: item.college || "",
    tags: item.tags || "",
    createTime: item.createTime || "",
    image: item.image || "",
  };
}

export const useSearchStore = defineStore("search", {
  state: () => ({
    list: [],
    detail: null,
    aiReply: null,
    keyword: "",
    isLoading: false,
    error: null,
    total: 0,
    page: 1,
    size: 20,
  }),
  actions: {
    async fetchList(params = {}) {
      const keyword = params.keyword || this.keyword;
      if (!keyword) {
        this.list = [];
        this.total = 0;
        return { list: [], total: 0 };
      }
      const page = params.page || 1;
      this.isLoading = true;
      this.error = null;
      try {
        const res = await searchAll({ keyword, page, pageSize: params.pageSize || this.size });
        const nextList = (res.list || []).map(mapResult);
        this.keyword = keyword;
        this.list = page === 1 ? nextList : this.list.concat(nextList);
        this.total = res.total || 0;
        this.page = res.page || page;
        this.size = res.pageSize || params.pageSize || this.size;
        return res;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async fetchAiReply(query) {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await chatWithAi({ query });
        this.aiReply = res;
        return res;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
  },
});
