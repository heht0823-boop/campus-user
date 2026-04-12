import { defineStore } from "pinia";
import { ref } from "vue";
import {
  getLostFoundList,
  getLostFoundDetail,
  publishLostFound,
  updateLostFound,
  completeLostFound,
  closeLostFound,
  getMyLostFoundList,
} from "@/apis/lostFound";
import {
  like,
  collect,
  addComment,
  getCommentList,
  deleteComment,
} from "@/apis/common";

/**
 * 失物招领相关状态管理
 * 使用Pinia组合式API写法
 */
export const useLostFoundStore = defineStore("lostFound", () => {
  // 状态
  const lostFoundList = ref([]);
  const lostFoundDetail = ref(null);
  const isLoading = ref(false);
  const error = ref(null);
  const total = ref(0);
  const currentPage = ref(1);
  const pageSize = ref(10);

  /**
   * 获取失物招领列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回失物招领列表
   */
  const fetchLostFoundList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getLostFoundList(params);
      lostFoundList.value = res.list || [];
      total.value = res.total || 0;
      currentPage.value = params.page || 1;
      return res;
    } catch (err) {
      error.value = err.message || "获取失物招领列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取失物招领详情
   * @param {string} lostFoundId - 失物招领ID
   * @returns {Promise} - 返回失物招领详情
   */
  const fetchLostFoundDetail = async (lostFoundId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getLostFoundDetail(lostFoundId);
      lostFoundDetail.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取失物招领详情失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 发布失物招领
   * @param {object} data - 失物招领信息
   * @returns {Promise} - 返回发布结果
   */
  const publish = async (data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await publishLostFound(data);
      // 发布成功后刷新列表
      await fetchLostFoundList({ page: 1, size: 10 });
      return res;
    } catch (err) {
      error.value = err.message || "发布失物招领失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 编辑失物招领
   * @param {object} data - 失物招领信息
   * @returns {Promise} - 返回编辑结果
   */
  const update = async (data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await updateLostFound(data);
      // 编辑成功后刷新详情和列表
      await fetchLostFoundDetail(data.id);
      await fetchLostFoundList({ page: 1, size: 10 });
      return res;
    } catch (err) {
      error.value = err.message || "编辑失物招领失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 标记失物招领完成
   * @param {string} lostFoundId - 失物招领ID
   * @returns {Promise} - 返回标记结果
   */
  const complete = async (lostFoundId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await completeLostFound({ id: lostFoundId });
      // 标记成功后刷新详情和列表
      await fetchLostFoundDetail(lostFoundId);
      await fetchLostFoundList({ page: 1, size: 10 });
      return res;
    } catch (err) {
      error.value = err.message || "标记失物招领完成失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 关闭/删除失物招领
   * @param {string} lostFoundId - 失物招领ID
   * @returns {Promise} - 返回关闭结果
   */
  const close = async (lostFoundId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await closeLostFound({ id: lostFoundId });
      // 关闭成功后刷新详情和列表
      await fetchLostFoundDetail(lostFoundId);
      await fetchLostFoundList({ page: 1, size: 10 });
      return res;
    } catch (err) {
      error.value = err.message || "关闭失物招领失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 发表评论
   * @param {string} lostFoundId - 失物招领ID
   * @param {object} data - 评论数据
   * @returns {Promise} - 返回评论结果
   */
  const comment = async (lostFoundId, data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await addComment({
        target_id: lostFoundId,
        target_type: 1, // 1 失物
        content: data.content,
        parent_id: data.parentId,
        root_id: data.rootId,
      });
      // 评论成功后刷新详情
      await fetchLostFoundDetail(lostFoundId);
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
   * @param {string} lostFoundId - 失物招领ID
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回评论列表
   */
  const getComments = async (lostFoundId, params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getCommentList({
        target_id: lostFoundId,
        target_type: 1, // 1 失物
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
   * @param {string} targetId - 目标ID
   * @param {number} targetType - 目标类型 (1 失物 / 4 评论)
   * @returns {Promise} - 返回点赞状态和最新点赞数
   */
  const toggleLike = async (targetId, targetType = 1) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await like({
        target_id: targetId,
        target_type: targetType,
      });
      // 点赞成功后刷新详情（如果是失物招领）
      if (targetType === 1) {
        await fetchLostFoundDetail(targetId);
      }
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
   * @param {string} lostFoundId - 失物招领ID
   * @returns {Promise} - 返回收藏状态和最新收藏数
   */
  const collect = async (lostFoundId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await collect({
        target_id: lostFoundId,
        target_type: 1, // 1 失物
      });
      // 收藏成功后刷新详情
      await fetchLostFoundDetail(lostFoundId);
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
  const getMyList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getMyLostFoundList({
        page: params.page || 1,
        size: params.size || 10,
        status: params.status,
      });
      lostFoundList.value = res.list || [];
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

  return {
    lostFoundList,
    lostFoundDetail,
    isLoading,
    error,
    total,
    currentPage,
    pageSize,
    fetchLostFoundList,
    fetchLostFoundDetail,
    publish,
    update,
    complete,
    close,
    comment,
    getComments,
    removeComment,
    toggleLike,
    collect,
    getMyList,
  };
});
