<template>
  <view class="page-container teacher-page">
    <view class="page-header">
      <AppHeader title="老师工作台" show-back>
        <template #right>
          <button
            v-if="isTeacher"
            class="teacher-page__refresh flex-center"
            @tap="loadPage"
          >
            <image src="/static/icons/refresh_code.png" mode="aspectFit" />
          </button>
        </template>
      </AppHeader>
    </view>

    <view class="page-body teacher-page__body">
      <StateBlock
        v-if="userStore.isLoading || userStore.error || !userStore.detail"
        :loading="userStore.isLoading"
        :error="userStore.error"
        :empty="!userStore.isLoading && !userStore.detail"
        empty-text="请先登录后使用"
        @retry="loadProfile"
      />

      <template v-else-if="!isTeacher">
        <view class="teacher-page__locked">
          <IconBox
            class="teacher-page__locked-icon"
            src="/static/icons/identify_safe.png"
          />
          <text class="teacher-page__locked-title">仅老师账号可用</text>
          <text class="teacher-page__locked-desc"
            >当前账号不是老师身份，老师端班级与教学管理功能已自动隐藏。</text
          >
        </view>
      </template>

      <template v-else>
        <view class="teacher-page__hero">
          <view class="teacher-page__hero-copy">
            <text class="teacher-page__eyebrow">TEACHER PORTAL</text>
            <text class="teacher-page__title ellipsis">{{
              userStore.detail.name || "老师"
            }}</text>
            <text class="teacher-page__subtitle ellipsis"
              >{{ userStore.detail.college || "校园教务" }} ·
              {{ userStore.detail.major || "班级管理" }}</text
            >
          </view>
          <view class="teacher-page__hero-mark flex-center">
            <text>师</text>
          </view>
        </view>

        <view class="teacher-page__metrics">
          <view
            v-for="item in metrics"
            :key="item.label"
            class="teacher-page__metric"
          >
            <text class="teacher-page__metric-value">{{ item.value }}</text>
            <text class="teacher-page__metric-label">{{ item.label }}</text>
          </view>
        </view>

        <view class="teacher-page__section-head">
          <text>负责班级</text>
          <button class="teacher-page__plain-btn" @tap="openClassForm()">
            新建班级
          </button>
        </view>

        <view
          v-if="teacherStore.classes.length"
          class="teacher-page__class-strip"
        >
          <view
            v-for="item in teacherStore.classes"
            :key="item.id"
            class="teacher-page__class-chip"
            :class="{
              'teacher-page__class-chip--active':
                String(item.id) === String(teacherStore.activeClassId),
            }"
            @tap="switchClass(item.id)"
          >
            <text class="ellipsis">{{ item.name }}</text>
          </view>
        </view>

        <view
          v-if="showClassForm || !teacherStore.classes.length"
          class="teacher-page__panel"
        >
          <text class="teacher-page__panel-title">{{
            editingClassId ? "编辑班级" : "创建班级"
          }}</text>
          <view class="teacher-page__form-grid">
            <input
              v-model="classForm.name"
              class="teacher-page__input"
              placeholder="班级名称"
            />
            <input
              v-model="classForm.major"
              class="teacher-page__input"
              placeholder="专业"
            />
            <input
              v-model="classForm.semester"
              class="teacher-page__input"
              placeholder="学期，如 2025-2026-1"
            />
            <input
              v-model="classForm.college"
              class="teacher-page__input"
              placeholder="学院"
            />
          </view>
          <view class="teacher-page__form-actions">
            <button
              v-if="teacherStore.classes.length"
              class="teacher-page__ghost-btn"
              @tap="closeClassForm"
            >
              取消
            </button>
            <button class="teacher-page__primary-btn" @tap="submitClass">
              保存班级
            </button>
          </view>
        </view>

        <StateBlock
          v-else-if="teacherStore.isLoading || teacherStore.error"
          :loading="teacherStore.isLoading"
          :error="teacherStore.error"
          @retry="loadPage"
        />

        <template v-else-if="teacherStore.activeClass">
          <view class="teacher-page__class-card">
            <view class="teacher-page__class-main">
              <text class="teacher-page__class-term">{{
                teacherStore.activeClass.semester || "当前学期"
              }}</text>
              <text class="teacher-page__class-name ellipsis">{{
                teacherStore.activeClass.name
              }}</text>
              <text class="teacher-page__class-meta ellipsis"
                >{{ teacherStore.activeClass.college }} ·
                {{ teacherStore.activeClass.major }}</text
              >
            </view>
            <view class="teacher-page__invite">
              <text>邀请码</text>
              <text>{{ teacherStore.activeClass.inviteCode || "--" }}</text>
            </view>
          </view>

          <view class="teacher-page__actions">
            <button
              class="teacher-page__action"
              @tap="openClassForm(teacherStore.activeClass)"
            >
              <image src="/static/icons/class_manage.png" mode="aspectFit" />
              <text>班级资料</text>
            </button>
            <button class="teacher-page__action" @tap="resetInvite">
              <image src="/static/icons/class_key.png" mode="aspectFit" />
              <text>重置邀请码</text>
            </button>
            <button
              class="teacher-page__action teacher-page__action--primary"
              @tap="openNoticeForm()"
            >
              <image src="/static/icons/class_notice.png" mode="aspectFit" />
              <text>发布通知</text>
            </button>
          </view>

          <view v-if="showNoticeForm" class="teacher-page__panel">
            <text class="teacher-page__panel-title">{{
              editingNoticeId ? "编辑通知" : "发布通知"
            }}</text>
            <input
              v-model="noticeForm.title"
              class="teacher-page__input"
              placeholder="通知标题"
            />
            <textarea
              v-model="noticeForm.content"
              class="teacher-page__textarea"
              placeholder="通知内容"
            />
            <input
              v-model="noticeForm.location"
              class="teacher-page__input"
              placeholder="地点（选填）"
            />
            <view class="teacher-page__form-actions">
              <button class="teacher-page__ghost-btn" @tap="closeNoticeForm">
                取消
              </button>
              <button class="teacher-page__primary-btn" @tap="submitNotice">
                保存通知
              </button>
            </view>
          </view>

          <view class="teacher-page__tabs">
            <text
              v-for="tab in tabs"
              :key="tab.value"
              class="teacher-page__tab"
              :class="{ 'teacher-page__tab--active': activeTab === tab.value }"
              @tap="activeTab = tab.value"
            >
              {{ tab.text }}
            </text>
          </view>

          <view v-if="activeTab === 'students'" class="teacher-page__list">
            <input
              v-model="keyword"
              class="teacher-page__search-input"
              placeholder="搜索学生姓名或学号"
              @confirm="reloadCurrentTab"
            />
            <StateBlock
              v-if="!filteredStudents.length"
              empty
              empty-text="暂无学生数据"
            />
            <VirtualList
              v-else
              :list="filteredStudents"
              :item-h="80"
              :height="'600rpx'"
              :loading="teacherStore.isLoading"
              :total="teacherStore.total"
              :page-size="teacherStore.size || 20"
              @loadmore="loadMoreStudents"
            >
              <template #default="{ item }">
                <view class="teacher-page__row">
                  <view class="teacher-page__avatar flex-center"
                    ><text>{{ item.name.slice(0, 1) || "学" }}</text></view
                  >
                  <view class="teacher-page__row-copy">
                    <text class="teacher-page__row-title">{{
                      item.name || "未命名学生"
                    }}</text>
                    <text class="teacher-page__row-desc"
                      >{{ item.studentId || "暂无学号" }} ·
                      {{ item.major || "专业待完善" }}</text
                    >
                  </view>
                  <text
                    class="teacher-page__tag"
                    :class="{ 'teacher-page__tag--ok': item.authStatus === 1 }"
                    >{{ item.authStatus === 1 ? "已实名" : "未实名" }}</text
                  >
                </view>
              </template>
            </VirtualList>
          </view>

          <view v-else-if="activeTab === 'notices'" class="teacher-page__list">
            <StateBlock
              v-if="!teacherStore.notices.length"
              empty
              empty-text="暂无班级通知"
            />
            <VirtualList
              v-else
              :list="teacherStore.notices"
              :item-h="140"
              :height="'600rpx'"
              :loading="teacherStore.isLoading"
              :total="teacherStore.total"
              :page-size="teacherStore.size || 20"
              @loadmore="loadMoreNotices"
            >
              <template #default="{ item }">
                <view class="teacher-page__notice">
                  <view class="teacher-page__notice-head">
                    <text class="teacher-page__notice-title ellipsis">{{
                      item.title
                    }}</text>
                    <text class="teacher-page__notice-time">{{
                      dateText(item.createTime)
                    }}</text>
                  </view>
                  <text class="teacher-page__notice-content ellipsis-2">{{
                    item.content
                  }}</text>
                  <view class="teacher-page__notice-actions">
                    <button @tap="openNoticeForm(item)">编辑</button>
                    <button @tap="confirmDeleteNotice(item)">删除</button>
                  </view>
                </view>
              </template>
            </VirtualList>
          </view>

          <view v-else-if="activeTab === 'scores'" class="teacher-page__list">
            <StateBlock
              v-if="!teacherStore.scores.length"
              empty
              empty-text="暂无成绩数据"
            />
            <VirtualList
              v-else
              :list="teacherStore.scores"
              :item-h="80"
              :height="'600rpx'"
              :loading="teacherStore.isLoading"
              :total="teacherStore.total"
              :page-size="teacherStore.size || 20"
              @loadmore="loadMoreScores"
            >
              <template #default="{ item }">
                <view class="teacher-page__score">
                  <view>
                    <text class="teacher-page__row-title">{{
                      item.userName || "学生"
                    }}</text>
                    <text class="teacher-page__row-desc"
                      >{{ item.courseName }} · {{ item.semester }}</text
                    >
                  </view>
                  <view class="teacher-page__score-value">
                    <text>{{ scoreText(item) }}</text>
                    <text>排名 {{ item.classRank || "--" }}</text>
                  </view>
                </view>
              </template>
            </VirtualList>
          </view>

          <view v-else-if="activeTab === 'exams'" class="teacher-page__list">
            <StateBlock
              v-if="!teacherStore.exams.length"
              empty
              empty-text="暂无考试安排"
            />
            <VirtualList
              v-else
              :list="teacherStore.exams"
              :item-h="120"
              :height="'600rpx'"
              :loading="teacherStore.isLoading"
              :total="teacherStore.total"
              :page-size="teacherStore.size || 20"
              @loadmore="loadMoreExams"
            >
              <template #default="{ item }">
                <view class="teacher-page__exam">
                  <text class="teacher-page__row-title ellipsis">{{
                    item.courseName
                  }}</text>
                  <view class="teacher-page__exam-grid">
                    <text>{{ item.examDate || "日期待定" }}</text>
                    <text>{{ item.examTime || "时间待定" }}</text>
                    <text>{{ item.location || "地点待定" }}</text>
                    <text>{{ item.studentCount || 0 }} 人</text>
                  </view>
                </view>
              </template>
            </VirtualList>
          </view>

          <view
            v-else-if="activeTab === 'evaluation'"
            class="teacher-page__panel"
          >
            <view class="teacher-page__eval-main">
              <text>{{ evaluationAverage }}</text>
              <text>平均评教</text>
            </view>
            <view class="teacher-page__eval-grid">
              <view>
                <text>{{ evaluationTotalTasks }}</text>
                <text>任务</text>
              </view>
              <view>
                <text>{{ evaluationSubmitCount }}</text>
                <text>已提交</text>
              </view>
              <view>
                <text>{{ evaluationPendingCount }}</text>
                <text>待提交</text>
              </view>
            </view>
            <view
              v-for="item in evaluationCourseStats"
              :key="item.courseId"
              class="teacher-page__course-eval"
            >
              <view class="teacher-page__row-copy">
                <text class="teacher-page__row-title">{{
                  item.courseName
                }}</text>
                <text class="teacher-page__row-desc"
                  >已提交 {{ item.submitCount || 0 }} /
                  {{ item.totalTasks || 0 }}</text
                >
              </view>
              <text>{{ item.averageScore || "--" }}</text>
            </view>
          </view>

          <view v-else class="teacher-page__list">
            <view
              v-for="item in teacherStore.timetables"
              :key="item.id"
              class="teacher-page__time-row"
            >
              <text class="teacher-page__time-day"
                >周{{ weekdayText(item.weekday) }}</text
              >
              <view class="teacher-page__row-copy">
                <text class="teacher-page__row-title">{{
                  item.courseName
                }}</text>
                <text class="teacher-page__row-desc"
                  >{{ item.section }} · {{ item.location || "地点待定" }} ·
                  {{ item.className || teacherStore.activeClass.name }}</text
                >
              </view>
            </view>
            <StateBlock
              v-if="!teacherStore.timetables.length"
              empty
              empty-text="暂无课表数据"
            />
          </view>
        </template>
      </template>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted, reactive, ref, watch } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import IconBox from "@/components/IconBox.vue";
