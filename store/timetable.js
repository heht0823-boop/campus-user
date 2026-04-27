import { defineStore } from "pinia";
import { getMyTimetables, importTimetables } from "@/apis/course";

const WEEKDAY_MAP = {
  1: "MON",
  2: "TUE",
  3: "WED",
  4: "THU",
  5: "FRI",
  6: "SAT",
  7: "SUN",
};

function sectionStart(section = "") {
  const value = String(section).split("-")[0];
  return Number(value) || 0;
}

function mapTimetable(item = {}) {
  return {
    id: item.id,
    courseId: item.courseId,
    courseName: item.courseName || "",
    teacherId: item.teacherId,
    teacherName: item.teacherName || "",
    weekStart: item.weekStart,
    weekEnd: item.weekEnd,
    weekday: item.weekday,
    weekdayName: WEEKDAY_MAP[item.weekday] || "",
    section: item.section || "",
    sectionStart: sectionStart(item.section),
    location: item.location || "",
    semester: item.semester || "",
  };
}

export const useTimetableStore = defineStore("timetable", {
  state: () => ({
    list: [],
    detail: null,
    isLoading: false,
    error: null,
    total: 0,
    page: 1,
    size: 20,
    semester: "",
    activeWeekday: 1,
  }),
  getters: {
    dayCourses(state) {
      return state.list
        .filter((item) => item.weekday === state.activeWeekday)
        .sort((a, b) => a.sectionStart - b.sectionStart);
    },
    semesters(state) {
      return Array.from(new Set(state.list.map((item) => item.semester).filter(Boolean)));
    },
  },
  actions: {
    async fetchList(params = {}) {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await getMyTimetables({ semester: params.semester || this.semester });
        this.list = (res.list || []).map(mapTimetable);
        this.total = this.list.length;
        return res;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async importList(courseData) {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await importTimetables({ courseData });
        await this.fetchList({ semester: this.semester });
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
