import request from "@/utils/request";

/**
 * 获取公告列表。
 * @param {Object} [params] 查询参数。
 * @param {number} [params.page=1] 页码。
 * @param {number} [params.pageSize=20] 每页数量。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 公告分页。
 */
export function getAnnouncements(params = {}) {
  return request.get("/announcements", params);
}

/**
 * 获取公告详情，成功查询后后端会自增浏览量。
 * @param {number|string} id 公告 ID，必填。
 * @returns {Promise<Object>} 公告详情。
 */
export function getAnnouncementDetail(id) {
  return request.get(`/announcements/${id}`);
}