import VirtualList from "@/components/VirtualList.vue";
import StateBlock from "@/components/StateBlock.vue";
import { useTeacherStore } from "@/store/teacher";
import { useUserStore } from "@/store/user";

const userStore = useUserStore();
const teacherStore = useTeacherStore();

const activeTab = ref("students");
const keyword = ref("");
const showClassForm = ref(false);
const editingClassId = ref("");
const showNoticeForm = ref(false);
const editingNoticeId = ref("");
const classForm = reactive({ name: "", major: "", semester: "", college: "" });
const noticeForm = reactive({
  title: "",
  content: "",
  location: "",
  type: "班级通知",
});

const isTeacher = computed(() => Number(userStore.detail?.role) === 2);
const evaluationAverage = computed(
  () => teacherStore.evaluationStats?.averageScore || "--",
);
const evaluationTotalTasks = computed(
  () => teacherStore.evaluationStats?.totalTasks || 0,
);
const evaluationSubmitCount = computed(
  () => teacherStore.evaluationStats?.submitCount || 0,
);
const evaluationPendingCount = computed(
  () => teacherStore.evaluationStats?.pendingCount || 0,
);
const evaluationCourseStats = computed(
  () => teacherStore.evaluationStats?.courseStatistics || [],
);
const metrics = computed(() => [
  { label: "班级", value: teacherStore.classes.length },
  { label: "学生", value: teacherStore.students.length },
  { label: "通知", value: teacherStore.notices.length },
  { label: "均分", value: teacherStore.averageScore },
]);
const filteredStudents = computed(() => {
  const text = keyword.value.trim();
  if (!text) return teacherStore.students;
  return teacherStore.students.filter((item) =>
    `${item.name}${item.studentId}`.includes(text),
  );
});
const tabs = [
  { text: "学生", value: "students" },
  { text: "通知", value: "notices" },
  { text: "成绩", value: "scores" },
  { text: "考试", value: "exams" },
  { text: "评教", value: "evaluation" },
  { text: "课表", value: "timetable" },
];

