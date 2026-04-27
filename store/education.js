import { defineStore } from "pinia";
import { getCourseDetail, getElectives, getEvaluations, checkCourseConflict, selectCourse, submitCourseEvaluation } from "@/apis/course";
import { getExamDetail, getExams } from "@/apis/exam";
import { getClassDetail, getClassNoticeDetail, joinClass } from "@/apis/classes";
import { getProfile } from "@/apis/user";

const DEFAULT_IMAGE = "";

function mapCourse(item = {}) {
  return {
    id: item.id || item.courseId,
    courseId: item.courseId || item.id,
    name: item.name || item.courseName || "",
    teacherId: item.teacherId,
    teacherUserId: item.teacherUserId,
    teacherName: item.teacherName || "",
    teacherAvatar: item.teacherAvatar || DEFAULT_IMAGE,
    credit: item.credit,
    type: item.type,
    typeText: item.type === 2 ? "选修课" : "必修课",
    college: item.college || "",
    maxStudent: item.maxStudent,
    currentCount: item.currentCount,
    description: item.description || "",
    tags: item.tags ? String(item.tags).split(",") : [],
    semester: item.semester || "",
    evaluationStatus: item.evaluationStatus,
    evaluationId: item.evaluationId,
    evaluationScore: item.evaluationScore,
    evaluationContent: item.evaluationContent || "",
    evaluationTime: item.evaluationTime || "",
    isSelected: Boolean(item.isSelected),
    location: item.location || "",
    timeText: item.timeText || "",
    image: item.image || DEFAULT_IMAGE,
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
    seat: item.seat || "",
    status: item.status || "",
    attendStatus: item.attendStatus,
    rules: item.rules || [],
    mapImage: item.mapImage || "",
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
    publisherAvatar: item.publisherAvatar || DEFAULT_IMAGE,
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
    avatar: item.avatar || DEFAULT_IMAGE,
    teacherName: item.teacherName || "",
    teacherPhone: item.teacherPhone || "",
    teacherEmail: item.teacherEmail || "",
    studentCount: item.studentCount || 0,
    noticeCount: item.noticeCount || 0,
    createTime: item.createTime || "",
  };
}

export const useEducationStore = defineStore("education", {
  state: () => ({
    classInfo: null,
    classNotices: [],
    classStudents: [],
    electives: [],
    evaluations: [],
    exams: [],
    courseDetail: null,
    examDetail: null,
    evaluationDetail: null,
    noticeDetail: null,
    creditStats: null,
    conflict: null,
    isLoading: false,
    error: null,
    total: 0,
    page: 1,
    size: 20,
  }),
  getters: {
    pendingEvaluations(state) {
      return state.evaluations.filter((item) => item.evaluationStatus !== 1);
    },
    completedEvaluations(state) {
      return state.evaluations.filter((item) => item.evaluationStatus === 1);
    },
    upcomingExams(state) {
      return state.exams.filter((item) => item.status === "upcoming");
    },
    endedExams(state) {
      return state.exams.filter((item) => item.status === "ended");
    },
  },
  actions: {
    async runWithLoading(task) {
      this.isLoading = true;
      this.error = null;
      try {
        return await task();
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async fetchClassHome(params = {}) {
      return this.runWithLoading(async () => {
        const profile = await getProfile();
        const classId = profile.user?.classId;
        if (!classId) {
          this.classInfo = null;
          this.classNotices = [];
          this.classStudents = [];
          return null;
        }
        const res = await getClassDetail(classId, params);
        this.classInfo = mapClassInfo(res.classInfo);
        this.classNotices = (res.noticeList || []).map(mapClassNotice);
        this.classStudents = res.studentList || [];
        this.total = res.total || 0;
        this.page = res.page || 1;
        this.size = res.pageSize || this.size;
        return res;
      });
    },
    async joinByInviteCode(inviteCode) {
      return this.runWithLoading(async () => {
        const res = await joinClass({ inviteCode });
        await this.fetchClassHome({ page: 1, pageSize: this.size });
        return res;
      });
    },
    async fetchElectives(params = {}) {
      const page = params.page || 1;
      return this.runWithLoading(async () => {
        const res = await getElectives({ page, pageSize: params.pageSize || this.size });
        const list = (res.list || []).map(mapCourse);
        this.electives = page === 1 ? list : this.electives.concat(list);
        this.creditStats = res.creditStats || null;
        this.total = res.total || 0;
        this.page = res.page || page;
        this.size = res.pageSize || params.pageSize || this.size;
        return res;
      });
    },
    async fetchEvaluations(params = {}) {
      const page = params.page || 1;
      return this.runWithLoading(async () => {
        const res = await getEvaluations({ page, pageSize: params.pageSize || this.size, ...params });
        const list = (res.list || []).map(mapCourse);
        this.evaluations = page === 1 ? list : this.evaluations.concat(list);
        this.total = res.total || 0;
        this.page = res.page || page;
        this.size = res.pageSize || params.pageSize || this.size;
        return res;
      });
    },
    async fetchExams(params = {}) {
      const page = params.page || 1;
      return this.runWithLoading(async () => {
        const res = await getExams({ page, pageSize: params.pageSize || this.size, ...params });
        const list = (res.list || []).map(mapExam);
        this.exams = page === 1 ? list : this.exams.concat(list);
        this.total = res.total || 0;
        this.page = res.page || page;
        this.size = res.pageSize || params.pageSize || this.size;
        return res;
      });
    },
    async fetchCourseDetail(id) {
      return this.runWithLoading(async () => {
        const res = await getCourseDetail(id);
        this.courseDetail = mapCourse(res);
        return this.courseDetail;
      });
    },
    async fetchExamDetail(id) {
      return this.runWithLoading(async () => {
        const res = await getExamDetail(id);
        this.examDetail = mapExam(res);
        return this.examDetail;
      });
    },
    async fetchNoticeDetail(id) {
      return this.runWithLoading(async () => {
        const res = await getClassNoticeDetail(id);
        this.noticeDetail = mapClassNotice(res);
        return this.noticeDetail;
      });
    },
    setCourseDetail(id) {
      this.courseDetail =
        this.electives.find((item) => String(item.courseId) === String(id)) ||
        this.evaluations.find((item) => String(item.courseId) === String(id)) ||
        null;
      return this.courseDetail;
    },
    setExamDetail(id) {
      this.examDetail = this.exams.find((item) => String(item.id) === String(id)) || null;
      return this.examDetail;
    },
    setEvaluationDetail(id) {
      this.evaluationDetail = this.evaluations.find((item) => String(item.courseId) === String(id)) || null;
      return this.evaluationDetail;
    },
    setNoticeDetail(id) {
      this.noticeDetail = this.classNotices.find((item) => String(item.id) === String(id)) || null;
      return this.noticeDetail;
    },
    async fetchConflict(courseId) {
      return this.runWithLoading(async () => {
        const res = await checkCourseConflict({ courseId });
        this.conflict = res;
        return res;
      });
    },
    async selectElective(courseId) {
      return this.runWithLoading(async () => {
        const res = await selectCourse(courseId);
        await this.fetchCourseDetail(courseId);
        return res;
      });
    },
    async submitEvaluation(courseId, data) {
      return this.runWithLoading(async () => {
        const res = await submitCourseEvaluation(courseId, data);
        await this.fetchEvaluations({ filterType: "all", page: 1, pageSize: this.size });
        return res;
      });
    },
  },
});
