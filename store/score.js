import { defineStore } from "pinia";
import { getScoreCheck, getScoreDetail, getScores } from "@/apis/score";

function toGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

function mapScore(item = {}) {
  return {
    id: item.id || item.courseId,
    courseId: item.courseId,
    courseName: item.courseName || "",
    teacherId: item.teacherId,
    semester: item.semester || "",
    score: item.score,
    gpa: item.gpa,
    credit: item.credit,
    usualScore: item.usualScore,
    midScore: item.midScore,
    finalScore: item.finalScore,
    classRank: item.classRank,
    teacherComment: item.teacherComment || "",
    grade: toGrade(Number(item.score || 0)),
    courseTypeName: item.courseType === 2 ? "选修课" : "必修课",
    createTime: item.createTime || "",
  };
}

export const useScoreStore = defineStore("score", {
  state: () => ({
    list: [],
    detail: null,
    personalData: null,
    recentScores: [],
    semesters: [],
    activeSemester: "",
    isLoading: false,
    error: null,
    total: 0,
    page: 1,
    size: 20,
  }),
  getters: {
    semesterScores(state) {
      if (!state.activeSemester) return state.list;
      return state.list.filter((item) => item.semester === state.activeSemester);
    },
  },
  actions: {
    syncSemesters(items) {
      this.semesters = Array.from(new Set(items.map((item) => item.semester).filter(Boolean)));
      if (!this.activeSemester && this.semesters.length) {
        this.activeSemester = this.semesters[0];
      }
    },
    async fetchCheck() {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await getScoreCheck();
        this.personalData = res.personalData || null;
        this.recentScores = (res.recentScores || []).map(mapScore);
        this.syncSemesters(this.recentScores);
        return res;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async fetchList(params = {}) {
      const page = params.page || 1;
      this.isLoading = true;
      this.error = null;
      try {
        const res = await getScores({ page, pageSize: params.pageSize || this.size });
        const nextList = (res.list || []).map(mapScore);
        this.list = page === 1 ? nextList : this.list.concat(nextList);
        this.total = res.total || 0;
        this.page = res.page || page;
        this.size = res.pageSize || params.pageSize || this.size;
        this.syncSemesters(this.list);
        return res;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async fetchDetail(id) {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await getScoreDetail(id);
        this.detail = mapScore(res);
        return this.detail;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
  },
});
