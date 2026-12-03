import { defineStore } from "pinia";
import { beginLoading, endLoading } from "@/utils/loadingCounter";
import { ref } from "vue";
import { getMessageDetail, getMessages, getUnreadSummary as getUnreadSummaryApi, readAllMessages, readMessage } from "@/apis/message";
import { toFullImageUrl } from "@/utils/upload";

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
    cover: toFullImageUrl(item.cover || ""),
    relatedType: item.relatedType || null,
  };
}

export const useMessageStore = defineStore("message", () => {
  const list = ref([]);
  const detail = ref(null);
  const isLoading = ref(false);
  const error = ref(null);
  const total = ref(0);
  const page = ref(1);
  const size = ref(20);
  const msgType = ref("all");
  const unreadCount = ref(0);
  const chatUnread = ref(0);
  const unreadByType = ref({ 1: 0, 2: 0, 3: 0 });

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

  async function fetchList(params = {}) {
    const nextPage = params.page || 1;
    return runWithLoading(async () => {
      const res = await getMessages({
        msgType: params.msgType || msgType.value,
        page: nextPage,
        pageSize: params.pageSize || size.value,
      });
      const nextList = (res.list || []).map(mapMessage);
      list.value = params.append && nextPage > 1 ? list.value.concat(nextList) : nextList;
      total.value = res.total || 0;
      page.value = res.page || nextPage;
      size.value = res.pageSize || params.pageSize || size.value;
      unreadCount.value = Number(res.unreadTotal || 0);
      unreadByType.value = res.unreadByType || { 1: 0, 2: 0, 3: 0 };
      return res;
    });
  }

  async function fetchUnreadSummary() {
    try {
      const res = await getUnreadSummaryApi();
      unreadCount.value = Number(res?.unreadTotal || 0);
      chatUnread.value = Number(res?.chatUnread || 0);
      unreadByType.value = res?.unreadByType || { 1: 0, 2: 0, 3: 0 };
      return res;
    } catch (error) {
      // 角标刷新失败不打断当前页面，保留上一次的未读状态。
      return null;
    }
  }

  function setDetailById(id) {
    detail.value = list.value.find((item) => String(item.id) === String(id)) || null;
    return detail.value;
  }

  async function fetchDetail(id) {
    return runWithLoading(async () => {
      const res = await getMessageDetail(id);
      const target = list.value.find((item) => String(item.id) === String(id));
      detail.value = mapMessage(res);
      list.value = list.value.map((item) => (String(item.id) === String(id) ? { ...item, isRead: 1 } : item));
      if (target?.isRead === 0) {
        unreadCount.value = Math.max(0, unreadCount.value - 1);
        unreadByType.value = { ...unreadByType.value, [target.type]: Math.max(0, Number(unreadByType.value[target.type] || 0) - 1) };
      }
      return detail.value;
    });
  }

  async function fetchRead(id) {
    return runWithLoading(async () => {
      const res = await readMessage(id);
      const target = list.value.find((item) => String(item.id) === String(id));
      list.value = list.value.map((item) => (String(item.id) === String(id) ? { ...item, isRead: 1 } : item));
      if (detail.value && String(detail.value.id) === String(id)) {
        detail.value = { ...detail.value, isRead: 1 };
      }
      if (target?.isRead === 0) {
        unreadCount.value = Math.max(0, unreadCount.value - 1);
        unreadByType.value = { ...unreadByType.value, [target.type]: Math.max(0, Number(unreadByType.value[target.type] || 0) - 1) };
      }
      return res;
    });
  }

  async function fetchReadAll() {
    return runWithLoading(async () => {
      const res = await readAllMessages();
      list.value = list.value.map((item) => ({ ...item, isRead: 1 }));
      unreadCount.value = 0;
      unreadByType.value = { 1: 0, 2: 0, 3: 0 };
      return res;
    });
  }

  function $resetSession() {
    list.value = [];
    detail.value = null;
    isLoading.value = false;
    error.value = null;
    total.value = 0;
    page.value = 1;
    msgType.value = "all";
    unreadCount.value = 0;
    chatUnread.value = 0;
    unreadByType.value = { 1: 0, 2: 0, 3: 0 };
  }

  return {
    list,
    detail,
    isLoading,
    error,
    total,
    page,
    size,
    msgType,
    unreadCount,
    chatUnread,
    unreadByType,
    fetchList,
    fetchUnreadSummary,
    setDetailById,
    fetchDetail,
    fetchRead,
    fetchReadAll,
    $resetSession,
  };
});
