import request from "@/utils/request";

/**
 * 检测选课冲突。
 * @param {Object} data 请求体。
 * @param {number} data.courseId 待检测课程 ID，必填。
 * @returns {Promise<{hasConflict:boolean,conflicts:Array}>} 冲突检测结果。
 */
export function checkCourseConflict(data) {
  return request.post("/courses/check-conflict", data);
}

/**
 * 更新课程冲突状态。
 * @param {number|string} id 冲突记录 ID，必填。
 * @param {Object} data 请求体。
 * @param {number} data.status 状态：0待解决 1已解决 2忽略，必填。
 * @returns {Promise<Object>} 更新结果。
 */
export function updateCourseConflict(id, data) {
  return request.put(`/courses/conflicts/${id}`, data);
}

/**
 * 获取选修课列表。
 * @param {Object} [params] 查询参数。
 * @param {number} [params.page=1] 页码。
 * @param {number} [params.pageSize=20] 每页数量。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number,creditStats:Object}>} 选修课分页。
 */
export function getElectives(params = {}) {
  return request.get("/courses/electives", params);
}

/**
 * 获取我的课表。
 * @param {Object} [params] 查询参数。
 * @param {string} [params.semester] 学期。
 * @returns {Promise<{list:Array}>} 课表列表。
 */
export function getMyTimetables(params = {}) {
  return request.get("/courses/timetables/my", params);
}

/**
 * 导入课表。
 * @param {Object} data 请求体。
 * @param {Array<{name:string}>} data.courseData 课程数组，必填；按课程名称匹配系统课程。
 * @returns {Promise<{success:number,failed:number,errors:Array}>} 导入结果。
 */
export function importTimetables(data) {
  return request.post("/courses/timetables/import", data);
}

/**
 * 获取课程评价列表。
 * @param {Object} [params] 查询参数。
 * @param {"all"|"pending"|"evaluated"} [params.filterType] 评价筛选。
 * @param {string} [params.semester] 学期。
 * @param {number} [params.page=1] 页码。
 * @param {number} [params.pageSize=20] 每页数量。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 评价分页。
 */
export function getEvaluations(params = {}) {
  return request.get("/courses/evaluations", params);
}

/**
 * 获取课程详情。
 * @param {number|string} courseId 课程 ID，必填。
 * @returns {Promise<Object>} 课程详情。
 */
export function getCourseDetail(courseId) {
  return request.get(`/courses/${courseId}`);
}

/**
 * 选修课程。
 * @param {number|string} courseId 课程 ID，必填。
 * @returns {Promise<Object>} 选课结果。
 */
export function selectCourse(courseId, data = {}) {
  return request.post(`/courses/${courseId}/select`, data);
}

/** 退选选修课。 */
export function dropCourse(courseId, data = {}) {
  return request.post(`/courses/${courseId}/drop`, data);
}

/**
 * 提交课程评价。
 * @param {number|string} courseId 课程 ID，必填。
 * @param {Object} data 请求体。
 * @param {number} data.score 评分，1-5。
 * @param {string} [data.content] 评价内容。
 * @returns {Promise<Object>} 评价结果。
 */
export function submitCourseEvaluation(courseId, data) {
  return request.post(`/courses/${courseId}/evaluation`, data);
}
