import { defineStore } from 'pinia'
import { ref } from 'vue'
import { uploadImage, uploadImages } from '@/apis/upload'

/**
 * 上传相关状态管理
 * 使用Pinia组合式API写法
 */
export const useUploadStore = defineStore('upload', () => {
  // 状态
  const uploadProgress = ref(0)
  const isLoading = ref(false)
  const error = ref(null)

  /**
   * 上传单个图片
   * @param {string} filePath - 图片文件路径
   * @param {object} options - 上传选项
   * @returns {Promise} - 返回上传结果
   */
  const uploadSingleImage = async (filePath, options = {}) => {
    isLoading.value = true
    error.value = null
    uploadProgress.value = 0
    try {
      const res = await uploadImage(filePath, options)
      return res
    } catch (err) {
      error.value = err.message || '上传图片失败'
      throw err
    } finally {
      isLoading.value = false
      uploadProgress.value = 0
    }
  }

  /**
   * 上传多个图片
   * @param {array} filePaths - 图片文件路径数组
   * @param {object} options - 上传选项
   * @returns {Promise} - 返回上传结果
   */
  const uploadMultipleImages = async (filePaths, options = {}) => {
    isLoading.value = true
    error.value = null
    uploadProgress.value = 0
    try {
      const res = await uploadImages(filePaths, options)
      return res
    } catch (err) {
      error.value = err.message || '上传图片失败'
      throw err
    } finally {
      isLoading.value = false
      uploadProgress.value = 0
    }
  }

  return {
    uploadProgress,
    isLoading,
    error,
    uploadSingleImage,
    uploadMultipleImages
  }
})
