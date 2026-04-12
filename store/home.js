import { defineStore } from "pinia";
import { ref } from "vue";
import {
  getHomeBanner,
  getHomeNoticeBar,
  getHomeNewsFeed,
  getCombineList,
  getMyAll,
} from "@/apis/home";

/**
 * 首页相关状态管理
 * 使用Pinia组合式API写法
 */
export const useHomeStore = defineStore("home", () => {
  // 状态
  const banners = ref([]);
  const noticeBar = ref(null);
  const newsList = ref([]);
  const combineList = ref([]);
  const myAllData = ref(null);
  const total = ref(0);
  const currentPage = ref(1);
  const pageSize = ref(10);
  const isLoading = ref(false);
  const error = ref(null);

  /**
   * 获取首页轮播图
   * @returns {Promise} - 返回轮播图数据
   */
  const fetchBanners = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getHomeBanner();
      // 轮播图：将 image_url 映射为 imgUrl
      banners.value = (res || []).map((item) => ({
        id: item.id,
        title: item.title,
        imgUrl: item.image_url,
        linkUrl: item.link_url,
      }));
      return res;
    } catch (err) {
      error.value = err.message || "获取首页轮播图失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取首页通知栏
   * @returns {Promise} - 返回通知栏数据
   */
  const fetchNoticeBar = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getHomeNoticeBar();
      noticeBar.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取首页通知栏失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取首页新闻列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回新闻列表
   */
  const fetchNewsList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getHomeNewsFeed(params);
      // 新闻列表：确保字段映射正确
      newsList.value = (res || []).map((item) => ({
        id: item.id,
        tag: item.tag,
        tagBg: item.tagBg,
        tagColor: item.tagColor,
        time: item.time,
        title: item.title,
        info: item.info,
        view: item.view,
        comment: item.comment,
        img: item.img,
        targetType: item.targetType,
      }));
      return res;
    } catch (err) {
      error.value = err.message || "获取首页新闻列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取综合流列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回综合流列表
   */
  const fetchCombineList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getCombineList(params);
      combineList.value = res.list || [];
      total.value = res.total || 0;
      currentPage.value = params.page || 1;
      return res;
    } catch (err) {
      error.value = err.message || "获取综合流列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取我的全部数据
   * @returns {Promise} - 返回我的全部数据
   */
  const fetchMyAll = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getMyAll();
      myAllData.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取我的全部数据失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取首页所有数据
   * @returns {Promise} - 返回首页所有数据
   */
  const fetchHomeData = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      // 并行请求所有首页数据
      const [bannersRes, noticeBarRes, newsRes] = await Promise.all([
        getHomeBanner(),
        getHomeNoticeBar(),
        getHomeNewsFeed({ page: 1, limit: 5 }),
      ]);

      // 更新状态，确保字段映射正确
      // 轮播图：将 image_url 映射为 imgUrl
      banners.value = (bannersRes || []).map((item) => ({
        id: item.id,
        title: item.title,
        imgUrl: item.image_url,
        linkUrl: item.link_url,
      }));

      noticeBar.value = noticeBarRes;

      // 新闻列表：确保字段映射正确
      newsList.value = (newsRes || []).map((item) => ({
        id: item.id,
        tag: item.tag,
        tagBg: item.tagBg,
        tagColor: item.tagColor,
        time: item.time,
        title: item.title,
        info: item.info,
        view: item.view,
        comment: item.comment,
        img: item.img,
        targetType: item.targetType,
      }));

      return {
        banners: bannersRes,
        noticeBar: noticeBarRes,
        news: newsRes,
      };
    } catch (err) {
      error.value = err.message || "获取首页数据失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    banners,
    noticeBar,
    newsList,
    combineList,
    myAllData,
    total,
    currentPage,
    pageSize,
    isLoading,
    error,
    fetchBanners,
    fetchNoticeBar,
    fetchNewsList,
    fetchCombineList,
    fetchMyAll,
    fetchHomeData,
  };
});
