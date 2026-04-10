import { defineStore, ref } from "pinia";
import {
  getEduNoticeList,
  getEduNoticeDetail,
  getEduCourseList,
  getEduCourseDetail,
  selectEduCourse,
  getEduNotification,
  submitEduEvaluate,
  getEduEvaluateList,
  getEduEvaluateDetail,
} from "@/apis/edu";

/**
 * 教育相关状态管理
 * 使用Pinia组合式API写法
 */
export const useEduStore = defineStore("edu", () => {
  // 状态
  const notices = ref([]);
  const currentNotice = ref(null);
  const courses = ref([]);
  const currentCourse = ref(null);
  const notifications = ref([]);
  const evaluates = ref([]);
  const currentEvaluate = ref(null);
  const isLoading = ref(false);
  const error = ref(null);

  /**
   * 获取公告列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回公告列表
   */
  const fetchNoticeList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getEduNoticeList(params);
      notices.value = res.list;
      return res;
    } catch (err) {
      error.value = err.message || "获取公告列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取公告详情
   * @param {string} id - 公告ID
   * @returns {Promise} - 返回公告详情
   */
  const fetchNoticeDetail = async (id) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getEduNoticeDetail(id);
      currentNotice.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取公告详情失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取选课列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回选课列表
   */
  const fetchCourseList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getEduCourseList(params);
      courses.value = res.list;
      return res;
    } catch (err) {
      error.value = err.message || "获取选课列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取选课详情
   * @param {string} courseId - 课程ID
   * @returns {Promise} - 返回选课详情
   */
  const fetchCourseDetail = async (courseId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getEduCourseDetail(courseId);
      currentCourse.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取选课详情失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 确认选课
   * @param {string} courseId - 课程ID
   * @returns {Promise} - 返回选课结果
   */
  const selectCourse = async (courseId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await selectEduCourse(courseId);
      return res;
    } catch (err) {
      error.value = err.message || "选课失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取教务通知
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回教务通知
   */
  const fetchNotification = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getEduNotification(params);
      notifications.value = res.list;
      return res;
    } catch (err) {
      error.value = err.message || "获取教务通知失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 提交评教
   * @param {string} courseId - 课程ID
   * @param {object} data - 评教数据
   * @returns {Promise} - 返回评教结果
   */
  const submitEvaluate = async (courseId, data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await submitEduEvaluate(courseId, data);
      return res;
    } catch (err) {
      error.value = err.message || "提交评教失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取评教列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回评教列表
   */
  const fetchEvaluateList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getEduEvaluateList(params);
      evaluates.value = res.list;
      return res;
    } catch (err) {
      error.value = err.message || "获取评教列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取评教详情
   * @param {string} id - 评教ID
   * @returns {Promise} - 返回评教详情
   */
  const fetchEvaluateDetail = async (id) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getEduEvaluateDetail(id);
      currentEvaluate.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取评教详情失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    notices,
    currentNotice,
    courses,
    currentCourse,
    notifications,
    evaluates,
    currentEvaluate,
    isLoading,
    error,
    fetchNoticeList,
    fetchNoticeDetail,
    fetchCourseList,
    fetchCourseDetail,
    selectCourse,
    fetchNotification,
    submitEvaluate,
    fetchEvaluateList,
    fetchEvaluateDetail,
  };
});
