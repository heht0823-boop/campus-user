import { defineStore } from "pinia";
import { beginLoading, endLoading } from "@/utils/loadingCounter";
import { computed, ref } from "vue";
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

function semesterStart(semester = "") {
  const saved = uni.getStorageSync(`semester_start_${semester}`);
  if (saved && !Number.isNaN(new Date(saved).getTime())) {
    const [year, month, day] = String(saved).slice(0, 10).split("-").map(Number);
    const date = new Date(year, month - 1, day);
    const weekday = date.getDay() || 7;
    date.setDate(date.getDate() - weekday + 1);
    return date;
  }
  const match = String(semester).match(/^(\d{4})-(\d{4})-([12])$/);
  if (!match) return null;
  if (match[3] === "1") {
    const date = new Date(Number(match[1]), 8, 1);
    const day = date.getDay() || 7;
    date.setDate(date.getDate() - day + 1);
    return date;
  }
  const date = new Date(Number(match[2]), 1, 20);
  const day = date.getDay() || 7;
  date.setDate(date.getDate() + ((8 - day) % 7));
  return date;
}

function weekForDate(semester, date = new Date()) {
  const start = semesterStart(semester);
  if (!start) return 1;
  return Math.max(1, Math.min(20, Math.floor((date.getTime() - start.getTime()) / 604800000) + 1));
}

function mapTimetable(item = {}) {
  return {
    id: item.id,
    courseId: item.courseId,
    courseName: item.courseName || "",
    teacherId: item.teacherId,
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

export const useTimetableStore = defineStore("timetable", () => {
  const list = ref([]);
  const detail = ref(null);
  const isLoading = ref(false);
  const error = ref(null);
  const total = ref(0);
  const page = ref(1);
  const size = ref(20);
  const semester = ref("");
  const activeWeek = ref(1);
  const activeWeekday = ref(new Date().getDay() || 7);

  const dayCourses = computed(() =>
    list.value
      .filter(
        (item) =>
          item.weekday === activeWeekday.value &&
          Number(item.weekStart || 1) <= activeWeek.value &&
          Number(item.weekEnd || activeWeek.value) >= activeWeek.value,
      )
      .sort((a, b) => a.sectionStart - b.sectionStart),
  );
  const semesters = computed(() => Array.from(new Set(list.value.map((item) => item.semester).filter(Boolean))));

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

  async function fetchList(params = {}) {
    return runWithLoading(async () => {
      const res = await getMyTimetables({ semester: params.semester || semester.value });
      const allRows = (res.list || []).map(mapTimetable);
      const availableSemesters = Array.from(new Set(allRows.map((item) => item.semester).filter(Boolean))).sort().reverse();
      semester.value = params.semester || semester.value || availableSemesters[0] || "";
      list.value = semester.value ? allRows.filter((item) => item.semester === semester.value) : allRows;
      activeWeek.value = weekForDate(semester.value);
      activeWeekday.value = new Date().getDay() || 7;
      total.value = list.value.length;
      return res;
    });
  }

  async function importList(courseData) {
    return runWithLoading(async () => {
      const res = await importTimetables({ courseData });
      await fetchList({ semester: semester.value });
      return res;
    });
  }

  function $resetSession() {
    list.value = [];
    detail.value = null;
    isLoading.value = false;
    error.value = null;
    total.value = 0;
    page.value = 1;
    semester.value = "";
    activeWeek.value = 1;
    activeWeekday.value = new Date().getDay() || 7;
  }

  return {
    list,
    detail,
    isLoading,
    error,
    total,
    page,
    size,
    semester,
    activeWeek,
    activeWeekday,
    dayCourses,
    semesters,
    fetchList,
    importList,
    semesterStart,
    weekForDate,
    $resetSession,
  };
});
