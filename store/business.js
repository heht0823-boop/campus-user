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
  updateBusiness,
  updateBusinessStatus,
  payBusinessOrder,
  completeBusinessOrder,
  cancelBusinessOrder,
  getBusinessOrderDetail,
} from "@/apis/business";
import { normalizePagination } from "@/utils/pagination";
import { toFullImageUrl } from "@/utils/upload";

/**
 * 将订单接口字段映射为页面组件统一消费的订单模型。
 * @param {Object} item 后端订单记录。
 * @returns {Object} 标准订单模型。
 */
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

/**
 * 标准化图片列表字段。
 *
 * 后端历史数据可能返回数组、JSON 字符串或逗号分隔字符串，
 * 这里统一转成完整图片 URL 数组，减少页面层兼容逻辑。
 *
 * @param {Array<string>|string} value 原始图片列表。
 * @returns {Array<string>} 完整图片地址列表。
 */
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

/**
 * 将失物、跑腿、二手等业务记录映射为卡片通用模型。
 * @param {Object} item 后端业务记录。
 * @returns {Object} 页面卡片和详情页共用的业务模型。
 */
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
    category: item.category || item.secondCategory || "",
    lostType: item.lostType,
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
  let loadingTasks = 0;

  /**
   * 包装异步请求的 loading/error 状态。
   * @param {Function} task 需要执行的异步任务。
   * @returns {Promise<*>} 任务返回值。
   */
  async function runWithLoading(task) {
    loadingTasks += 1;
    isLoading.value = true;
    error.value = null;
    try {
      return await task();
    } catch (err) {
      error.value = err;
      throw err;
    } finally {
      loadingTasks = Math.max(0, loadingTasks - 1);
      isLoading.value = loadingTasks > 0;
    }
  }

  /**
   * 同步分页信息，兼容后端缺失 page/pageSize 的情况。
   * @param {Object} res 后端响应。
   * @param {number} nextPage 调用方请求的页码。
   * @param {number} pageSize 调用方请求的每页数量。
   */
  function syncPagination(res, nextPage, pageSize) {
    const pagination = normalizePagination(res, {
      page: nextPage,
      pageSize: pageSize || size.value,
    });
    total.value = pagination.total;
    page.value = pagination.page;
    size.value = pagination.pageSize;
  }

  /**
   * 获取我的业务订单，支持 append 拼接下一页。
   * @param {Object} params 查询参数。
   * @returns {Promise<Object>} 标准分页响应。
   */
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

  /**
   * 获取生活业务广场列表，失物、跑腿、二手可通过 moduleType 筛选。
   * @param {Object} params 查询参数。
   * @returns {Promise<Object>} 标准分页响应。
   */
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

  /**
   * 获取业务详情并写入 detail。
   * @param {string} moduleType 业务类型。
   * @param {number|string} id 业务 ID。
   * @returns {Promise<Object>} 标准业务模型。
   */
  async function fetchDetail(moduleType, id) {
    return runWithLoading(async () => {
      const res = await getBusinessDetail(moduleType, id);
      detail.value = mapFavorite(res);
      return detail.value;
    });
  }

  /**
   * 获取二手商品列表，统一补充 second 类型标记。
   * @param {Object} params 查询参数。
   * @returns {Promise<Object>} 标准分页响应。
   */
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

  /**
   * 获取我的收藏列表。
   * @param {Object} params 查询参数。
   * @returns {Promise<Object>} 标准分页响应。
   */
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

  /**
   * 获取我的发布/接单记录。
   * @param {Object} params 查询参数。
   * @returns {Promise<Object>} 标准分页响应。
   */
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

  /**
   * 接受跑腿任务，并刷新跑腿订单列表。
   * @param {number|string} id 跑腿任务 ID。
   * @param {Object} data 接单数据。
   * @returns {Promise<Object>} 接单结果。
   */
  async function acceptRunTask(id, data = {}) {
    return runWithLoading(async () => {
      const res = await acceptErrand(id, data);
      await fetchOrders({ orderType: "run", page: 1, pageSize: size.value });
      return res;
    });
  }

  /**
   * 创建二手商品订单，并刷新二手订单列表。
   * @param {number|string} id 二手商品 ID。
   * @param {Object} data 下单数据。
   * @returns {Promise<Object>} 下单结果。
   */
  async function createSecondOrder(id, data) {
    return runWithLoading(async () => {
      const res = await createSecondHandOrder(id, data);
      await fetchOrders({ orderType: "second", page: 1, pageSize: size.value });
      return res;
    });
  }

  async function fetchOrderDetail(id) {
    return runWithLoading(() => getBusinessOrderDetail(id));
  }

  async function payOrder(id, password) {
    return runWithLoading(async () => {
      const res = await payBusinessOrder(id, password);
      await fetchOrders({ page: 1, pageSize: size.value });
      return res;
    });
  }

  async function completeOrder(id) {
    return runWithLoading(async () => {
      const res = await completeBusinessOrder(id);
      await fetchOrders({ page: 1, pageSize: size.value });
      return res;
    });
  }

  async function cancelOrder(id) {
    return runWithLoading(async () => {
      const res = await cancelBusinessOrder(id);
      await fetchOrders({ page: 1, pageSize: size.value });
      return res;
    });
  }

  async function editPublish(moduleType, id, data) {
    return runWithLoading(async () => {
      const res = await updateBusiness(moduleType, id, data);
      await fetchPublishes({ tabType: "publish", page: 1, pageSize: size.value });
      return res;
    });
  }

  async function changePublishStatus(item, action) {
    const moduleType = item.moduleType || item.type;
    return runWithLoading(async () => {
      const res = await updateBusinessStatus(moduleType, item.id, action);
      await fetchPublishes({ tabType: "publish", page: 1, pageSize: size.value });
      return res;
    });
  }

  function removePublish(item) {
    return changePublishStatus(item, "remove");
  }

  function republish(item) {
    return changePublishStatus(item, "republish");
  }

  /**
   * 从已加载的列表缓存中恢复详情，减少返回详情页时的重复请求。
   * @param {number|string} id 业务 ID。
   * @param {string} moduleType 业务类型。
   * @returns {Object|null} 命中的详情模型。
   */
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

  /**
   * 发布失物招领并刷新失物列表。
   * @param {Object} data 发布表单。
   * @returns {Promise<Object>} 发布结果。
   */
  async function createLostFound(data) {
    return runWithLoading(async () => {
      const res = await publishLostFound(data);
      await fetchList({ moduleType: "lost", page: 1, pageSize: size.value });
      return res;
    });
  }

  /**
   * 发布跑腿任务并刷新跑腿列表。
   * @param {Object} data 发布表单。
   * @returns {Promise<Object>} 发布结果。
   */
  async function createErrand(data) {
    return runWithLoading(async () => {
      const res = await publishErrand(data);
      await fetchList({ moduleType: "run", page: 1, pageSize: size.value });
      return res;
    });
  }

  /**
   * 发布二手商品并刷新二手列表。
   * @param {Object} data 发布表单。
   * @returns {Promise<Object>} 发布结果。
   */
  async function createSecondHand(data) {
    return runWithLoading(async () => {
      const res = await publishSecondHand(data);
      await fetchSecondHandList({ page: 1, pageSize: size.value });
      return res;
    });
  }

  function $resetSession() {
    list.value = [];
    secondHandList.value = [];
    orders.value = [];
    favorites.value = [];
    publishes.value = [];
    detail.value = null;
    isLoading.value = false;
    error.value = null;
    total.value = 0;
    page.value = 1;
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
    fetchOrderDetail,
    payOrder,
    completeOrder,
    cancelOrder,
    editPublish,
    changePublishStatus,
    removePublish,
    republish,
    setDetail,
    createLostFound,
    createErrand,
    createSecondHand,
    $resetSession,
  };
});
