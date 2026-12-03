import { defineStore } from "pinia";
import { beginLoading, endLoading } from "@/utils/loadingCounter";
import { ref } from "vue";
import { createFeedback, getFeedbackDetail, getFeedbacks, submitFeedbackSatisfaction } from "@/apis/feedback";
import { toFullImageUrl } from "@/utils/upload";

function normalizeImageList(value) {
  if (Array.isArray(value)) return value.filter(Boolean).map(toFullImageUrl);
  if (typeof value !== "string" || !value) return [];
  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed)) return parsed.filter(Boolean).map(toFullImageUrl);
  } catch (error) {}
  return value.split(",").map((item) => item.trim()).filter(Boolean).map(toFullImageUrl);
}

function mapFeedback(item = {}) {
  return {
    id: item.id,
    userId: item.userId,
    userName: item.userName || "",
    userAvatar: toFullImageUrl(item.userAvatar || ""),
    title: item.title || "",
    content: item.content || "",
    status: item.status,
    handleDepartment: item.handleDepartment || "",
    handleContent: item.handleContent || "",
    handleTime: item.handleTime || "",
    satisfaction: item.satisfaction,
    imageList: normalizeImageList(item.imageList),
    createTime: item.createTime || "",
  };
}

export const useFeedbackStore = defineStore("feedback", () => {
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
      const res = await getFeedbacks({ page: nextPage, pageSize: params.pageSize || size.value });
      const nextList = (res.list || []).map(mapFeedback);
      list.value = params.append && nextPage > 1 ? list.value.concat(nextList) : nextList;
      total.value = res.total || 0;
      page.value = res.page || nextPage;
      size.value = res.pageSize || params.pageSize || size.value;
      return res;
    });
  }

  function setDetail(id) {
    detail.value = list.value.find((item) => String(item.id) === String(id)) || null;
    return detail.value;
  }

  async function fetchDetail(id) {
    return runWithLoading(async () => {
      const res = await getFeedbackDetail(id);
      detail.value = mapFeedback(res);
      return detail.value;
    });
  }

  async function publish(data) {
    return runWithLoading(async () => {
      const res = await createFeedback(data);
      await fetchList({ page: 1, pageSize: size.value });
      return res;
    });
  }

  async function submitSatisfaction(feedbackId, satisfaction) {
    return runWithLoading(async () => {
      const res = await submitFeedbackSatisfaction({ feedbackId, satisfaction });
      if (detail.value && String(detail.value.id) === String(feedbackId)) {
        detail.value = { ...detail.value, satisfaction };
      }
      await fetchList({ page: 1, pageSize: size.value });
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
  }

  return { list, detail, isLoading, error, total, page, size, runWithLoading, fetchList, setDetail, fetchDetail, publish, submitSatisfaction, $resetSession };
});