async function loadProfile() {
  try {
    await userStore.fetchProfile(true);
  } catch (error) {}
}

async function loadPage() {
  await loadProfile();
  if (!isTeacher.value) return;
  try {
    await teacherStore.fetchClasses(true);
    if (teacherStore.activeClassId)
      await teacherStore.refreshClassWorkspace(teacherStore.activeClassId);
  } catch (error) {}
}

async function switchClass(classId) {
  try {
    await teacherStore.refreshClassWorkspace(classId);
  } catch (error) {}
}

function openClassForm(item) {
  editingClassId.value = item?.id || "";
  Object.assign(classForm, {
    name: item?.name || "",
    major: item?.major || userStore.detail?.major || "",
    semester: item?.semester || "",
    college: item?.college || userStore.detail?.college || "",
  });
  showClassForm.value = true;
}

function closeClassForm() {
  showClassForm.value = false;
  editingClassId.value = "";
}

async function submitClass() {
  if (
    !classForm.name ||
    !classForm.major ||
    !classForm.semester ||
    !classForm.college
  ) {
    uni.showToast({ title: "请完整填写班级资料", icon: "none" });
    return;
  }
  try {
    await teacherStore.saveClass({ ...classForm }, editingClassId.value);
    uni.showToast({ title: "保存成功", icon: "none" });
    closeClassForm();
    if (teacherStore.activeClassId)
      await teacherStore.refreshClassWorkspace(teacherStore.activeClassId);
  } catch (error) {}
}

