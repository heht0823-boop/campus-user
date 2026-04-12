import { defineStore } from "pinia";
import { ref } from "vue";
import {
  getSecondhandList,
  getSecondhandDetail,
  publishSecondhand,
  updateSecondhand,
  markSecondhandSold,
  offShelfSecondhand,
  getMyPublishSecondhand,
  getMyCollectSecondhand,
} from "@/apis/secondhand";
import {
  like,
  collect,
  addComment,
  getCommentList,
  deleteComment,
} from "@/apis/common";

/**
 * 二手交易相关状态管理
 * 使用Pinia组合式API写法
 */
export const useSecondhandStore = defineStore("secondhand", () => {
  // 状态
  const secondhandList = ref([]);
  const secondhandDetail = ref(null);
  const isLoading = ref(false);
  const error = ref(null);
  const total = ref(0);
  const currentPage = ref(1);
  const pageSize = ref(10);

  /**
   * 获取二手交易列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回二手交易列表
   */
  const fetchSecondhandList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getSecondhandList(params);
      secondhandList.value = res.list || [];
      total.value = res.total || 0;
      currentPage.value = params.page || 1;
      return res;
    } catch (err) {
      error.value = err.message || "获取二手交易列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取二手交易详情
   * @param {string} secondhandId - 二手交易ID
   * @returns {Promise} - 返回二手交易详情
   */
  const fetchSecondhandDetail = async (secondhandId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getSecondhandDetail(secondhandId);
      secondhandDetail.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取二手交易详情失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 发布二手商品
   * @param {object} data - 二手商品信息
   * @returns {Promise} - 返回发布结果
   */
  const publish = async (data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await publishSecondhand(data);
      // 发布成功后刷新列表
      await fetchSecondhandList({ page: 1, size: 10 });
      return res;
    } catch (err) {
      error.value = err.message || "发布二手商品失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 编辑二手商品
   * @param {object} data - 二手商品信息
   * @returns {Promise} - 返回编辑结果
   */
  const update = async (data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await updateSecondhand(data);
      // 编辑成功后刷新详情和列表
      await fetchSecondhandDetail(data.id);
      await fetchSecondhandList({ page: 1, size: 10 });
      return res;
    } catch (err) {
      error.value = err.message || "编辑二手商品失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 标记商品售出
   * @param {string} secondhandId - 二手商品ID
   * @param {string} [buyerId] - 买家ID(可选)
   * @returns {Promise} - 返回标记结果
   */
  const markSold = async (secondhandId, buyerId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await markSecondhandSold({
        id: secondhandId,
        buyer_id: buyerId,
      });
      // 标记成功后刷新详情和列表
      await fetchSecondhandDetail(secondhandId);
      await fetchSecondhandList({ page: 1, size: 10 });
      return res;
    } catch (err) {
      error.value = err.message || "标记商品售出失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 下架商品
   * @param {string} secondhandId - 二手商品ID
   * @returns {Promise} - 返回下架结果
   */
  const offShelf = async (secondhandId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await offShelfSecondhand({ id: secondhandId });
      // 下架成功后刷新详情和列表
      await fetchSecondhandDetail(secondhandId);
      await fetchSecondhandList({ page: 1, size: 10 });
      return res;
    } catch (err) {
      error.value = err.message || "下架商品失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 发表评论
   * @param {string} secondhandId - 二手商品ID
   * @param {object} data - 评论数据
   * @returns {Promise} - 返回评论结果
   */
  const comment = async (secondhandId, data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await addComment({
        target_id: secondhandId,
        target_type: 3, // 3 二手
        content: data.content,
        parent_id: data.parentId,
        root_id: data.rootId,
      });
      // 评论成功后刷新详情
      await fetchSecondhandDetail(secondhandId);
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
   * @param {string} secondhandId - 二手商品ID
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回评论列表
   */
  const getComments = async (secondhandId, params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getCommentList({
        target_id: secondhandId,
        target_type: 3, // 3 二手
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
   * @param {string} secondhandId - 二手商品ID
   * @returns {Promise} - 返回点赞状态和最新点赞数
   */
  const toggleLike = async (secondhandId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await like({
        target_id: secondhandId,
        target_type: 3, // 3 二手
      });
      // 点赞成功后刷新详情
      await fetchSecondhandDetail(secondhandId);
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
   * @param {string} secondhandId - 二手商品ID
   * @returns {Promise} - 返回收藏状态和最新收藏数
   */
  const collect = async (secondhandId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await collect({
        target_id: secondhandId,
        target_type: 3, // 3 二手
      });
      // 收藏成功后刷新详情
      await fetchSecondhandDetail(secondhandId);
      return res;
    } catch (err) {
      error.value = err.message || "收藏操作失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取我的发布列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回我的发布列表
   */
  const getMyPublish = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getMyPublishSecondhand({
        page: params.page || 1,
        size: params.size || 10,
        status: params.status,
      });
      secondhandList.value = res.list || [];
      total.value = res.total || 0;
      currentPage.value = params.page || 1;
      return res;
    } catch (err) {
      error.value = err.message || "获取我的发布列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取我的收藏列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回我的收藏列表
   */
  const getMyCollect = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getMyCollectSecondhand({
        page: params.page || 1,
        size: params.size || 10,
      });
      secondhandList.value = res.list || [];
      total.value = res.total || 0;
      currentPage.value = params.page || 1;
      return res;
    } catch (err) {
      error.value = err.message || "获取我的收藏列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    secondhandList,
    secondhandDetail,
    isLoading,
    error,
    total,
    currentPage,
    pageSize,
    fetchSecondhandList,
    fetchSecondhandDetail,
    publish,
    update,
    markSold,
    offShelf,
    comment,
    getComments,
    removeComment,
    toggleLike,
    collect,
    getMyPublish,
    getMyCollect,
  };
});
