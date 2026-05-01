import request from "@/utils/request";
import { isLocalUploadPath } from "@/utils/upload";

/**
 * 获取班级详情。
 * @param {number|string} classId 班级 ID，必填。
 * @param {Object} [params] 查询参数。
 * @param {number} [params.page=1] 通知分页页码。
 * @param {number} [params.pageSize=20] 通知分页每页数量。
 * @returns {Promise<{classInfo:Object,noticeList:Array,studentList:Array,total:number,page:number,pageSize:number}>} 班级详情。
 */
export function getClassDetail(classId, params = {}) {
  return request.get(`/classes/${classId}`, params);
}

/**
 * 创建班级，仅老师账号可成功创建。
 * @param {Object} data 请求体。
 * @param {string} data.className 班级名称，必填。
 * @param {string} data.major 专业，必填。
 * @param {string} data.semester 学期，必填。
 * @param {string} data.college 学院，必填。
 * @param {string} [data.avatar] 班级头像。
 * @param {string} [data.expireTime] 邀请码过期时间。
 * @param {number} [data.useLimit] 邀请码使用上限。
 * @returns {Promise<Object>} 创建结果。
 */
export function createClass(data) {
  if (isLocalUploadPath(data?.avatar)) {
    const { avatar, ...restData } = data;
    return request.upload("/classes", { ...restData, file: avatar }, { fieldName: "avatar" });
  }
  return request.post("/classes", data);
}

/**
 * 通过邀请码加入班级。
 * @param {Object} data 请求体。
 * @param {string} data.inviteCode 邀请码，必填。
 * @returns {Promise<{classId:number,className:string,message:string}>} 加入结果。
 */
export function joinClass(data) {
  return request.post("/classes/join", data);
}

/**
 * 发布班级公告。
 * @param {Object} data 请求体。
 * @param {number} data.classId 班级 ID，必填。
 * @param {string} data.title 标题，必填。
 * @param {string} data.content 内容，必填。
 * @param {string} [data.type] 通知类型。
 * @param {string} [data.location] 地点。
 * @returns {Promise<Object>} 发布结果。
 */
export function publishClassNotice(data) {
  return request.post("/classes/notice", data);
}

/**
 * 获取班级通知详情。
 * @param {number|string} noticeId 通知 ID，必填。
 * @returns {Promise<Object>} 通知详情。
 */
export function getClassNoticeDetail(noticeId) {
  return request.get(`/classes/notices/${noticeId}`);
}
