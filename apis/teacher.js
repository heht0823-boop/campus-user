import request from "@/utils/request";
import { isLocalUploadPath } from "@/utils/upload";

function normalizeClassPayload(data = {}) {
  return {
    ...data,
    name: data.name || data.className,
  };
}

function submitClass(method, url, data = {}) {
  const payload = normalizeClassPayload(data);
  if (isLocalUploadPath(payload.avatar)) {
    const { avatar, ...restData } = payload;
    return request.upload(url, { ...restData, file: avatar }, { method, fieldName: "avatar" });
  }
  return method === "PUT" ? request.put(url, payload) : request.post(url, payload);
}

export function getTeacherClasses() {
  return request.get("/teacher/classes/my");
}

export function createTeacherClass(data) {
  return submitClass("POST", "/teacher/classes/create", data);
}

export function getTeacherClassDetail(classId) {
  return request.get(`/teacher/classes/${classId}`);
}

export function updateTeacherClass(classId, data) {
  return submitClass("PUT", `/teacher/classes/${classId}`, data);
}

export function resetTeacherClassInviteCode(classId) {
  return request.put(`/teacher/classes/${classId}/reset-invite-code`);
}

export function getTeacherClassStudents(classId, params = {}) {
  return request.get(`/teacher/classes/${classId}/students`, params);
}

export function getTeacherClassNotices(classId, params = {}) {
  return request.get(`/teacher/classes/${classId}/notices`, params);
}

export function createTeacherClassNotice(classId, data) {
  return request.post(`/teacher/classes/${classId}/notices`, {
    type: "班级通知",
    ...data,
  });
}

export function getTeacherNoticeDetail(noticeId) {
  return request.get(`/teacher/notices/${noticeId}`);
}

export function updateTeacherNotice(classId, noticeId, data) {
  return request.put(`/teacher/classes/${classId}/notices/${noticeId}`, data);
}

export function deleteTeacherNotice(classId, noticeId) {
  return request.delete(`/teacher/classes/${classId}/notices/${noticeId}`);
}

export function getTeacherClassScores(classId, params = {}) {
  return request.get(`/teacher/scores/class/${classId}`, params);
}

export function getTeacherStudentScores(classId, userId) {
  return request.get(`/teacher/scores/class/${classId}/student/${userId}`);
}

export function getTeacherExams(params = {}) {
  return request.get("/teacher/exams/my", params);
}

export function getTeacherClassExams(classId, params = {}) {
  return request.get(`/teacher/exams/class/${classId}`, params);
}

export function getTeacherExamDetail(examId) {
  return request.get(`/teacher/exams/${examId}`);
}

export function getTeacherEvaluationStatistics(classId, params = {}) {
  return request.get(`/teacher/evaluations/class/${classId}/statistics`, params);
}

export function getTeacherTimetables(params = {}) {
  return request.get("/teacher/timetables/my", params);
}
