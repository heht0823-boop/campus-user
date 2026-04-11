import { defineStore } from "pinia";
import { ref } from "vue";
import {
  getTimetableList,
  getTodayTimetable,
  getWeekDates,
  importTimetable,
  updateTimetable,
  deleteTimetable,
} from "@/apis/timetable";

/**
 * 课表相关状态管理
 * 使用Pinia组合式API写法
 */
export const useTimetableStore = defineStore("timetable", () => {
  // 状态
  const timetableList = ref([]);
  const todayTimetable = ref([]);
  const weekDates = ref([]);
  const isLoading = ref(false);
  const error = ref(null);

  /**
   * 获取某周课表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回课表数据
   */
  const fetchTimetableList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getTimetableList(params);
      timetableList.value = res?.list || [];
      return res;
    } catch (err) {
      error.value = err.message || "获取课表列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取今日课表
   * @returns {Promise} - 返回今日课程安排
   */
  const fetchTodayTimetable = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getTodayTimetable();
      todayTimetable.value = res?.list || [];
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
      weekDates.value = res?.dates || [];
      return res;
    } catch (err) {
      error.value = err.message || "获取周日期失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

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
      // 导入成功后刷新课表
      await fetchTimetableList({ week: 1 });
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
  const editCourse = async (id, data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await updateTimetable(id, data);
      // 编辑成功后刷新课表
      await fetchTimetableList({ week: 1 });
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
      // 删除成功后刷新课表
      await fetchTimetableList({ week: 1 });
      return res;
    } catch (err) {
      error.value = err.message || "删除课程失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    timetableList,
    todayTimetable,
    weekDates,
    isLoading,
    error,
    fetchTimetableList,
    fetchTodayTimetable,
    fetchWeekDates,
    importCourses,
    editCourse,
    removeCourse,
  };
});
