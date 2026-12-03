import request from "@/utils/request";

/**
 * 上传单个文件。
 * @param {Object} formData 上传数据。
 * @param {string} formData.file 本地文件路径，必填。
 * @param {number} [formData.type] 文件类型：1图片 2视频 3文档。
 * @param {number} [formData.businessType] 关联业务类型。
 * @param {number} [formData.businessId] 关联业务 ID。
 * @returns {Promise<{id:number,url:string,fileName:string,fileSize:number}>} 上传结果。
 */
export function uploadFile(formData, options) {
  return request.upload("/upload/upload", formData, options);
}