async function resetInvite() {
  try {
    await teacherStore.resetInviteCode();
    uni.showToast({ title: "邀请码已刷新", icon: "none" });
  } catch (error) {}
}

function openNoticeForm(item) {
  editingNoticeId.value = item?.id || "";
  Object.assign(noticeForm, {
    title: item?.title || "",
    content: item?.content || "",
    location: item?.location || "",
    type: item?.type || "班级通知",
  });
  showNoticeForm.value = true;
}

function closeNoticeForm() {
  showNoticeForm.value = false;
  editingNoticeId.value = "";
}

async function submitNotice() {
  if (!noticeForm.title || !noticeForm.content) {
    uni.showToast({ title: "请填写通知标题和内容", icon: "none" });
    return;
  }
  try {
    await teacherStore.saveNotice({ ...noticeForm }, editingNoticeId.value);
    uni.showToast({ title: "通知已保存", icon: "none" });
    closeNoticeForm();
  } catch (error) {}
}

function confirmDeleteNotice(item) {
  uni.showModal({
    title: "删除通知",
    content: `确认删除“${item.title}”？`,
    success: async (res) => {
      if (!res.confirm) return;
      try {
        await teacherStore.removeNotice(item.id);
        uni.showToast({ title: "已删除", icon: "none" });
      } catch (error) {}
    },
  });
}

