import { defineStore } from "pinia";
import { ref } from "vue";
import {
  getErrandList,
  getErrandDetail,
  publishErrand,
  updateErrand,
  acceptErrand,
  finishErrand,
  cancelErrand,
  getMyPublishErrand,
  getMyRunErrand,
  rateErrand,
} from "@/apis/errand";
import {
  addComment,
  getCommentList,
  deleteComment,
  like,
  collect,
} from "@/apis/common";

/**
 * 跑腿代办相关状态管理
 * 使用Pinia组合式API写法
 */
export const useErrandStore = defineStore("errand", () => {
  // 状态
  const errandList = ref([]);
  const errandDetail = ref(null);
  const isLoading = ref(false);
  const error = ref(null);
  const total = ref(0);
  const currentPage = ref(1);
  const pageSize = ref(10);

  /**
   * 获取跑腿列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回跑腿列表
   */
  const fetchErrandList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getErrandList(params);
      errandList.value = res.list || [];
      total.value = res.total || 0;
      currentPage.value = params.page || 1;
      return res;
    } catch (err) {
      error.value = err.message || "获取跑腿列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取跑腿详情
   * @param {string} errandId - 跑腿ID
   * @returns {Promise} - 返回跑腿详情
   */
  const fetchErrandDetail = async (errandId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getErrandDetail(errandId);
      errandDetail.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取跑腿详情失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 发布跑腿订单
   * @param {object} data - 跑腿订单信息
   * @returns {Promise} - 返回发布结果
   */
  const publish = async (data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await publishErrand(data);
      // 发布成功后刷新列表
      await fetchErrandList({ page: 1, size: 10 });
      return res;
    } catch (err) {
      error.value = err.message || "发布跑腿订单失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 编辑跑腿订单
   * @param {object} data - 跑腿订单信息
   * @returns {Promise} - 返回编辑结果
   */
  const update = async (data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await updateErrand(data);
      // 编辑成功后刷新详情和列表
      await fetchErrandDetail(data.id);
      await fetchErrandList({ page: 1, size: 10 });
      return res;
    } catch (err) {
      error.value = err.message || "编辑跑腿订单失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 接单
   * @param {string} errandId - 跑腿ID
   * @returns {Promise} - 返回接单结果
   */
  const accept = async (errandId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await acceptErrand({ id: errandId });
      // 接单成功后刷新详情和列表
      await fetchErrandDetail(errandId);
      await fetchErrandList({ page: 1, size: 10 });
      return res;
    } catch (err) {
      error.value = err.message || "接单失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 确认完成
   * @param {string} errandId - 跑腿ID
   * @returns {Promise} - 返回确认结果
   */
  const finish = async (errandId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await finishErrand({ id: errandId });
      // 完成成功后刷新详情和列表
      await fetchErrandDetail(errandId);
      await fetchErrandList({ page: 1, size: 10 });
      return res;
    } catch (err) {
      error.value = err.message || "确认完成失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 取消订单
   * @param {string} errandId - 跑腿ID
   * @param {string} cancelReason - 取消原因
   * @returns {Promise} - 返回取消结果
   */
  const cancel = async (errandId, cancelReason) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await cancelErrand({
        id: errandId,
        cancel_reason: cancelReason,
      });
      // 取消成功后刷新详情和列表
      await fetchErrandDetail(errandId);
      await fetchErrandList({ page: 1, size: 10 });
      return res;
    } catch (err) {
      error.value = err.message || "取消订单失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 发表评论
   * @param {string} errandId - 跑腿订单ID
   * @param {object} data - 评论数据
   * @returns {Promise} - 返回评论结果
   */
  const comment = async (errandId, data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await addComment({
        target_id: errandId,
        target_type: 2, // 2 跑腿
        content: data.content,
        parent_id: data.parentId,
        root_id: data.rootId,
      });
      // 评论成功后刷新详情
      await fetchErrandDetail(errandId);
      return res;
    } catch (err) {
      error.value = err.message || "发表评论失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取评论列表
   * @param {string} errandId - 跑腿订单ID
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回评论列表
   */
  const getComments = async (errandId, params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getCommentList({
        target_id: errandId,
        target_type: 2, // 2 跑腿
        page: params.page || 1,
        size: params.size || 10,
      });
      return res;
    } catch (err) {
      error.value = err.message || "获取评论列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 删除评论
   * @param {string} commentId - 评论ID
   * @returns {Promise} - 返回删除结果
   */
  const removeComment = async (commentId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await deleteComment({ id: commentId });
      return res;
    } catch (err) {
      error.value = err.message || "删除评论失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 点赞/取消点赞
   * @param {string} errandId - 跑腿订单ID
   * @returns {Promise} - 返回点赞状态和最新点赞数
   */
  const toggleLike = async (errandId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await like({
        target_id: errandId,
        target_type: 2, // 2 跑腿
      });
      // 点赞成功后刷新详情
      await fetchErrandDetail(errandId);
      return res;
    } catch (err) {
      error.value = err.message || "点赞操作失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 收藏/取消收藏
   * @param {string} errandId - 跑腿订单ID
   * @returns {Promise} - 返回收藏状态和最新收藏数
   */
  const collect = async (errandId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await collect({
        target_id: errandId,
        target_type: 2, // 2 跑腿
      });
      // 收藏成功后刷新详情
      await fetchErrandDetail(errandId);
      return res;
    } catch (err) {
      error.value = err.message || "收藏操作失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取我发布的列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回我发布的列表
   */
  const getMyPublish = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getMyPublishErrand({
        page: params.page || 1,
        size: params.size || 10,
        status: params.status,
      });
      errandList.value = res.list || [];
      total.value = res.total || 0;
      currentPage.value = params.page || 1;
      return res;
    } catch (err) {
      error.value = err.message || "获取我发布的列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取我承接的列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回我承接的列表
   */
  const getMyRun = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getMyRunErrand({
        page: params.page || 1,
        size: params.size || 10,
        status: params.status,
      });
      errandList.value = res.list || [];
      total.value = res.total || 0;
      currentPage.value = params.page || 1;
      return res;
    } catch (err) {
      error.value = err.message || "获取我承接的列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 评价跑腿员
   * @param {object} data - 评价信息
   * @returns {Promise} - 返回评价结果
   */
  const rate = async (data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await rateErrand(data);
      // 评价成功后刷新详情
      await fetchErrandDetail(data.errandId);
      return res;
    } catch (err) {
      error.value = err.message || "评价失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    errandList,
    errandDetail,
    isLoading,
    error,
    total,
    currentPage,
    pageSize,
    fetchErrandList,
    fetchErrandDetail,
    publish,
    update,
    accept,
    finish,
    cancel,
    comment,
    getComments,
    removeComment,
    toggleLike,
    collect,
    getMyPublish,
    getMyRun,
    rate,
  };
});
