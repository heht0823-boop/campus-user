import { defineStore } from "pinia";
import { computed, ref } from "vue";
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

export const useScoreStore = defineStore("score", () => {
  const list = ref([]);
  const detail = ref(null);
  const personalData = ref(null);
  const recentScores = ref([]);
  const semesters = ref([]);
  const activeSemester = ref("");
  const isLoading = ref(false);
  const error = ref(null);
  const total = ref(0);
  const page = ref(1);
  const size = ref(20);
  const semesterScores = computed(() => {
    if (!activeSemester.value) return list.value;
    return list.value.filter((item) => item.semester === activeSemester.value);
  });

  function syncSemesters(items) {
    semesters.value = Array.from(new Set(items.map((item) => item.semester).filter(Boolean)));
    if (!activeSemester.value && semesters.value.length) {
      activeSemester.value = semesters.value[0];
    }
  }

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

  async function fetchCheck() {
    return runWithLoading(async () => {
      const res = await getScoreCheck();
      personalData.value = res.personalData || null;
      recentScores.value = (res.recentScores || []).map(mapScore);
      syncSemesters(recentScores.value);
      return res;
    });
  }

  async function fetchList(params = {}) {
    const nextPage = params.page || 1;
    return runWithLoading(async () => {
      const res = await getScores({ page: nextPage, pageSize: params.pageSize || size.value });
      const nextList = (res.list || []).map(mapScore);
      list.value = nextPage === 1 ? nextList : list.value.concat(nextList);
      total.value = res.total || 0;
      page.value = res.page || nextPage;
      size.value = res.pageSize || params.pageSize || size.value;
      syncSemesters(list.value);
      return res;
    });
  }

  async function fetchDetail(id) {
    return runWithLoading(async () => {
      const res = await getScoreDetail(id);
      detail.value = mapScore(res);
      return detail.value;
    });
  }

  return {
    list,
    detail,
    personalData,
    recentScores,
    semesters,
    activeSemester,
    isLoading,
    error,
    total,
    page,
    size,
    semesterScores,
    syncSemesters,
    fetchCheck,
    fetchList,
    fetchDetail,
  };
});
