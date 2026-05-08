import { defineStore } from "pinia";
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
  const activeWeek = ref(8);
  const activeWeekday = ref(1);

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
    isLoading.value = true;
    error.value = null;
    try {
      return await task();
    } catch (err) {
      error.value = err;
      throw err;
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchList(params = {}) {
    return runWithLoading(async () => {
      const res = await getMyTimetables({ semester: params.semester || semester.value });
      list.value = (res.list || []).map(mapTimetable);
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
  };
});
