import { defineStore, ref } from "pinia";
import {
  getHomeBanner,
  getHomeNoticeBar,
  getHomeNewsFeed,
  getHomeStatistics,
  getHomeTodayEducation,
  getLifeFeed,
  lifePublish,
} from "@/apis/home";

/**
 * 首页相关状态管理
 * 使用Pinia组合式API写法
 */
export const useHomeStore = defineStore("home", () => {
  // 状态
  const banners = ref([]);
  const noticeBar = ref(null);
  const newsFeed = ref([]);
  const statistics = ref(null);
  const todayEducation = ref(null);
  const lifeFeedData = ref([]);
  const isLoading = ref(false);
  const error = ref(null);

  /**
   * 获取轮播图
   * @returns {Promise} - 返回轮播图数据
   */
  const fetchBanners = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getHomeBanner();
      banners.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取轮播图失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取滚动公告
   * @returns {Promise} - 返回滚动公告数据
   */
  const fetchNoticeBar = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getHomeNoticeBar();
      noticeBar.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取滚动公告失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取最新动态流
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回最新动态流数据
   */
  const fetchNewsFeed = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getHomeNewsFeed(params);
      newsFeed.value = res.list;
      return res;
    } catch (err) {
      error.value = err.message || "获取最新动态流失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取首页统计
   * @returns {Promise} - 返回首页统计数据
   */
  const fetchStatistics = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getHomeStatistics();
      statistics.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取首页统计失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取今日教务
   * @returns {Promise} - 返回今日教务数据
   */
  const fetchTodayEducation = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getHomeTodayEducation();
      todayEducation.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取今日教务失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取生活聚合
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回生活聚合数据
   */
  const fetchLifeFeed = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getLifeFeed(params);
      lifeFeedData.value = res.list;
      return res;
    } catch (err) {
      error.value = err.message || "获取生活聚合失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 统一发布
   * @param {object} data - 发布数据
   * @returns {Promise} - 返回发布结果
   */
  const publish = async (data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await lifePublish(data);
      return res;
    } catch (err) {
      error.value = err.message || "统一发布失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    banners,
    noticeBar,
    newsFeed,
    statistics,
    todayEducation,
    lifeFeedData,
    isLoading,
    error,
    fetchBanners,
    fetchNoticeBar,
    fetchNewsFeed,
    fetchStatistics,
    fetchTodayEducation,
    fetchLifeFeed,
    publish,
  };
});
