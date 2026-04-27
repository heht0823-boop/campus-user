import { defineStore } from "pinia";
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

function mapOrder(item = {}) {
  return {
    id: item.id,
    orderNo: item.orderNo || "",
    businessType: item.businessType || "",
    businessId: item.businessId,
    businessTitle: item.businessTitle || "",
    amount: item.amount,
    status: item.status,
    payStatus: item.payStatus,
    createTime: item.createTime || "",
    image: item.image || "",
  };
}

function mapFavorite(item = {}) {
  return {
    id: item.id,
    userId: item.userId,
    publisherName: item.publisherName || item.sellerName || "",
    publisherAvatar: item.publisherAvatar || item.sellerAvatar || "",
    type: item.type || item.moduleType || "",
    moduleType: item.moduleType || item.type || "",
    title: item.title || item.name || "",
    name: item.name || item.title || "",
    description: item.description || "",
    price: item.price,
    location: item.location || item.startLocation || item.endLocation || "",
    startLocation: item.startLocation || item.fromLocation || "",
    endLocation: item.endLocation || item.toLocation || "",
    eventTime: item.eventTime || item.lostTime || "",
    deadline: item.deadline || "",
    remark: item.remark || "",
    status: item.status,
    isLiked: Boolean(item.isLiked),
    isFavorited: Boolean(item.isFavorited),
    likeCount: item.likeCount || 0,
    commentCount: item.commentCount || 0,
    comments: Array.isArray(item.comments) ? item.comments : [],
    viewCount: item.viewCount || 0,
    createTime: item.createTime || "",
    image: item.image || "",
    imageList: Array.isArray(item.imageList) ? item.imageList : [],
  };
}

export const useBusinessStore = defineStore("business", {
  state: () => ({
    list: [],
    secondHandList: [],
    orders: [],
    favorites: [],
    publishes: [],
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
    async fetchOrders(params = {}) {
      const page = params.page || 1;
      return this.runWithLoading(async () => {
        const res = await getBusinessOrders({ page, pageSize: params.pageSize || this.size, ...params });
        const list = (res.list || []).map(mapOrder);
        this.orders = page === 1 ? list : this.orders.concat(list);
        this.total = res.total || 0;
        this.page = res.page || page;
        this.size = res.pageSize || params.pageSize || this.size;
        return res;
      });
    },
    async fetchList(params = {}) {
      const page = params.page || 1;
      return this.runWithLoading(async () => {
        const res = await getBusinesses({ page, pageSize: params.pageSize || this.size, ...params });
        const list = (res.list || []).map(mapFavorite);
        this.list = page === 1 ? list : this.list.concat(list);
        this.total = res.total || 0;
        this.page = res.page || page;
        this.size = res.pageSize || params.pageSize || this.size;
        return res;
      });
    },
    async fetchDetail(moduleType, id) {
      return this.runWithLoading(async () => {
        const res = await getBusinessDetail(moduleType, id);
        this.detail = mapFavorite(res);
        return this.detail;
      });
    },
    async fetchSecondHandList(params = {}) {
      const page = params.page || 1;
      return this.runWithLoading(async () => {
        const res = await getSecondHandList({ page, pageSize: params.pageSize || this.size });
        const list = (res.list || []).map((item) =>
          mapFavorite({
            ...item,
            moduleType: "second",
            type: "second",
            image: "",
          })
        );
        this.secondHandList = page === 1 ? list : this.secondHandList.concat(list);
        this.total = res.total || 0;
        this.page = res.page || page;
        this.size = res.pageSize || params.pageSize || this.size;
        return res;
      });
    },
    async fetchFavorites(params = {}) {
      const page = params.page || 1;
      return this.runWithLoading(async () => {
        const res = await getBusinessFavorites({ page, pageSize: params.pageSize || this.size, ...params });
        const list = (res.list || []).map(mapFavorite);
        this.favorites = page === 1 ? list : this.favorites.concat(list);
        this.total = res.total || 0;
        this.page = res.page || page;
        this.size = res.pageSize || params.pageSize || this.size;
        return res;
      });
    },
    async fetchPublishes(params = {}) {
      const page = params.page || 1;
      return this.runWithLoading(async () => {
        const res = await getMyPublish({ page, pageSize: params.pageSize || this.size, ...params });
        this.publishes = page === 1 ? res.list || [] : this.publishes.concat(res.list || []);
        return res;
      });
    },
    async acceptRunTask(id, data = {}) {
      return this.runWithLoading(async () => {
        const res = await acceptErrand(id, data);
        await this.fetchOrders({ orderType: "run", page: 1, pageSize: this.size });
        return res;
      });
    },
    async createSecondOrder(id, data) {
      return this.runWithLoading(async () => {
        const res = await createSecondHandOrder(id, data);
        await this.fetchOrders({ orderType: "second", page: 1, pageSize: this.size });
        return res;
      });
    },
    setDetail(id, moduleType = "") {
      const pools = [this.list, this.secondHandList, this.favorites, this.publishes];
      this.detail =
        pools
          .flat()
          .map((item) => (item.moduleType ? item : mapFavorite(item)))
          .find((item) => String(item.id) === String(id) && (!moduleType || item.moduleType === moduleType || item.type === moduleType)) ||
        null;
      return this.detail;
    },
    async createLostFound(data) {
      return this.runWithLoading(async () => {
        const res = await publishLostFound(data);
        await this.fetchList({ moduleType: "lost", page: 1, pageSize: this.size });
        return res;
      });
    },
    async createErrand(data) {
      return this.runWithLoading(async () => {
        const res = await publishErrand(data);
        await this.fetchList({ moduleType: "run", page: 1, pageSize: this.size });
        return res;
      });
    },
    async createSecondHand(data) {
      return this.runWithLoading(async () => {
        const res = await publishSecondHand(data);
        await this.fetchSecondHandList({ page: 1, pageSize: this.size });
        return res;
      });
    },
  },
});
