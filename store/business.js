import { defineStore } from "pinia";
import { ref } from "vue";
import {
  acceptErrand,
  createSecondHandOrder,
  getBusinesses,
  getBusinessDetail,
  getBusinessFavorites,
  getBusinessOrders,
  getMyPublish,
  getSecondHandList,
  publishErrand,
  publishLostFound,
  publishSecondHand,
} from "@/apis/business";
import { normalizePagination } from "@/utils/pagination";
import { toFullImageUrl } from "@/utils/upload";

function mapOrder(item = {}) {
  return {
    id: item.id || item.orderId,
    orderNo: item.orderNo || "",
    businessType: item.businessType || "",
    businessId: item.businessId,
    businessTitle: item.businessTitle || "",
    amount: item.amount,
    status: item.status,
    statusText: item.statusText || "",
    payStatus: item.payStatus,
    address: item.address || item.location || "",
    description: item.description || "",
    createTime: item.createTime || "",
    image: toFullImageUrl(item.image || ""),
  };
}

function normalizeImageList(value) {
  if (Array.isArray(value)) return value.filter(Boolean).map(toFullImageUrl);
  if (typeof value !== "string" || !value) return [];
  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed))
      return parsed.filter(Boolean).map(toFullImageUrl);
  } catch (error) {}
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
    .map(toFullImageUrl);
}

function mapFavorite(item = {}) {
  const imageList = normalizeImageList(item.imageList);
  const moduleType = item.moduleType || item.type || "";
  const title = item.title || item.name || "";
  const description = item.description || item.content || "";
  const publisherCollege = item.publisherCollege || item.college || "";
  const publisherMajor = item.publisherMajor || item.major || "";
  return {
    id: item.id,
    userId: item.userId,
    publisherName: item.publisherName || item.sellerName || "",
    publisherAvatar: toFullImageUrl(
      item.publisherAvatar || item.sellerAvatar || "",
    ),
    publisherCollege,
    publisherMajor,
    type: item.type || moduleType,
    moduleType,
    title,
    name: item.name || title,
    description,
    isMine: Boolean(item.isMine),
    price: item.price,
    reward: item.reward,
    location: item.location || item.startLocation || item.endLocation || "",
    startLocation: item.startLocation || item.fromLocation || "",
    endLocation: item.endLocation || item.toLocation || "",
    eventTime: item.eventTime || "",
    deadline: item.deadline || "",
    remark: item.remark || "",
    status: item.status,
    statusText: item.statusText || "",
    isLiked: Boolean(item.isLiked),
    isFavorited: Boolean(item.isFavorited),
    likeCount: item.likeCount || 0,
    commentCount: item.commentCount || 0,
    comments: Array.isArray(item.comments) ? item.comments : [],
    viewCount: item.viewCount || 0,
    createTime: item.createTime || "",
    image: toFullImageUrl(item.image || imageList[0] || ""),
    imageList,
  };
}

