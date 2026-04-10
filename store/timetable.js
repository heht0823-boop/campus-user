import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getTimetableList, getTimetableDetail, createTimetable, updateTimetable } from '@/apis/timetable'

/**
 * 课表相关状态管理
 * 使用Pinia组合式API写法
 */
export const useTimetableStore = defineStore('timetable', () => {
  // 状态
  const timetableList = ref([])
  const timetableDetail = ref(null)
  const isLoading = ref(false)
  const error = ref(null)

  /**
   * 获取课表列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回课表列表
   */
  const fetchTimetableList = async (params) => {
    isLoading.value = true
    error.value = null
    try {
      const res = await getTimetableList(params)
      timetableList.value = res.list
      return res
    } catch (err) {
      error.value = err.message || '获取课表列表失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 获取课表详情
   * @param {string} timetableId - 课表ID
   * @returns {Promise} - 返回课表详情
   */
  const fetchTimetableDetail = async (timetableId) => {
    isLoading.value = true
    error.value = null
    try {
      const res = await getTimetableDetail(timetableId)
      timetableDetail.value = res
      return res
    } catch (err) {
      error.value = err.message || '获取课表详情失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 创建课表
   * @param {object} data - 课表信息
   * @returns {Promise} - 返回创建结果
   */
  const create = async (data) => {
    isLoading.value = true
    error.value = null
    try {
      const res = await createTimetable(data)
      // 创建成功后刷新列表
      await fetchTimetableList({ page: 1, limit: 10 })
      return res
    } catch (err) {
      error.value = err.message || '创建课表失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 更新课表
   * @param {object} data - 课表更新信息
   * @returns {Promise} - 返回更新结果
   */
  const update = async (data) => {
    isLoading.value = true
    error.value = null
    try {
      const res = await updateTimetable(data)
      // 更新成功后刷新详情
      await fetchTimetableDetail(data.id)
      // 刷新列表
      await fetchTimetableList({ page: 1, limit: 10 })
      return res
    } catch (err) {
      error.value = err.message || '更新课表失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  return {
    timetableList,
    timetableDetail,
    isLoading,
    error,
    fetchTimetableList,
    fetchTimetableDetail,
    create,
    update
  }
})
