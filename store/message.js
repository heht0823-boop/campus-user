import { defineStore } from "pinia";
import { getMessageDetail, getMessages, readAllMessages, readMessage } from "@/apis/message";

const TYPE_TEXT = {
  1: "系统通知",
  2: "服务订单",
  3: "互动提醒",
};

function mapMessage(item = {}) {
  return {
    id: item.id,
    type: item.type,
    typeText: TYPE_TEXT[item.type] || "消息",
    title: item.title || "",
    content: item.content || "",
    relatedId: item.relatedId,
    isRead: Number(item.isRead || 0),
    createTime: item.createTime || "",
    cover: item.cover || "",
    relatedType: item.relatedType || null,
  };
}

export const useMessageStore = defineStore("message", {
  state: () => ({
    list: [],
    detail: null,
    isLoading: false,
    error: null,
    total: 0,
    page: 1,
    size: 20,
    msgType: "all",
  }),
  getters: {
    unreadCount(state) {
      return state.list.filter((item) => item.isRead === 0).length;
    },
  },
  actions: {
    async fetchList(params = {}) {
      const page = params.page || 1;
      this.isLoading = true;
      this.error = null;
      try {
        const res = await getMessages({
          msgType: params.msgType || this.msgType,
          page,
          pageSize: params.pageSize || this.size,
        });
        const nextList = (res.list || []).map(mapMessage);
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
    setDetailById(id) {
      this.detail = this.list.find((item) => String(item.id) === String(id)) || null;
      return this.detail;
    },
    async fetchDetail(id) {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await getMessageDetail(id);
        this.detail = mapMessage(res);
        this.list = this.list.map((item) => (String(item.id) === String(id) ? { ...item, isRead: 1 } : item));
        return this.detail;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async fetchRead(id) {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await readMessage(id);
        this.list = this.list.map((item) => (String(item.id) === String(id) ? { ...item, isRead: 1 } : item));
        if (this.detail && String(this.detail.id) === String(id)) {
          this.detail = { ...this.detail, isRead: 1 };
        }
        return res;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async fetchReadAll() {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await readAllMessages();
        this.list = this.list.map((item) => ({ ...item, isRead: 1 }));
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
