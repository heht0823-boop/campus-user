import { defineStore } from "pinia";
import { ref } from "vue";
import {
  getEduNoticeList,
  getEduNoticeDetail,
  getEduCourseList,
  submitEduEvaluate,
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

  return {
    noticeList,
    noticeDetail,
    courseList,
    isLoading,
    error,
    fetchNoticeList,
    fetchNoticeDetail,
    fetchCourseList,
    evaluateCourse,
  };
});
