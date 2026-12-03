import { defineStore } from "pinia";
import { beginLoading, endLoading } from "@/utils/loadingCounter";
import { computed, ref } from "vue";
import { getCourseDetail, getElectives, getEvaluations, checkCourseConflict, selectCourse, dropCourse, submitCourseEvaluation } from "@/apis/course";
import { getExamDetail, getExams } from "@/apis/exam";
import { getClassDetail, getClassNoticeDetail, joinClass } from "@/apis/classes";
import { getProfile } from "@/apis/user";
import { toFullImageUrl } from "@/utils/upload";

function mapCourse(item = {}) {
  return {
    id: item.id || item.courseId,
    courseId: item.courseId || item.id,
    courseName: item.courseName || item.name || "",
    name: item.name || item.courseName || "",
    teacherId: item.teacherId,
    teacherUserId: item.teacherUserId,
    teacherName: item.teacherName || "",
    teacherAvatar: toFullImageUrl(item.teacherAvatar || ""),
    credit: item.credit,
    type: item.type,
    college: item.college || "",
    maxStudent: item.maxStudent,
    currentCount: item.currentCount,
    description: item.description || item.content || "",
    tags: item.tags ? String(item.tags).split(",") : [],
    semester: item.semester || "",
    evaluationStatus: item.evaluationStatus,
    evaluationId: item.evaluationId,
    evaluationScore: item.evaluationScore,
    teachingScore: item.teachingScore,
    attitudeScore: item.attitudeScore,
    evaluationContent: item.evaluationContent || "",
    evaluationTime: item.evaluationTime || "",
    isSelected: Boolean(item.isSelected),
    location: item.location || "",
    timeText: item.timeText || "",
    totalSlots: item.totalSlots ?? item.maxStudent,
    remainingSlots: item.remainingSlots,
    hasConflict: Boolean(item.hasConflict),
    conflictTime: item.conflictTime || "",
  };
}

function mapExam(item = {}) {
  return {
    id: item.id,
    courseId: item.courseId,
    courseCode: item.courseCode || "",
    courseName: item.courseName || "",
    teacherName: item.teacherName || "",
    examDate: item.examDate || "",
    examTime: item.examTime || "",
    duration: item.duration,
    location: item.location || "",
    building: item.building || "",
    room: item.room || "",
    campus: item.campus || "",
    seat: item.seat || "",
    status: item.status || "",
    statusText: item.statusText || "",
    daysLeft: item.daysLeft,
    reviewProgress: item.reviewProgress || 0,
    attendStatus: item.attendStatus,
    rules: item.rules || [],
    mapImage: toFullImageUrl(item.mapImage || ""),
    createTime: item.createTime || "",
  };
}

function mapClassNotice(item = {}) {
  return {
    id: item.id,
    title: item.title || "",
    content: item.content || "",
    type: item.type || "班级通知",
    location: item.location || "",
    publisherName: item.publisherName || "",
    publisherAvatar: toFullImageUrl(item.publisherAvatar || ""),
    createTime: item.createTime || "",
  };
}

function mapClassInfo(item = {}) {
  return {
    id: item.id,
    name: item.name || "",
    major: item.major || "",
    semester: item.semester || "",
    college: item.college || "",
    avatar: toFullImageUrl(item.avatar || ""),
    teacherName: item.teacherName || "",
    teacherPhone: item.teacherPhone || "",
    teacherEmail: item.teacherEmail || "",
    studentCount: item.studentCount || 0,
    noticeCount: item.noticeCount || 0,
    createTime: item.createTime || "",
  };
}

