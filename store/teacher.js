import { defineStore } from "pinia";
import { beginLoading, endLoading } from "@/utils/loadingCounter";
import { computed, ref } from "vue";
import {
  createTeacherClass,
  createTeacherClassNotice,
  deleteTeacherNotice,
  getTeacherClassExams,
  getTeacherClasses,
  getTeacherClassNotices,
  getTeacherClassScores,
  getTeacherClassStudents,
  getTeacherEvaluationStatistics,
  getTeacherTimetables,
  resetTeacherClassInviteCode,
  updateTeacherClass,
  updateTeacherNotice,
} from "@/apis/teacher";
import { normalizePagination } from "@/utils/pagination";
import { toFullImageUrl } from "@/utils/upload";

function mapClass(item = {}) {
  return {
    id: item.id,
    name: item.name || item.className || "",
    major: item.major || "",
    semester: item.semester || "",
    college: item.college || "",
    avatar: toFullImageUrl(item.avatar || ""),
    studentCount: item.studentCount || 0,
    inviteCode: item.inviteCode || "",
    status: item.status,
    createTime: item.createTime || "",
  };
}

function mapStudent(item = {}) {
  return {
    id: item.id || item.userId,
    userId: item.userId || item.id,
    studentId: item.studentId || "",
    name: item.name || item.userName || "",
    college: item.college || "",
    major: item.major || "",
    phone: item.phone || "",
    email: item.email || "",
    authStatus: Number(item.authStatus || 0),
    createTime: item.createTime || "",
  };
}

function mapNotice(item = {}) {
  return {
    id: item.id,
    title: item.title || "",
    content: item.content || "",
    type: item.type || "班级通知",
    location: item.location || "",
    status: item.status,
    publisherName: item.publisherName || item.teacherName || "",
    createTime: item.createTime || "",
  };
}

function mapScore(item = {}) {
  return {
    id: item.id,
    userId: item.userId,
    userName: item.userName || item.name || "",
    studentId: item.studentId || "",
    courseId: item.courseId,
    courseName: item.courseName || "",
    courseType: item.courseType || item.type,
    score: item.score,
    gpa: item.gpa,
    credit: item.credit,
    semester: item.semester || "",
    classRank: item.classRank,
    teacherComment: item.teacherComment || "",
    createTime: item.createTime || "",
  };
}

function mapExam(item = {}) {
  return {
    id: item.id,
    courseId: item.courseId,
    courseName: item.courseName || "",
    examDate: item.examDate || "",
    examTime: item.examTime || "",
    location: item.location || "",
    studentCount:
      item.studentCount ||
      (Array.isArray(item.students) ? item.students.length : 0),
    status: item.status || "",
  };
}

function mapTimetable(item = {}) {
  return {
    id: item.id,
    courseId: item.courseId,
    courseName: item.courseName || "",
    classId: item.classId,
    className: item.className || "",
    weekday: item.weekday,
    section: item.section || "",
    location: item.location || "",
    semester: item.semester || "",
    weekStart: item.weekStart,
    weekEnd: item.weekEnd,
  };
}

