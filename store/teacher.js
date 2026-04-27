import { defineStore } from "pinia";
import {
  createTeacherClass,
  createTeacherClassNotice,
  createTeacherExam,
  createTeacherScore,
  getTeacherClasses,
  getTeacherClassNotices,
  getTeacherClassScores,
  getTeacherClassStudents,
  getTeacherExams,
} from "@/apis/teacher";

function mapClass(item = {}) {
  return {
    id: item.id,
    name: item.name || "",
    major: item.major || "",
    semester: item.semester || "",
    college: item.college || "",
    studentCount: item.studentCount || 0,
    inviteCode: item.inviteCode || "",
    status: item.status,
    createTime: item.createTime || "",
  };
}

export const useTeacherStore = defineStore("teacher", {
  state: () => ({
    list: [],
    detail: null,
    students: [],
    notices: [],
    scores: [],
    exams: [],
    isLoading: false,
    error: null,
    total: 0,
    page: 1,
    size: 20,
  }),
  actions: {
    async fetchClasses(force = false) {
      if (this.list.length && !force) return this.list;
      this.isLoading = true;
      this.error = null;
      try {
        const res = await getTeacherClasses();
        this.list = (res.list || []).map(mapClass);
        this.total = this.list.length;
        return this.list;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async createClass(data) {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await createTeacherClass(data);
        await this.fetchClasses(true);
        return res;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async fetchStudents(classId, params = {}) {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await getTeacherClassStudents(classId, params);
        this.students = res.list || [];
        return res;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async fetchNotices(classId, params = {}) {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await getTeacherClassNotices(classId, params);
        this.notices = res.list || [];
        return res;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async publishNotice(classId, data) {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await createTeacherClassNotice(classId, data);
        await this.fetchNotices(classId, { page: 1, pageSize: this.size });
        return res;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async fetchScores(classId, params = {}) {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await getTeacherClassScores(classId, params);
        this.scores = res.list || [];
        return res;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async createScore(classId, data) {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await createTeacherScore(classId, data);
        await this.fetchScores(classId, { page: 1, pageSize: this.size });
        return res;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async fetchExams(params = {}) {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await getTeacherExams(params);
        this.exams = res.list || [];
        return res;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async createExam(data) {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await createTeacherExam(data);
        await this.fetchExams({ page: 1, pageSize: this.size });
        return res;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
  },
});