export const useEducationStore = defineStore("education", () => {
  const classInfo = ref(null);
  const classNotices = ref([]);
  const classStudents = ref([]);
  const electives = ref([]);
  const evaluations = ref([]);
  const exams = ref([]);
  const courseDetail = ref(null);
  const examDetail = ref(null);
  const evaluationDetail = ref(null);
  const noticeDetail = ref(null);
  const creditStats = ref(null);
  const conflict = ref(null);
  const isLoading = ref(false);
  const error = ref(null);
  const total = ref(0);
  const page = ref(1);
  const size = ref(20);

  const pendingEvaluations = computed(() => evaluations.value.filter((item) => item.evaluationStatus !== 1));
  const completedEvaluations = computed(() => evaluations.value.filter((item) => item.evaluationStatus === 1));
  const upcomingExams = computed(() => exams.value.filter((item) => item.status === "upcoming"));
  const endedExams = computed(() => exams.value.filter((item) => item.status === "ended"));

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

  function syncPagination(res, nextPage, pageSize) {
    total.value = res.total || 0;
    page.value = res.page || nextPage;
    size.value = res.pageSize || pageSize || size.value;
  }

  async function fetchClassHome(params = {}) {
    return runWithLoading(async () => {
      const profile = await getProfile();
      const classId = profile.user?.classId;
      if (!classId) {
        classInfo.value = null;
        classNotices.value = [];
        classStudents.value = [];
        return null;
      }
      const res = await getClassDetail(classId, params);
      classInfo.value = mapClassInfo(res.classInfo);
      classNotices.value = (res.noticeList || []).map(mapClassNotice);
      classStudents.value = res.studentList || [];
      total.value = res.total || 0;
      page.value = res.page || 1;
      size.value = res.pageSize || size.value;
      return res;
    });
  }

  async function joinByInviteCode(inviteCode) {
    return runWithLoading(async () => {
      const res = await joinClass({ inviteCode });
      await fetchClassHome({ page: 1, pageSize: size.value });
      return res;
    });
  }

  async function fetchElectives(params = {}) {
    const nextPage = params.page || 1;
    return runWithLoading(async () => {
      const res = await getElectives({ page: nextPage, pageSize: params.pageSize || size.value });
      const nextList = (res.list || []).map(mapCourse);
      electives.value = params.append && nextPage > 1 ? electives.value.concat(nextList) : nextList;
      creditStats.value = res.creditStats || null;
      syncPagination(res, nextPage, params.pageSize);
      return res;
    });
  }

  async function fetchEvaluations(params = {}) {
    const nextPage = params.page || 1;
    return runWithLoading(async () => {
      const res = await getEvaluations({ page: nextPage, pageSize: params.pageSize || size.value, ...params });
      const nextList = (res.list || []).map(mapCourse);
      evaluations.value = params.append && nextPage > 1 ? evaluations.value.concat(nextList) : nextList;
      syncPagination(res, nextPage, params.pageSize);
      return res;
    });
  }

  async function fetchExams(params = {}) {
    const nextPage = params.page || 1;
    return runWithLoading(async () => {
      const res = await getExams({ page: nextPage, pageSize: params.pageSize || size.value, ...params });
      const nextList = (res.list || []).map(mapExam);
      exams.value = params.append && nextPage > 1 ? exams.value.concat(nextList) : nextList;
      syncPagination(res, nextPage, params.pageSize);
      return res;
    });
  }

  async function fetchCourseDetail(id) {
    return runWithLoading(async () => {
      const res = await getCourseDetail(id);
      courseDetail.value = mapCourse(res);
      return courseDetail.value;
    });
  }

  async function fetchExamDetail(id) {
    return runWithLoading(async () => {
      const res = await getExamDetail(id);
      examDetail.value = mapExam(res);
      return examDetail.value;
    });
  }

  async function fetchNoticeDetail(id) {
    return runWithLoading(async () => {
      const res = await getClassNoticeDetail(id);
      noticeDetail.value = mapClassNotice(res);
      return noticeDetail.value;
    });
  }

  function setCourseDetail(id) {
    courseDetail.value =
      electives.value.find((item) => String(item.courseId) === String(id)) ||
      evaluations.value.find((item) => String(item.courseId) === String(id)) ||
      null;
    return courseDetail.value;
  }

  function setExamDetail(id) {
    examDetail.value = exams.value.find((item) => String(item.id) === String(id)) || null;
    return examDetail.value;
  }

  function setEvaluationDetail(id, semester = "") {
    evaluationDetail.value = evaluations.value.find((item) =>
      String(item.courseId) === String(id)
      && (!semester || item.semester === semester),
    ) || null;
    return evaluationDetail.value;
  }

  function setNoticeDetail(id) {
    noticeDetail.value = classNotices.value.find((item) => String(item.id) === String(id)) || null;
    return noticeDetail.value;
  }

  async function fetchConflict(courseId, semester = "") {
    return runWithLoading(async () => {
      const res = await checkCourseConflict({ courseId, semester: semester || undefined });
      conflict.value = res;
      return res;
    });
  }

  async function selectElective(courseId, semester = "") {
    return runWithLoading(async () => {
      const res = await selectCourse(courseId, { semester: semester || undefined });
      if (courseDetail.value && String(courseDetail.value.courseId) === String(courseId)) {
        courseDetail.value = {
          ...courseDetail.value,
          isSelected: true,
          currentCount: res.currentCount,
        };
      }
      return res;
    });
  }

  async function dropElective(courseId, semester = "") {
    return runWithLoading(async () => {
      const res = await dropCourse(courseId, { semester: semester || undefined });
      if (courseDetail.value && String(courseDetail.value.courseId) === String(courseId)) {
        courseDetail.value = {
          ...courseDetail.value,
          isSelected: false,
          currentCount: res.currentCount,
        };
      }
      return res;
    });
  }

  async function submitEvaluation(courseId, data) {
    return runWithLoading(async () => {
      const res = await submitCourseEvaluation(courseId, data);
      await fetchEvaluations({ filterType: "all", page: 1, pageSize: size.value });
      return res;
    });
  }

  function $resetSession() {
    classInfo.value = null;
    classNotices.value = [];
    classStudents.value = [];
    electives.value = [];
    evaluations.value = [];
    exams.value = [];
    courseDetail.value = null;
    examDetail.value = null;
    evaluationDetail.value = null;
    noticeDetail.value = null;
    creditStats.value = null;
    conflict.value = null;
    isLoading.value = false;
    error.value = null;
    total.value = 0;
    page.value = 1;
  }

  return {
    classInfo,
    classNotices,
    classStudents,
    electives,
    evaluations,
    exams,
    courseDetail,
    examDetail,
    evaluationDetail,
    noticeDetail,
    creditStats,
    conflict,
    isLoading,
    error,
    total,
    page,
    size,
    pendingEvaluations,
    completedEvaluations,
    upcomingExams,
    endedExams,
    runWithLoading,
    fetchClassHome,
    joinByInviteCode,
    fetchElectives,
    fetchEvaluations,
    fetchExams,
    fetchCourseDetail,
    fetchExamDetail,
    fetchNoticeDetail,
    setCourseDetail,
    setExamDetail,
    setEvaluationDetail,
    setNoticeDetail,
    fetchConflict,
    selectElective,
    dropElective,
    submitEvaluation,
    $resetSession,
  };
});
