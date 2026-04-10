import request from "@/utils/request";

/**
 * 上传单张图片
 * @param {string} filePath - 图片文件路径
 * @returns {Promise} - 返回上传结果，包含图片URL
 */
export function uploadImage(filePath) {
  return request.upload("/upload/image", { file: filePath });
}

/**
 * 上传多张图片
 * @param {Array<string>} filePaths - 图片文件路径数组
 * @returns {Promise} - 返回上传结果，包含图片URL数组
 */
export function uploadImages(filePaths) {
  return request.upload("/upload/images", { files: filePaths });
}
