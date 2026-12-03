import { defineStore } from "pinia";
import { beginLoading, endLoading } from "@/utils/loadingCounter";
import { ref } from "vue";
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

export const useAnnouncementStore = defineStore("announcement", () => {
  const list = ref([]);
  const detail = ref(null);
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

  async function fetchList(params = {}) {
    const nextPage = params.page || 1;
    return runWithLoading(async () => {
      const res = await getAnnouncements({ page: nextPage, pageSize: params.pageSize || size.value });
      const nextList = (res.list || []).map(mapAnnouncement);
      list.value = nextPage === 1 ? nextList : list.value.concat(nextList);
      total.value = res.total || 0;
      page.value = res.page || nextPage;
      size.value = res.pageSize || params.pageSize || size.value;
      return res;
    });
  }

  async function fetchDetail(id) {
    return runWithLoading(async () => {
      const res = await getAnnouncementDetail(id);
      detail.value = mapAnnouncement(res);
      return detail.value;
    });
  }

  function $resetSession() {
    list.value = [];
    detail.value = null;
    isLoading.value = false;
    error.value = null;
    total.value = 0;
    page.value = 1;
  }

  return { list, detail, isLoading, error, total, page, size, fetchList, fetchDetail, $resetSession };
});
