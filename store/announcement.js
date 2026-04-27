import { defineStore } from "pinia";
import { getAnnouncementDetail, getAnnouncements } from "@/apis/announcement";

function mapAnnouncement(item = {}) {
  return {
    id: item.id,
    type: item.type || "系统公告",
    publisher: item.publisher || "",
    title: item.title || "",
    content: item.content || "",
    viewCount: item.viewCount || 0,
    createTime: item.createTime || "",
  };
}

export const useAnnouncementStore = defineStore("announcement", {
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
    async fetchList(params = {}) {
      const page = params.page || 1;
      this.isLoading = true;
      this.error = null;
      try {
        const res = await getAnnouncements({ page, pageSize: params.pageSize || this.size });
        const nextList = (res.list || []).map(mapAnnouncement);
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
    async fetchDetail(id) {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await getAnnouncementDetail(id);
        this.detail = mapAnnouncement(res);
        return this.detail;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
  },
});
