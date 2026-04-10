import { defineStore, ref } from "pinia";
import {
  importTimetable,
  updateTimetable,
  deleteTimetable,
  getTimetableList,
  getTodayTimetable,
  getWeekDates,
} from "@/apis/timetable";

/**
 * 课表相关状态管理
 * 使用Pinia组合式API写法
 */
export const useTimetableStore = defineStore("timetable", () => {
  // 状态
  const courses = ref([]);
  const todayCourses = ref([]);
  const weekDates = ref(null);
  const isLoading = ref(false);
  const error = ref(null);

  /**
   * 导入课程
   * @param {object} data - 课程数据
   * @returns {Promise} - 返回导入结果
   */
  const importCourses = async (data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await importTimetable(data);
      return res;
    } catch (err) {
      error.value = err.message || "导入课程失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 编辑课程
   * @param {string} id - 课程ID
   * @param {object} data - 课程信息
   * @returns {Promise} - 返回编辑结果
   */
  const updateCourse = async (id, data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await updateTimetable(id, data);
      return res;
    } catch (err) {
      error.value = err.message || "编辑课程失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 删除课程
   * @param {string} id - 课程ID
   * @returns {Promise} - 返回删除结果
   */
  const removeCourse = async (id) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await deleteTimetable(id);
      return res;
    } catch (err) {
      error.value = err.message || "删除课程失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取某周课表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回课表数据
   */
  const fetchList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getTimetableList(params);
      courses.value = res.courses;
      return res;
    } catch (err) {
      error.value = err.message || "获取某周课表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取今日课表
   * @returns {Promise} - 返回今日课程安排
   */
  const fetchToday = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getTodayTimetable();
      todayCourses.value = res.courses;
      return res;
    } catch (err) {
      error.value = err.message || "获取今日课表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取某周日期
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回该周周一到周五的具体日期
   */
  const fetchWeekDates = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getWeekDates(params);
      weekDates.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取某周日期失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    courses,
    todayCourses,
    weekDates,
    isLoading,
    error,
    importCourses,
    updateCourse,
    removeCourse,
    fetchList,
    fetchToday,
    fetchWeekDates,
  };
});