function reloadCurrentTab(page = 1) {
  const nextPage = Number(page) || 1;
  if (activeTab.value === "students")
    teacherStore.fetchStudents(teacherStore.activeClassId, {
      keyword: keyword.value,
      page: nextPage,
      pageSize: teacherStore.size || 20,
    });
  if (activeTab.value === "notices")
    teacherStore.fetchNotices(teacherStore.activeClassId, {
      page: nextPage,
      pageSize: teacherStore.size || 20,
    });
  if (activeTab.value === "scores")
    teacherStore.fetchScores(teacherStore.activeClassId, {
      page: nextPage,
      pageSize: teacherStore.size || 20,
    });
  if (activeTab.value === "exams")
    teacherStore.fetchExams(teacherStore.activeClassId, {
      page: nextPage,
      pageSize: teacherStore.size || 20,
    });
}

function loadMoreStudents() {
  const nextPage = teacherStore.page + 1;
  teacherStore.fetchStudents(teacherStore.activeClassId, {
    keyword: keyword.value,
    page: nextPage,
    pageSize: teacherStore.size || 20,
  });
}

function loadMoreNotices() {
  const nextPage = teacherStore.page + 1;
  teacherStore.fetchNotices(teacherStore.activeClassId, {
    page: nextPage,
    pageSize: teacherStore.size || 20,
  });
}

function loadMoreExams() {
  const nextPage = teacherStore.page + 1;
  teacherStore.fetchExams(teacherStore.activeClassId, {
    page: nextPage,
    pageSize: teacherStore.size || 20,
  });
}

function scoreText(item = {}) {
  return item.score == null ? "--" : item.score;
}

function dateText(value) {
  return String(value || "").slice(0, 10);
}

function weekdayText(value) {
  return (
    ["", "一", "二", "三", "四", "五", "六", "日"][Number(value)] ||
    value ||
    "-"
  );
}

