import request from "@/utils/request";

/**
 * 获取当前老师管理的班级。
 * @returns {Promise<{list:Array}>} 班级列表。
 */
export function getTeacherClasses() {
  return request.get("/teacher/classes/my");
}

/**
 * 老师创建班级。
 * @param {Object} data 请求体。
 * @param {string} data.name 班级名称，必填。
 * @param {string} data.major 专业，必填。
 * @param {string} data.semester 学期，必填。
 * @param {string} data.college 学院，必填。
 * @param {string} [data.avatar] 班级头像。
 * @param {number} [data.useLimit] 邀请码使用上限。
 * @param {string} [data.expireTime] 邀请码过期时间。
 * @returns {Promise<Object>} 创建结果。
 */
export function createTeacherClass(data) {
  return request.post("/teacher/classes/create", data);
}

/**
 * 获取老师班级详情。
 * @param {number|string} classId 班级 ID，必填。
 * @returns {Promise<Object>} 班级详情。
 */
export function getTeacherClassDetail(classId) {
  return request.get(`/teacher/classes/${classId}`);
}

/**
 * 更新老师班级。
 * @param {number|string} classId 班级 ID，必填。
 * @param {Object} data 请求体，字段均可选。
 * @returns {Promise<Object>} 更新后的班级。
 */
export function updateTeacherClass(classId, data) {
  return request.put(`/teacher/classes/${classId}`, data);
}

/**
 * 重置老师班级邀请码。
 * @param {number|string} classId 班级 ID，必填。
 * @returns {Promise<{success:boolean,message:string,inviteCode:string}>} 重置结果。
 */
export function resetTeacherClassInviteCode(classId) {
  return request.put(`/teacher/classes/${classId}/reset-invite-code`);
}

/**
 * 获取班级学生。
 * @param {number|string} classId 班级 ID，必填。
 * @param {Object} [params] 查询参数。
 * @param {number} [params.page=1] 页码。
 * @param {number} [params.pageSize=20] 每页数量。
 * @param {string} [params.keyword] 姓名或学号关键词。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 学生分页。
 */
export function getTeacherClassStudents(classId, params = {}) {
  return request.get(`/teacher/classes/${classId}/students`, params);
}

/**
 * 获取班级通知。
 * @param {number|string} classId 班级 ID，必填。
 * @param {Object} [params] 查询参数。
 * @param {number} [params.page=1] 页码。
 * @param {number} [params.pageSize=20] 每页数量。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 通知分页。
 */
export function getTeacherClassNotices(classId, params = {}) {
  return request.get(`/teacher/notices/class/${classId}`, params);
}

/**
 * 发布班级通知。
 * @param {number|string} classId 班级 ID，必填。
 * @param {Object} data 请求体。
 * @param {string} data.title 标题，必填。
 * @param {string} data.content 内容，必填。
 * @param {string} [data.type] 通知类型。
 * @param {string} [data.location] 地点。
 * @returns {Promise<Object>} 发布结果。
 */
export function createTeacherClassNotice(classId, data) {
  return request.post(`/teacher/notices/class/${classId}`, data);
}

/**
 * 获取老师通知详情。
 * @param {number|string} noticeId 通知 ID，必填。
 * @returns {Promise<Object>} 通知详情。
 */
export function getTeacherNoticeDetail(noticeId) {
  return request.get(`/teacher/notices/${noticeId}`);
}

/**
 * 更新老师通知。
 * @param {number|string} noticeId 通知 ID，必填。
 * @param {Object} data 请求体，字段均可选。
 * @returns {Promise<Object>} 更新后的通知。
 */
export function updateTeacherNotice(noticeId, data) {
  return request.put(`/teacher/notices/${noticeId}`, data);
}

/**
 * 删除老师通知。
 * @param {number|string} noticeId 通知 ID，必填。
 * @returns {Promise<{success:boolean,message:string}>} 删除结果。
 */
export function deleteTeacherNotice(noticeId) {
  return request.delete(`/teacher/notices/${noticeId}`);
}

/**
 * 获取班级成绩。
 * @param {number|string} classId 班级 ID，必填。
 * @param {Object} [params] 查询参数。
 * @param {number} [params.page=1] 页码。
 * @param {number} [params.pageSize=20] 每页数量。
 * @param {number} [params.courseId] 课程 ID。
 * @param {string} [params.keyword] 学生姓名或学号关键词。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 成绩分页。
 */
export function getTeacherClassScores(classId, params = {}) {
  return request.get(`/teacher/scores/class/${classId}`, params);
}