export const useBusinessStore = defineStore("business", () => {
  const list = ref([]);
  const secondHandList = ref([]);
  const orders = ref([]);
  const favorites = ref([]);
  const publishes = ref([]);
  const detail = ref(null);
  const isLoading = ref(false);
  const error = ref(null);
  const total = ref(0);
  const page = ref(1);
  const size = ref(20);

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

  function syncPagination(res, nextPage, pageSize) {
    const pagination = normalizePagination(res, {
      page: nextPage,
      pageSize: pageSize || size.value,
    });
    total.value = pagination.total;
    page.value = pagination.page;
    size.value = pagination.pageSize;
  }

  async function fetchOrders(params = {}) {
    const nextPage = params.page || 1;
    return runWithLoading(async () => {
      const res = await getBusinessOrders({
        page: nextPage,
        pageSize: params.pageSize || size.value,
        ...params,
      });
      const nextList = (res.list || []).map(mapOrder);
      orders.value =
        params.append && nextPage > 1
          ? orders.value.concat(nextList)
          : nextList;
      syncPagination(res, nextPage, params.pageSize);
      return { ...res, list: nextList };
    });
  }

  async function fetchList(params = {}) {
    const nextPage = params.page || 1;
    return runWithLoading(async () => {
      const res = await getBusinesses({
        page: nextPage,
        pageSize: params.pageSize || size.value,
        ...params,
      });
      const nextList = (res.list || []).map(mapFavorite);
      list.value =
        params.append && nextPage > 1 ? list.value.concat(nextList) : nextList;
      syncPagination(res, nextPage, params.pageSize);
      return { ...res, list: nextList };
    });
  }

  async function fetchDetail(moduleType, id) {
    return runWithLoading(async () => {
      const res = await getBusinessDetail(moduleType, id);
      detail.value = mapFavorite(res);
      return detail.value;
    });
  }

  async function fetchSecondHandList(params = {}) {
    const nextPage = params.page || 1;
    return runWithLoading(async () => {
      const res = await getSecondHandList({
        page: nextPage,
        pageSize: params.pageSize || size.value,
      });
      const nextList = (res.list || []).map((item) =>
        mapFavorite({
          ...item,
          moduleType: "second",
          type: "second",
        }),
      );
      secondHandList.value =
        params.append && nextPage > 1
          ? secondHandList.value.concat(nextList)
          : nextList;
      syncPagination(res, nextPage, params.pageSize);
      return { ...res, list: nextList };
    });
  }

  async function fetchFavorites(params = {}) {
    const nextPage = params.page || 1;
    return runWithLoading(async () => {
      const res = await getBusinessFavorites({
        page: nextPage,
        pageSize: params.pageSize || size.value,
        ...params,
      });
      const nextList = (res.list || []).map(mapFavorite);
      favorites.value =
        params.append && nextPage > 1
          ? favorites.value.concat(nextList)
          : nextList;
      syncPagination(res, nextPage, params.pageSize);
      return { ...res, list: nextList };
    });
  }

  async function fetchPublishes(params = {}) {
    const nextPage = params.page || 1;
    return runWithLoading(async () => {
      const res = await getMyPublish({
        page: nextPage,
        pageSize: params.pageSize || size.value,
        ...params,
      });
      const nextList = (res.list || []).map(mapFavorite);
      publishes.value =
        params.append && nextPage > 1
          ? publishes.value.concat(nextList)
          : nextList;
      syncPagination(res, nextPage, params.pageSize);
      return { ...res, list: nextList };
    });
  }

  async function acceptRunTask(id, data = {}) {
    return runWithLoading(async () => {
      const res = await acceptErrand(id, data);
      await fetchOrders({ orderType: "run", page: 1, pageSize: size.value });
      return res;
    });
  }

  async function createSecondOrder(id, data) {
    return runWithLoading(async () => {
      const res = await createSecondHandOrder(id, data);
      await fetchOrders({ orderType: "second", page: 1, pageSize: size.value });
      return res;
    });
  }

  function setDetail(id, moduleType = "") {
    const pools = [
      list.value,
      secondHandList.value,
      favorites.value,
      publishes.value,
    ];
    detail.value =
      pools
        .flat()
        .map((item) => (item.moduleType ? item : mapFavorite(item)))
        .find(
          (item) =>
            String(item.id) === String(id) &&
            (!moduleType ||
              item.moduleType === moduleType ||
              item.type === moduleType),
        ) || null;
    return detail.value;
  }

  async function createLostFound(data) {
    return runWithLoading(async () => {
      const res = await publishLostFound(data);
      await fetchList({ moduleType: "lost", page: 1, pageSize: size.value });
      return res;
    });
  }

  async function createErrand(data) {
    return runWithLoading(async () => {
      const res = await publishErrand(data);
      await fetchList({ moduleType: "run", page: 1, pageSize: size.value });
      return res;
    });
  }

  async function createSecondHand(data) {
    return runWithLoading(async () => {
      const res = await publishSecondHand(data);
      await fetchSecondHandList({ page: 1, pageSize: size.value });
      return res;
    });
  }

  return {
    list,
    secondHandList,
    orders,
    favorites,
    publishes,
    detail,
    isLoading,
    error,
    total,
    page,
    size,
    runWithLoading,
    fetchOrders,
    fetchList,
    fetchDetail,
    fetchSecondHandList,
    fetchFavorites,
    fetchPublishes,
    acceptRunTask,
    createSecondOrder,
    setDetail,
    createLostFound,
    createErrand,
    createSecondHand,
  };
});