watch(activeTab, (tab) => {
  if (!teacherStore.activeClassId) return;
  if (tab === "students")
    teacherStore.fetchStudents(teacherStore.activeClassId, {
      page: 1,
      pageSize: teacherStore.size || 20,
    });
  if (tab === "notices")
    teacherStore.fetchNotices(teacherStore.activeClassId, {
      page: 1,
      pageSize: teacherStore.size || 20,
    });
  if (tab === "scores")
    teacherStore.fetchScores(teacherStore.activeClassId, {
      page: 1,
      pageSize: teacherStore.size || 20,
    });
  if (tab === "exams")
    teacherStore.fetchExams(teacherStore.activeClassId, {
      page: 1,
      pageSize: teacherStore.size || 20,
    });
  if (tab === "evaluation")
    teacherStore.fetchEvaluationStats(teacherStore.activeClassId);
  if (tab === "timetable")
    teacherStore.fetchTimetables({ classId: teacherStore.activeClassId });
});

onMounted(loadPage);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.teacher-page {
  min-height: 100vh;
  background: #f5f6ff;

  &__body {
    padding: 32rpx 44rpx 72rpx;
  }

  &__refresh {
    width: 56rpx;
    height: 56rpx;
    padding: 0;
    border-radius: $radius-full;
    background: #eef3ff;
  }

  &__refresh image {
    width: 30rpx;
    height: 30rpx;
  }

  &__locked {
    padding: 92rpx 42rpx;
    border-radius: 34rpx;
    background: #ffffff;
    text-align: center;
    box-shadow: 0 18rpx 54rpx rgba(52, 76, 136, 0.06);
  }

  &__locked-icon {
    margin: 0 auto 28rpx;
  }

  &__locked-title,
  &__locked-desc {
    display: block;
  }

  &__locked-title {
    color: #172852;
    font-size: 38rpx;
    font-weight: $font-weight-medium;
  }

  &__locked-desc {
    margin-top: 18rpx;
    color: #667597;
    font-size: 26rpx;
    line-height: 1.6;
  }

  &__hero {
    display: flex;
    align-items: center;
    min-height: 220rpx;
    padding: 42rpx;
    border-radius: 42rpx;
    background: linear-gradient(135deg, #005da7, #5aa9ff);
    color: #ffffff;
    box-shadow: 0 24rpx 58rpx rgba(0, 93, 167, 0.2);
  }

  &__hero-copy {
    flex: 1;
    min-width: 0;
  }

  &__eyebrow {
    color: rgba(255, 255, 255, 0.72);
    font-size: 20rpx;
    letter-spacing: 4rpx;
  }

  &__title {
    display: block;
    margin-top: 12rpx;
    font-size: 48rpx;
    line-height: 1.15;
  }

  &__subtitle {
    display: block;
    margin-top: 12rpx;
    color: rgba(255, 255, 255, 0.84);
    font-size: 24rpx;
  }

  &__hero-mark {
    flex-shrink: 0;
    width: 104rpx;
    height: 104rpx;
    margin-left: 28rpx;
    border-radius: 30rpx;
    background: rgba(255, 255, 255, 0.18);
    font-size: 44rpx;
  }

  &__metrics {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 18rpx;
    margin-top: 28rpx;
  }

  &__metric {
    padding: 28rpx 8rpx;
    border-radius: 24rpx;
    background: #ffffff;
    text-align: center;
    box-shadow: 0 12rpx 32rpx rgba(52, 76, 136, 0.06);
  }

  &__metric-value,
  &__metric-label {
    display: block;
  }

  &__metric-value {
    color: #005da7;
    font-size: 36rpx;
    font-weight: $font-weight-bold;
  }

  &__metric-label {
    margin-top: 8rpx;
    color: #667597;
    font-size: 22rpx;
  }

  &__section-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 42rpx 0 22rpx;
    color: #172852;
    font-size: 34rpx;
    font-weight: $font-weight-medium;
  }

  &__plain-btn {
    margin: 0;
    padding: 0 22rpx;
    height: 54rpx;
    border-radius: 18rpx;
    background: #e4edff;
    color: #005da7;
    font-size: 24rpx;
    line-height: 54rpx;
  }

  &__class-strip {
    display: flex;
    gap: 18rpx;
    overflow-x: auto;
    padding-bottom: 8rpx;
  }

  &__class-chip {
    flex: 0 0 auto;
    max-width: 320rpx;
    padding: 18rpx 26rpx;
    border-radius: 22rpx;
    background: #e8eefc;
    color: #53658f;
    font-size: 26rpx;
  }

  &__class-chip--active {
    background: #005da7;
    color: #ffffff;
  }

  &__panel,
  &__class-card,
  &__notice,
  &__row,
  &__score,
  &__exam,
  &__time-row {
    border-radius: 30rpx;
    background: #ffffff;
    box-shadow: 0 16rpx 44rpx rgba(52, 76, 136, 0.06);
  }

  &__panel {
    margin-top: 26rpx;
    padding: 32rpx;
  }

  &__panel-title {
    display: block;
    margin-bottom: 24rpx;
    color: #172852;
    font-size: 30rpx;
    font-weight: $font-weight-medium;
  }

  &__form-grid {
    display: grid;
    gap: 18rpx;
  }

  &__input,
  &__textarea,
  &__search-input {
    width: 100%;
    box-sizing: border-box;
    border-radius: 22rpx;
    background: #eef3ff;
    color: #172852;
    font-size: 26rpx;
  }

  &__input,
  &__search-input {
    height: 86rpx;
    padding: 0 26rpx;
  }

  &__textarea {
    height: 180rpx;
    margin-top: 18rpx;
    padding: 24rpx 26rpx;
  }

  &__form-actions {
    display: flex;
    gap: 22rpx;
    margin-top: 24rpx;
  }

  &__ghost-btn,
  &__primary-btn {
    flex: 1;
    height: 84rpx;
    border-radius: 22rpx;
    font-size: 28rpx;
    line-height: 84rpx;
  }

  &__ghost-btn {
    background: #eef3ff;
    color: #53658f;
  }

  &__primary-btn {
    background: linear-gradient(135deg, #005da7, #58a6ff);
    color: #ffffff;
  }

  &__class-card {
    display: flex;
    align-items: center;
    margin-top: 26rpx;
    padding: 34rpx;
  }

  &__class-main {
    flex: 1;
    min-width: 0;
  }

  &__class-term {
    color: #246900;
    font-size: 22rpx;
  }

  &__class-name {
    display: block;
    margin-top: 8rpx;
    color: #172852;
    font-size: 34rpx;
    font-weight: $font-weight-medium;
  }

  &__class-meta {
    display: block;
    margin-top: 10rpx;
    color: #667597;
    font-size: 24rpx;
  }

  &__invite {
    flex: 0 0 160rpx;
    text-align: right;
  }

  &__invite text {
    display: block;
  }

  &__invite text:first-child {
    color: #8290b4;
    font-size: 22rpx;
  }

  &__invite text:last-child {
    margin-top: 8rpx;
    color: #005da7;
    font-size: 30rpx;
    font-weight: $font-weight-bold;
  }

  &__actions {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18rpx;
    margin-top: 22rpx;
  }

  &__action {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 148rpx;
    padding: 0;
    border-radius: 26rpx;
    background: #ffffff;
    color: #53658f;
    font-size: 22rpx;
    box-shadow: 0 12rpx 32rpx rgba(52, 76, 136, 0.06);
  }

  &__action image {
    width: 42rpx;
    height: 42rpx;
    margin-bottom: 14rpx;
  }

  &__action--primary {
    background: #e7f6ff;
    color: #005da7;
  }

  &__tabs {
    display: flex;
    gap: 14rpx;
    overflow-x: auto;
    margin: 34rpx 0 24rpx;
  }

  &__tab {
    flex: 0 0 auto;
    padding: 16rpx 26rpx;
    border-radius: 22rpx;
    background: #e8eefc;
    color: #667597;
    font-size: 24rpx;
  }

  &__tab--active {
    background: #005da7;
    color: #ffffff;
  }

  &__list {
    display: grid;
    gap: 22rpx;
  }

  &__row,
  &__score,
  &__exam,
  &__time-row {
    display: flex;
    align-items: center;
    padding: 26rpx;
  }

  &__avatar {
    flex-shrink: 0;
    width: 72rpx;
    height: 72rpx;
    margin-right: 22rpx;
    border-radius: 20rpx;
    background: #dce7ff;
    color: #005da7;
    font-size: 28rpx;
  }

  &__row-copy {
    flex: 1;
    min-width: 0;
  }

  &__row-title,
  &__row-desc {
    display: block;
  }

  &__row-title {
    color: #172852;
    font-size: 28rpx;
    font-weight: $font-weight-medium;
  }

  &__row-desc {
    margin-top: 8rpx;
    color: #667597;
    font-size: 22rpx;
  }

  &__tag {
    flex-shrink: 0;
    padding: 8rpx 14rpx;
    border-radius: 18rpx;
    background: #fff7e8;
    color: #ff9500;
    font-size: 22rpx;
  }

  &__tag--ok {
    background: #e8fbf2;
    color: #246900;
  }

  &__notice {
    padding: 28rpx;
  }

  &__notice-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__notice-title {
    flex: 1;
    min-width: 0;
    color: #172852;
    font-size: 30rpx;
    font-weight: $font-weight-medium;
  }

  &__notice-time {
    margin-left: 18rpx;
    color: #8290b4;
    font-size: 22rpx;
  }

  &__notice-content {
    display: block;
    margin-top: 14rpx;
    color: #667597;
    font-size: 24rpx;
    line-height: 1.55;
  }

  &__notice-actions {
    display: flex;
    justify-content: flex-end;
    gap: 14rpx;
    margin-top: 18rpx;
  }

  &__notice-actions button {
    margin: 0;
    padding: 0 20rpx;
    height: 54rpx;
    border-radius: 18rpx;
    background: #eef3ff;
    color: #005da7;
    font-size: 22rpx;
    line-height: 54rpx;
  }

  &__score {
    justify-content: space-between;
  }

  &__score-value {
    flex-shrink: 0;
    text-align: right;
  }

  &__score-value text {
    display: block;
  }

  &__score-value text:first-child {
    color: #005da7;
    font-size: 38rpx;
    font-weight: $font-weight-bold;
  }

  &__score-value text:last-child {
    margin-top: 6rpx;
    color: #8290b4;
    font-size: 20rpx;
  }

  &__exam {
    display: block;
  }

  &__exam-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14rpx;
    margin-top: 20rpx;
    color: #667597;
    font-size: 22rpx;
  }

  &__eval-main {
    text-align: center;
  }

  &__eval-main text {
    display: block;
  }

  &__eval-main text:first-child {
    color: #005da7;
    font-size: 72rpx;
    font-weight: $font-weight-bold;
  }

  &__eval-main text:last-child {
    color: #667597;
    font-size: 24rpx;
  }

  &__eval-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16rpx;
    margin-top: 28rpx;
  }

  &__eval-grid view {
    padding: 22rpx 8rpx;
    border-radius: 22rpx;
    background: #eef3ff;
    text-align: center;
  }

  &__eval-grid text {
    display: block;
  }

  &__eval-grid text:first-child {
    color: #172852;
    font-size: 32rpx;
    font-weight: $font-weight-medium;
  }

  &__eval-grid text:last-child {
    margin-top: 8rpx;
    color: #667597;
    font-size: 22rpx;
  }

  &__course-eval {
    display: flex;
    align-items: center;
    margin-top: 18rpx;
    padding: 22rpx;
    border-radius: 22rpx;
    background: #f5f7ff;
  }

  &__course-eval > text {
    flex-shrink: 0;
    margin-left: 18rpx;
    color: #005da7;
    font-size: 34rpx;
    font-weight: $font-weight-bold;
  }

  &__time-day {
    flex-shrink: 0;
    width: 72rpx;
    margin-right: 22rpx;
    color: #005da7;
    font-size: 26rpx;
    font-weight: $font-weight-medium;
  }
}
</style>