export const useTeacherStore = defineStore("teacher", () => {
  const classes = ref([]);
  const activeClassId = ref("");
  const students = ref([]);
  const notices = ref([]);
  const scores = ref([]);
  const exams = ref([]);
  const timetables = ref([]);
  const evaluationStats = ref(null);
  const studentScoreDetail = ref(null);
  const isLoading = ref(false);
  const error = ref(null);
  const total = ref(0);
  const page = ref(1);
  const size = ref(20);

  const activeClass = computed(
    () =>
      classes.value.find(
        (item) => String(item.id) === String(activeClassId.value),
      ) || null,
  );
  const publishedNotices = computed(() =>
    notices.value.filter((item) => item.status !== 0),
  );
  const averageScore = computed(() => {
    const valid = scores.value
      .map((item) => Number(item.score))
      .filter((value) => !Number.isNaN(value));
    if (!valid.length) return "--";
    return Math.round(
      valid.reduce((sum, value) => sum + value, 0) / valid.length,
    );
  });

  async function runWithLoading(task) {
    beginLoading(isLoading);
    error.value = null;
    try {
      return await task();
    } catch (err) {
      error.value = err;
      throw err;
    } finally {
      endLoading(isLoading);
    }
  }

  function syncPage(res = {}, params = {}) {
    const pagination = normalizePagination(res, {
      page: params.page || 1,
      pageSize: params.pageSize || size.value,
    });
    total.value = pagination.total;
    page.value = pagination.page;
    size.value = pagination.pageSize;
  }

  async function fetchClasses(force = false) {
    if (classes.value.length && !force) return classes.value;
    return runWithLoading(async () => {
      const res = await getTeacherClasses();
      classes.value = (res.list || []).map(mapClass);
      if (!activeClassId.value && classes.value.length)
        activeClassId.value = classes.value[0].id;
      return classes.value;
    });
  }

  async function saveClass(data, classId = activeClassId.value) {
    return runWithLoading(async () => {
      const res = classId
        ? await updateTeacherClass(classId, data)
        : await createTeacherClass(data);
      await fetchClasses(true);
      return res;
    });
  }

  async function resetInviteCode(classId = activeClassId.value) {
    return runWithLoading(async () => {
      const res = await resetTeacherClassInviteCode(classId);
      await fetchClasses(true);
      return res;
    });
  }

  async function fetchStudents(classId = activeClassId.value, params = {}) {
    return runWithLoading(async () => {
      const res = await getTeacherClassStudents(classId, params);
      students.value = (res.list || []).map(mapStudent);
      syncPage(res, params);
      return res;
    });
  }

  async function fetchNotices(classId = activeClassId.value, params = {}) {
    return runWithLoading(async () => {
      const res = await getTeacherClassNotices(classId, params);
      notices.value = (res.list || []).map(mapNotice);
      syncPage(res, params);
      return res;
    });
  }

  async function saveNotice(data, noticeId, classId = activeClassId.value) {
    return runWithLoading(async () => {
      const res = noticeId
        ? await updateTeacherNotice(classId, noticeId, data)
        : await createTeacherClassNotice(classId, data);
      await fetchNotices(classId, { page: 1, pageSize: size.value });
      return res;
    });
  }

  async function removeNotice(noticeId, classId = activeClassId.value) {
    return runWithLoading(async () => {
      const res = await deleteTeacherNotice(classId, noticeId);
      await fetchNotices(classId, { page: 1, pageSize: size.value });
      return res;
    });
  }

  async function fetchScores(classId = activeClassId.value, params = {}) {
    return runWithLoading(async () => {
      const res = await getTeacherClassScores(classId, params);
      scores.value = (res.list || []).map(mapScore);
      syncPage(res, params);
      return res;
    });
  }

  async function fetchExams(classId = activeClassId.value, params = {}) {
    return runWithLoading(async () => {
      const res = await getTeacherClassExams(classId, params);
      exams.value = (res.list || []).map(mapExam);
      syncPage(res, params);
      return res;
    });
  }

  async function fetchEvaluationStats(
    classId = activeClassId.value,
    params = {},
  ) {
    return runWithLoading(async () => {
      const res = await getTeacherEvaluationStatistics(classId, params);
      evaluationStats.value = res;
      return res;
    });
  }

  async function fetchTimetables(params = {}) {
    return runWithLoading(async () => {
      const res = await getTeacherTimetables({
        classId: activeClassId.value,
        ...params,
      });
      timetables.value = (res.list || []).map(mapTimetable);
      return res;
    });
  }

  async function refreshClassWorkspace(classId = activeClassId.value) {
    if (!classId) return null;
    activeClassId.value = classId;
    await Promise.all([
      fetchStudents(classId, { page: 1, pageSize: size.value }),
      fetchNotices(classId, { page: 1, pageSize: size.value }),
      fetchScores(classId, { page: 1, pageSize: size.value }),
      fetchExams(classId, { page: 1, pageSize: size.value }),
      fetchEvaluationStats(classId),
      fetchTimetables({ classId }),
    ]);
    return activeClass.value;
  }

  function $resetSession() {
    classes.value = [];
    activeClassId.value = "";
    students.value = [];
    notices.value = [];
    scores.value = [];
    exams.value = [];
    timetables.value = [];
    evaluationStats.value = null;
    studentScoreDetail.value = null;
    isLoading.value = false;
    error.value = null;
    total.value = 0;
    page.value = 1;
  }

  return {
    classes,
    activeClassId,
    activeClass,
    students,
    notices,
    publishedNotices,
    scores,
    exams,
    timetables,
    evaluationStats,
    studentScoreDetail,
    averageScore,
    isLoading,
    error,
    total,
    page,
    size,
    fetchClasses,
    saveClass,
    resetInviteCode,
    fetchStudents,
    fetchNotices,
    saveNotice,
    removeNotice,
    fetchScores,
    fetchExams,
    fetchEvaluationStats,
    fetchTimetables,
    refreshClassWorkspace,
    $resetSession,
  };
});
