import { defineStore } from "pinia";
import { ref } from "vue";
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

export const useTeacherStore = defineStore("teacher", () => {
  const list = ref([]);
  const detail = ref(null);
  const students = ref([]);
  const notices = ref([]);
  const scores = ref([]);
  const exams = ref([]);
  const isLoading = ref(false);
  const error = ref(null);
  const total = ref(0);
  const page = ref(1);
  const size = ref(20);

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

  async function fetchClasses(force = false) {
    if (list.value.length && !force) return list.value;
    return runWithLoading(async () => {
      const res = await getTeacherClasses();
      list.value = (res.list || []).map(mapClass);
      total.value = list.value.length;
      return list.value;
    });
  }

  async function createClass(data) {
    return runWithLoading(async () => {
      const res = await createTeacherClass(data);
      await fetchClasses(true);
      return res;
    });
  }

  async function fetchStudents(classId, params = {}) {
    return runWithLoading(async () => {
      const res = await getTeacherClassStudents(classId, params);
      students.value = res.list || [];
      return res;
    });
  }

  async function fetchNotices(classId, params = {}) {
    return runWithLoading(async () => {
      const res = await getTeacherClassNotices(classId, params);
      notices.value = res.list || [];
      return res;
    });
  }

  async function publishNotice(classId, data) {
    return runWithLoading(async () => {
      const res = await createTeacherClassNotice(classId, data);
      await fetchNotices(classId, { page: 1, pageSize: size.value });
      return res;
    });
  }

  async function fetchScores(classId, params = {}) {
    return runWithLoading(async () => {
      const res = await getTeacherClassScores(classId, params);
      scores.value = res.list || [];
      return res;
    });
  }

  async function createScore(classId, data) {
    return runWithLoading(async () => {
      const res = await createTeacherScore(classId, data);
      await fetchScores(classId, { page: 1, pageSize: size.value });
      return res;
    });
  }

  async function fetchExams(params = {}) {
    return runWithLoading(async () => {
      const res = await getTeacherExams(params);
      exams.value = res.list || [];
      return res;
    });
  }

  async function createExam(data) {
    return runWithLoading(async () => {
      const res = await createTeacherExam(data);
      await fetchExams({ page: 1, pageSize: size.value });
      return res;
    });
  }

  return {
    list,
    detail,
    students,
    notices,
    scores,
    exams,
    isLoading,
    error,
    total,
    page,
    size,
    fetchClasses,
    createClass,
    fetchStudents,
    fetchNotices,
    publishNotice,
    fetchScores,
    createScore,
    fetchExams,
    createExam,
  };
});
