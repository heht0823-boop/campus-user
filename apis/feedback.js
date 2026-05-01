import request from "@/utils/request";
import { splitUploadFiles } from "@/utils/upload";

/**
 * 获取反馈列表。
 * @param {Object} [params] 查询参数。
 * @param {number} [params.page=1] 页码。
 * @param {number} [params.pageSize=20] 每页数量。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 反馈分页。
 */
export function getFeedbacks(params = {}) {
  return request.get("/feedbacks", params);
}

/**
 * 获取反馈详情。
 * @param {number|string} id 反馈 ID，必填。
 * @returns {Promise<Object>} 反馈详情。
 */
export function getFeedbackDetail(id) {
  return request.get(`/feedbacks/${id}`);
}

/**
 * 提交反馈。
 * @param {Object} data 请求体。
 * @param {string} data.title 标题，必填。
 * @param {string} data.content 内容，必填。
 * @param {string} [data.feedbackType] 反馈类型，后端写入 handleDepartment。
 * @param {Array<string>} [data.imageList] 图片 URL 数组。
 * @returns {Promise<Object>} 提交结果。
 */
export function createFeedback(data) {
  const { imageList, images, files, ...restData } = data || {};
  const candidates = Array.isArray(files)
    ? files
    : Array.isArray(images)
      ? images
      : Array.isArray(imageList)
        ? imageList
        : [];
  const { localFiles, remoteUrls } = splitUploadFiles(candidates);
  if (localFiles.length) {
    return request.upload("/feedbacks", {
      ...restData,
      imageList: remoteUrls.length ? JSON.stringify(remoteUrls) : undefined,
      files: localFiles,
    });
  }
  return request.post("/feedbacks", data);
}

/**
 * 提交反馈满意度。
 * @param {Object} data 请求体。
 * @param {number} data.feedbackId 反馈 ID，必填。
 * @param {number} data.satisfaction 满意度值，必填。
 * @returns {Promise<{id:number,satisfaction:number,message:string}>} 满意度提交结果。
 */
export function submitFeedbackSatisfaction(data) {
  return request.put("/feedbacks/satisfaction", data);
}
