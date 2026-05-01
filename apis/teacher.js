import request from "@/utils/request";
import { createClass } from "@/apis/classes";

function toClassPayload(data = {}) {
  return {
    ...data,
    className: data.className || data.name,
  };
}

/**
 * 获取当前老师关联的班级。
 * 文档未提供独立教师班级列表端点，这里通过当前用户 profile 中的 classId 读取班级详情。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 班级列表。
 */
export async function getTeacherClasses() {
  const profile = await request.get("/users/profile");
  const classId = profile.user?.classId;
  if (!classId) return { list: [], total: 0, page: 1, pageSize: 20 };
  const detail = await request.get(`/classes/${classId}`);
  const item = detail.classInfo || detail;
  return { list: item?.id ? [item] : [], total: item?.id ? 1 : 0, page: 1, pageSize: 20 };
}

/**
 * 老师创建班级。
 * @param {Object} data 请求体。
 * @param {string} data.className 班级名称，必填；兼容旧调用的 name。
 * @returns {Promise<Object>} 创建结果。
 */
export function createTeacherClass(data) {
  return createClass(toClassPayload(data));
}

/**
 * 获取班级详情。
 * @param {number|string} classId 班级 ID，必填。
 * @param {Object} [params] 查询参数。
 * @returns {Promise<Object>} 班级详情。
 */
export function getTeacherClassDetail(classId, params = {}) {
  return request.get(`/classes/${classId}`, params);
}

/**
 * 文档未提供班级更新端点。
 * @returns {Promise<Object>} 空结果。
 */
export function updateTeacherClass() {
  return Promise.resolve({ success: false, message: "接口文档未提供班级更新端点" });
}

/**
 * 文档未提供重置邀请码端点。
 * @returns {Promise<Object>} 空结果。
 */
export function resetTeacherClassInviteCode() {
  return Promise.resolve({ success: false, message: "接口文档未提供重置邀请码端点" });
}

/**
 * 获取班级学生。
 * @param {number|string} classId 班级 ID，必填。
 * @param {Object} [params] 查询参数。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 学生分页。
 */
export async function getTeacherClassStudents(classId, params = {}) {
  const res = await request.get(`/classes/${classId}`, params);
  const list = Array.isArray(res.studentList) ? res.studentList : [];
  return { list, total: res.total || list.length, page: res.page || params.page || 1, pageSize: res.pageSize || params.pageSize || 20 };
}

/**
 * 获取班级通知。
 * @param {number|string} classId 班级 ID，必填。
 * @param {Object} [params] 查询参数。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 通知分页。
 */
export async function getTeacherClassNotices(classId, params = {}) {
  const res = await request.get(`/classes/${classId}`, params);
  const list = Array.isArray(res.noticeList) ? res.noticeList : [];
  return { list, total: res.total || list.length, page: res.page || params.page || 1, pageSize: res.pageSize || params.pageSize || 20 };
}

/**
 * 发布班级通知。
 * @param {number|string} classId 班级 ID，必填。
 * @param {Object} data 请求体。
 * @returns {Promise<Object>} 发布结果。
 */
export function createTeacherClassNotice(classId, data) {
  return request.post("/classes/notice", { ...data, classId: Number(classId) });
}

/**
 * 获取班级通知详情。
 * @param {number|string} noticeId 通知 ID，必填。
 * @returns {Promise<Object>} 通知详情。
 */
export function getTeacherNoticeDetail(noticeId) {
  return request.get(`/classes/notices/${noticeId}`);
}

/**
 * 文档未提供通知更新端点。
 * @returns {Promise<Object>} 空结果。
 */
export function updateTeacherNotice() {
  return Promise.resolve({ success: false, message: "接口文档未提供通知更新端点" });
}

/**
 * 文档未提供通知删除端点。
 * @returns {Promise<Object>} 空结果。
 */
export function deleteTeacherNotice() {
  return Promise.resolve({ success: false, message: "接口文档未提供通知删除端点" });
}

/**
 * 获取成绩列表。文档未提供教师按班级成绩端点，使用成绩列表端点。
 * @param {number|string} classId 班级 ID，保留兼容。
 * @param {Object} [params] 查询参数。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 成绩分页。
 */
export function getTeacherClassScores(classId, params = {}) {
  return request.get("/scores", params);
}

/**
 * 文档未提供教师新增成绩端点。
 * @param {number|string} classId 班级 ID，保留兼容。
 * @param {Object} data 请求体，保留兼容。
 * @returns {Promise<Object>} 空结果。
 */
export function createTeacherScore() {
  return Promise.resolve({ success: false, message: "接口文档未提供教师新增成绩端点" });
}

/**
 * 文档未提供教师更新成绩端点。
 * @returns {Promise<Object>} 空结果。
 */
export function updateTeacherScore() {
  return Promise.resolve({ success: false, message: "接口文档未提供教师更新成绩端点" });
}

/**
 * 文档未提供教师删除成绩端点。
 * @returns {Promise<Object>} 空结果。
 */
export function deleteTeacherScore() {
  return Promise.resolve({ success: false, message: "接口文档未提供教师删除成绩端点" });
}

/**
 * 文档未提供教师学生成绩汇总端点。
 * @returns {Promise<Object>} 空结果。
 */
export function getTeacherStudentScores() {
  return Promise.resolve({ student: null, scores: [], statistics: null });
}

/**
 * 获取考试安排。
 * @param {Object} [params] 查询参数。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 考试分页。
 */
export function getTeacherExams(params = {}) {
  return request.get("/exams", params);
}

/**
 * 文档未提供教师创建考试端点。
 * @returns {Promise<Object>} 空结果。
 */
export function createTeacherExam() {
  return Promise.resolve({ success: false, message: "接口文档未提供教师创建考试端点" });
}

/**
 * 获取考试详情。
 * @param {number|string} examId 考试 ID，必填。
 * @returns {Promise<Object>} 考试详情。
 */
export function getTeacherExamDetail(examId) {
  return request.get(`/exams/${examId}`);
}

/**
 * 文档未提供教师更新考试端点。
 * @returns {Promise<Object>} 空结果。
 */
export function updateTeacherExam() {
  return Promise.resolve({ success: false, message: "接口文档未提供教师更新考试端点" });
}

/**
 * 文档未提供教师删除考试端点。
 * @returns {Promise<Object>} 空结果。
 */
export function deleteTeacherExam() {
  return Promise.resolve({ success: false, message: "接口文档未提供教师删除考试端点" });
}

/**
 * 文档未提供批量更新考试学生信息端点。
 * @returns {Promise<Object>} 空结果。
 */
export function updateTeacherExamScores() {
  return Promise.resolve({ success: false, message: "接口文档未提供批量更新考试学生信息端点" });
}
