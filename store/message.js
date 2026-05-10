import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { getMessageDetail, getMessages, readAllMessages, readMessage } from "@/apis/message";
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
  const unreadCount = computed(() => list.value.filter((item) => item.isRead === 0).length);

  async function runWithLoading(task) {
    isLoading.value = true;
    error.value = null;
    try {
      return await task();
    } catch (err) {
      error.value = err;
      throw err;
    } finally {
      isLoading.value = false;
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
      return res;
    });
  }

  function setDetailById(id) {
    detail.value = list.value.find((item) => String(item.id) === String(id)) || null;
    return detail.value;
  }

  async function fetchDetail(id) {
    return runWithLoading(async () => {
      const res = await getMessageDetail(id);
      detail.value = mapMessage(res);
      list.value = list.value.map((item) => (String(item.id) === String(id) ? { ...item, isRead: 1 } : item));
      return detail.value;
    });
  }

  async function fetchRead(id) {
    return runWithLoading(async () => {
      const res = await readMessage(id);
      list.value = list.value.map((item) => (String(item.id) === String(id) ? { ...item, isRead: 1 } : item));
      if (detail.value && String(detail.value.id) === String(id)) {
        detail.value = { ...detail.value, isRead: 1 };
      }
      return res;
    });
  }

  async function fetchReadAll() {
    return runWithLoading(async () => {
      const res = await readAllMessages();
      list.value = list.value.map((item) => ({ ...item, isRead: 1 }));
      return res;
    });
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
    fetchList,
    setDetailById,
    fetchDetail,
    fetchRead,
    fetchReadAll,
  };
});
