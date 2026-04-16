import { defineStore } from "pinia";
import { ref } from "vue";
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
 * 教务相关状态管理
 * 使用Pinia组合式API写法
 */
export const useEduStore = defineStore("edu", () => {
  // 状态
  const noticeList = ref([]);
  const noticeDetail = ref(null);
  const courseList = ref([]);
  const courseDetail = ref(null);
  const notificationList = ref([]);
  const evaluateList = ref([]);
  const evaluateDetail = ref(null);
  const isLoading = ref(false);
  const error = ref(null);

  /**
   * 获取教务公告列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回公告列表
   */
  const fetchNoticeList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getEduNoticeList(params);
      noticeList.value = res.list;
      return res;
    } catch (err) {
      error.value = err.message || "获取教务公告列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取公告详情
   * @param {string} noticeId - 公告ID
   * @returns {Promise} - 返回公告详情
   */
  const fetchNoticeDetail = async (noticeId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getEduNoticeDetail(noticeId);
      noticeDetail.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取公告详情失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取课程列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回课程列表
   */
  const fetchCourseList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getEduCourseList(params);
      courseList.value = res.list;
      return res;
    } catch (err) {
      error.value = err.message || "获取课程列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取课程详情
   * @param {string} courseId - 课程ID
   * @returns {Promise} - 返回课程详情
   */
  const fetchCourseDetail = async (courseId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getEduCourseDetail(courseId);
      courseDetail.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取课程详情失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 选择课程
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
   * @returns {Promise} - 返回通知列表
   */
  const fetchNotificationList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getEduNotification(params);
      notificationList.value = res.list;
      return res;
    } catch (err) {
      error.value = err.message || "获取教务通知失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 提交课程评价
   * @param {string} courseId - 课程ID
   * @param {object} data - 评价信息
   * @returns {Promise} - 返回评价结果
   */
  const evaluateCourse = async (courseId, data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await submitEduEvaluate(courseId, data);
      return res;
    } catch (err) {
      error.value = err.message || "提交课程评价失败";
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
      evaluateList.value = res.list;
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
   * @param {string} evaluateId - 评教ID
   * @returns {Promise} - 返回评教详情
   */
  const fetchEvaluateDetail = async (evaluateId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getEduEvaluateDetail(evaluateId);
      evaluateDetail.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取评教详情失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    noticeList,
    noticeDetail,
    courseList,
    courseDetail,
    notificationList,
    evaluateList,
    evaluateDetail,
    isLoading,
    error,
    fetchNoticeList,
    fetchNoticeDetail,
    fetchCourseList,
    fetchCourseDetail,
    selectCourse,
    fetchNotificationList,
    evaluateCourse,
    fetchEvaluateList,
    fetchEvaluateDetail,
  };
});
