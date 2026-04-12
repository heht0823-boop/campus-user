import { defineStore } from "pinia";
import { ref } from "vue";
import { getCombineList, getMyAll } from "@/apis/home";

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
      // 处理统一接口返回的数据结构
      if (res.data) {
        // 提取轮播图数据
        banners.value = (res.data.banner || []).map((item) => ({
          id: item.id,
          title: item.title,
          imgUrl: item.image,
          linkUrl: item.link,
        }));

        // 提取公告栏数据
        noticeBar.value = res.data.noticeBar || null;

        // 提取新闻动态数据
        newsList.value = (res.data.newsFeed || []).map((item) => ({
          id: item.id,
          title: item.title,
          time: item.time,
          link: item.link,
        }));

        // 提取综合流数据
        let combinedList = [];

        // 处理失物招领数据
        if (res.data.lostfound && Array.isArray(res.data.lostfound)) {
          combinedList = combinedList.concat(
            res.data.lostfound.map((item) => ({
              source_type: "lost_found",
              data: item,
            })),
          );
        }

        // 处理二手交易数据
        if (res.data.secondhand && Array.isArray(res.data.secondhand)) {
          combinedList = combinedList.concat(
            res.data.secondhand.map((item) => ({
              source_type: "secondhand",
              data: item,
            })),
          );
        }

        // 处理跑腿代办数据
        if (res.data.errands && Array.isArray(res.data.errands)) {
          combinedList = combinedList.concat(
            res.data.errands.map((item) => ({
              source_type: "errand",
              data: item,
            })),
          );
        }

        combineList.value = combinedList;
        total.value = combinedList.length;
        currentPage.value = params.page || 1;
      } else {
        // 兼容旧接口格式
        combineList.value = res.list || [];
        total.value = res.total || 0;
        currentPage.value = params.page || 1;
      }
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
    // 直接调用综合流接口获取所有数据
    return await fetchCombineList({ page: 1, size: 10, type: "all" });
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