/**
 * 新增班级成绩。
 * @param {number|string} classId 班级 ID，必填。
 * @param {Object} data 请求体。
 * @param {number} data.userId 学生用户 ID，必填。
 * @param {number} data.courseId 课程 ID，必填。
 * @param {string} data.semester 学期，必填。
 * @param {number} [data.score] 总评成绩。
 * @param {number} [data.credit] 学分，不传默认取课程学分。
 * @param {number} [data.usualScore] 平时成绩。
 * @param {number} [data.midScore] 期中成绩。
 * @param {number} [data.finalScore] 期末成绩。
 * @param {number} [data.usualWeight] 平时权重。
 * @param {number} [data.midWeight] 期中权重。
 * @param {number} [data.finalWeight] 期末权重。
 * @param {number} [data.classRank] 班级排名。
 * @param {string} [data.teacherComment] 教师评语。
 * @returns {Promise<Object>} 新增成绩。
 */
export function createTeacherScore(classId, data) {
  return request.post(`/teacher/scores/class/${classId}`, data);
}

/**
 * 更新老师成绩。
 * @param {number|string} scoreId 成绩 ID，必填。
 * @param {Object} data 请求体，字段同新增成绩，均可选。
 * @returns {Promise<Object>} 更新后的成绩。
 */
export function updateTeacherScore(scoreId, data) {
  return request.put(`/teacher/scores/${scoreId}`, data);
}

/**
 * 删除老师成绩。
 * @param {number|string} scoreId 成绩 ID，必填。
 * @returns {Promise<{success:boolean,message:string}>} 删除结果。
 */
export function deleteTeacherScore(scoreId) {
  return request.delete(`/teacher/scores/${scoreId}`);
}

/**
 * 获取班级单个学生成绩汇总。
 * @param {number|string} classId 班级 ID，必填。
 * @param {number|string} userId 学生用户 ID，必填。
 * @returns {Promise<{student:Object,scores:Array,statistics:Object}>} 学生成绩汇总。
 */
export function getTeacherStudentScores(classId, userId) {
  return request.get(`/teacher/scores/class/${classId}/student/${userId}`);
}

/**
 * 获取老师考试安排。
 * @param {Object} [params] 查询参数。
 * @param {number} [params.page=1] 页码。
 * @param {number} [params.pageSize=20] 每页数量。
 * @param {number} [params.courseId] 课程 ID。
 * @param {"upcoming"|"ended"} [params.status] 考试状态。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 考试分页。
 */
export function getTeacherExams(params = {}) {
  return request.get("/teacher/exams/my", params);
}

/**
 * 老师创建考试。
 * @param {Object} data 请求体。
 * @param {number} data.courseId 课程 ID，必填。
 * @param {string} data.examDate 考试日期，必填。
 * @param {string} data.examTime 考试时间段，必填。
 * @param {string} data.location 考试地点，必填。
 * @param {number} [data.classId] 班级 ID。
 * @returns {Promise<Object>} 创建结果。
 */
export function createTeacherExam(data) {
  return request.post("/teacher/exams/create", data);
}

/**
 * 获取老师考试详情。
 * @param {number|string} examId 考试 ID，必填。
 * @returns {Promise<Object>} 考试详情。
 */
export function getTeacherExamDetail(examId) {
  return request.get(`/teacher/exams/${examId}`);
}

/**
 * 更新老师考试。
 * @param {number|string} examId 考试 ID，必填。
 * @param {Object} data 请求体，字段均可选。
 * @returns {Promise<Object>} 更新后的考试。
 */
export function updateTeacherExam(examId, data) {
  return request.put(`/teacher/exams/${examId}`, data);
}

/**
 * 删除老师考试。
 * @param {number|string} examId 考试 ID，必填。
 * @returns {Promise<{success:boolean,message:string}>} 删除结果。
 */
export function deleteTeacherExam(examId) {
  return request.delete(`/teacher/exams/${examId}`);
}

/**
 * 批量更新考试学生信息。
 * @param {number|string} examId 考试 ID，必填。
 * @param {Object} data 请求体。
 * @param {Array<Object>} [data.scores] 与 records 二选一。
 * @param {Array<Object>} [data.records] 与 scores 二选一。
 * @returns {Promise<{success:boolean,message:string,updatedCount:number}>} 更新结果。
 */
export function updateTeacherExamScores(examId, data) {
  return request.post(`/teacher/exams/${examId}/scores`, data);
}
