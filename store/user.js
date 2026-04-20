import { defineStore } from "pinia";
import { ref } from "vue";
import {
  getUserComments,
  deleteUserComment,
  getUserProfile,
  updateUserProfile,
  submitUserIdentify,
  getUserIdentifyStatus,
  userJoinClass,
  getUserClassInfo,
  getUserOrders,
  getUserOrderDetail,
  getMyCollectList,
} from "@/apis/user";

/**
 * 用户相关状态管理
 * 使用Pinia组合式API写法
 */
export const useUserStore = defineStore("user", () => {
  // 状态
  const profile = ref(null);
  const comments = ref([]);
  const identifyStatus = ref(0);
  const stats = ref(null);
  const classInfo = ref(null);
  const orders = ref([]);
  const orderDetail = ref(null);
  const collections = ref([]);
  const isLoading = ref(false);
  const error = ref(null);

  /**
   * 获取我的评论列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回评论列表
   */
  const fetchComments = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getUserComments(params);
      comments.value = res.list;
      return res;
    } catch (err) {
      error.value = err.message || "获取我的评论列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 删除我的评论
   * @param {string} commentId - 评论ID
   * @returns {Promise} - 返回删除结果
   */
  const removeComment = async (commentId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await deleteUserComment(commentId);
      // 删除成功后刷新评论列表
      await fetchComments({ page: 1, limit: 10 });
      return res;
    } catch (err) {
      error.value = err.message || "删除我的评论失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取个人信息
   * @returns {Promise} - 返回用户详细信息
   */
  const fetchProfile = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getUserProfile();
      profile.value = res;
      // 从个人信息中提取统计数据
      if (res && res.stats) {
        stats.value = res.stats;
      }
      console.log("获取个人信息成功:", res);
      return res;
    } catch (err) {
      error.value = err.message || "获取个人信息失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 修改个人信息
   * @param {object} data - 用户信息
   * @returns {Promise} - 返回更新结果
   */
  const updateProfile = async (data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await updateUserProfile(data);
      // 更新成功后刷新个人信息
      await fetchProfile();
      return res;
    } catch (err) {
      error.value = err.message || "修改个人信息失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 提交实名认证
   * @param {object} data - 认证信息
   * @returns {Promise} - 返回认证提交结果
   */
  const submitIdentify = async (data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await submitUserIdentify(data);
      // 提交成功后刷新认证状态
      await fetchIdentifyStatus();
      return res;
    } catch (err) {
      error.value = err.message || "提交实名认证失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 查询认证状态
   * @returns {Promise} - 返回认证状态
   */
  const fetchIdentifyStatus = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getUserIdentifyStatus();
      identifyStatus.value = res.status;
      return res;
    } catch (err) {
      error.value = err.message || "查询认证状态失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 加入班级
   * @param {object} data - 班级信息
   * @returns {Promise} - 返回加入结果
   */
  const joinClass = async (data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await userJoinClass(data);
      // 加入成功后刷新班级信息
      await fetchClassInfo({ semester: data.semester });
      return res;
    } catch (err) {
      error.value = err.message || "加入班级失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取班级信息
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回班级详情
   */
  const fetchClassInfo = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getUserClassInfo(params);
      classInfo.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取班级信息失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取用户订单列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回订单列表
   */
  const fetchOrders = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getUserOrders(params);
      orders.value = res.list;
      return res;
    } catch (err) {
      error.value = err.message || "获取订单列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取订单详情
   * @param {string} id - 订单ID
   * @returns {Promise} - 返回订单详情
   */
  const fetchOrderDetail = async (id) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getUserOrderDetail(id);
      orderDetail.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取订单详情失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 聚合用户收藏
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回收藏列表
   */
  const fetchCollections = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getMyCollectList(params);
      collections.value = res.data.list;
      return res;
    } catch (err) {
      error.value = err.message || "获取收藏列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 清除用户数据（退出登录时调用）
   */
  const clearUserData = () => {
    profile.value = null;
    comments.value = [];
    identifyStatus.value = 0;
    stats.value = null;
    classInfo.value = null;
    orders.value = [];
    orderDetail.value = null;
    collections.value = [];
    isLoading.value = false;
    error.value = null;
  };

  return {
    profile,
    comments,
    identifyStatus,
    stats,
    classInfo,
    orders,
    orderDetail,
    collections,
    isLoading,
    error,
    fetchComments,
    removeComment,
    fetchProfile,
    updateProfile,
    submitIdentify,
    fetchIdentifyStatus,
    joinClass,
    fetchClassInfo,
    fetchOrders,
    fetchOrderDetail,
    fetchCollections,
    clearUserData,
  };
});
