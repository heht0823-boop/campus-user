<template>
  <view class="page-container course-list">
    <view class="page-header">
      <AppHeader title="课程查询" show-back />
    </view>

    <view class="page-body course-list__body">
      <view class="course-list__search flex-start">
        <image src="/static/icons/search.png" mode="aspectFit" />
        <input
          v-model="keyword"
          placeholder="搜索课程名称或教室"
          placeholder-class="course-list__placeholder"
          confirm-type="search"
        />
      </view>

      <scroll-view class="course-list__tabs" scroll-x :show-scrollbar="false">
        <view class="course-list__tabs-inner">
          <text
            v-for="semester in displaySemesters"
            :key="semester"
            class="course-list__tab"
            :class="{ 'course-list__tab--active': activeSemester === semester }"
            @tap="selectSemester(semester)"
          >
            {{ semester }}
          </text>
        </view>
      </scroll-view>

      <StateBlock
        v-if="isLoading || error || !displayList.length"
        :loading="isLoading"
        :error="error"
        :empty="!isLoading && !displayList.length"
        empty-text="暂无课程"
        @retry="refresh"
      />

      <view v-else class="course-list__items">
        <view
          v-for="item in displayList"
          :key="item.key"
          class="course-list__item"
          @tap="openCourse(item)"
        >
          <view class="course-list__avatar flex-center">
            <text>{{ courseInitial(item) }}</text>
          </view>
          <view class="course-list__main">
            <view class="course-list__title-row flex-between">
              <text class="course-list__title ellipsis">{{
                item.courseName
              }}</text>
              <text class="course-list__credit">{{
                item.semester || "未分学期"
              }}</text>
            </view>
            <view class="course-list__meta flex-wrap">
              <text v-if="item.location">{{ item.location }}</text>
              <text>{{ item.timeText }}</text>
            </view>
          </view>
          <image
            class="course-list__arrow"
            src="/static/icons/arrow_right.png"
            mode="aspectFit"
          />
        </view>

        <LoadMore
          :loading="isLoading"
          :has-more="displayList.length < filteredList.length"
          :total="filteredList.length"
          :page-size="PAGE_SIZE"
          :current-length="displayList.length"
          @loadmore="loadMore"
        />
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { onPullDownRefresh, onReachBottom } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import LoadMore from "@/components/LoadMore.vue";
import StateBlock from "@/components/StateBlock.vue";
import { getMyTimetables } from "@/apis/course";

const ALL = "全部";
const PAGE_SIZE = 10;

const rawList = ref([]);
const page = ref(1);
const keyword = ref("");
const activeSemester = ref(ALL);
const isLoading = ref(false);
const error = ref(null);

const courseList = computed(() => aggregateCourses(rawList.value));
const displaySemesters = computed(() => {
  const values = Array.from(
    new Set(courseList.value.map((item) => item.semester).filter(Boolean)),
  );
  return [ALL, ...values];
});
const filteredList = computed(() => {
  const key = keyword.value.trim().toLowerCase();
  return courseList.value.filter((item) => {
    const matchedSemester =
      activeSemester.value === ALL || item.semester === activeSemester.value;
    if (!matchedSemester) return false;
    if (!key) return true;
    return [item.courseName, item.location, item.timeText].some((value) =>
      String(value || "")
        .toLowerCase()
        .includes(key),
    );
  });
});
const displayList = computed(() => {
  const start = (page.value - 1) * PAGE_SIZE;
  return filteredList.value.slice(start, start + PAGE_SIZE);
});

function aggregateCourses(list) {
  const map = new Map();
  list.forEach((item = {}) => {
    const courseName = item.courseName || "";
    const key = `${item.courseId || courseName}-${item.semester || "none"}`;
    const current = map.get(key) || {
      key,
      courseId: item.courseId,
      courseName,
      semester: item.semester || "",
      location: item.location || "",
      rows: [],
    };
    current.rows.push(item);
    if (!current.location && item.location) current.location = item.location;
    map.set(key, current);
  });
  return Array.from(map.values()).map((item) => {
    const timeText = item.rows
      .map((row) => {
        const weekday = row.weekday ? `周${row.weekday}` : "";
        const week =
          row.weekStart && row.weekEnd
            ? `第${row.weekStart}-${row.weekEnd}周`
            : "";
        return [week, weekday, row.section].filter(Boolean).join(" ");
      })
      .filter(Boolean)
      .join(" / ");
    return { ...item, timeText: timeText || "时间待定" };
  });
}

async function refresh() {
  isLoading.value = true;
  error.value = null;
  try {
    const res = await getMyTimetables();
    rawList.value = res.list || [];
    page.value = 1;
  } catch (err) {
    error.value = err;
  } finally {
    isLoading.value = false;
    uni.stopPullDownRefresh();
  }
}

function selectSemester(semester) {
  activeSemester.value = semester;
  page.value = 1;
}

function loadMore() {
  const totalPages = Math.ceil(filteredList.value.length / PAGE_SIZE);
  if (page.value >= totalPages) return;
  page.value += 1;
}

function openCourse(item) {
  if (!item.courseId) return;
  uni.navigateTo({ url: `/pages/course/detail?id=${item.courseId}` });
}

function courseInitial(item) {
  return String(item.courseName || "课")
    .trim()
    .slice(0, 1);
}

onMounted(refresh);
onPullDownRefresh(refresh);
onReachBottom(loadMore);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.course-list {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-32 $spacing-64;
  }

  &__search {
    height: 88rpx;
    padding: 0 $spacing-28;
    border-radius: 44rpx;
    background: $surface_container_high;
  }

  &__search image {
    width: 36rpx;
    height: 36rpx;
    margin-right: $spacing-16;
  }

  &__search input {
    flex: 1;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__placeholder {
    color: $text-placeholder;
  }

  &__tabs {
    width: 100%;
    margin: $spacing-28 0;
    white-space: nowrap;
  }

  &__tabs-inner {
    display: inline-flex;
    align-items: center;
    gap: $spacing-16;
  }

  &__tab {
    display: inline-flex;
    align-items: center;
    height: 64rpx;
    padding: 0 $spacing-28;
    border-radius: 32rpx;
    background: $surface_container_low;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
  }

  &__tab--active {
    background: $primary;
    color: $on_primary;
  }

  &__item {
    display: flex;
    align-items: center;
    min-height: 144rpx;
    margin-bottom: $spacing-24;
    padding: $spacing-28;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 12rpx 36rpx rgba(42, 78, 148, 0.08);
  }

  &__avatar {
    flex-shrink: 0;
    width: 84rpx;
    height: 84rpx;
    margin-right: $spacing-24;
    border-radius: $radius-lg;
    background: $surface_container_low;
    color: $primary;
    font-size: $font-size-lg-rpx;
    font-weight: $font-weight-medium;
  }

  &__main {
    flex: 1;
    min-width: 0;
  }

  &__title-row {
    min-width: 0;
  }

  &__title {
    flex: 1;
    color: $text-primary;
    font-size: $font-size-base-rpx;
    font-weight: $font-weight-medium;
  }

  &__credit {
    flex-shrink: 0;
    margin-left: $spacing-16;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__meta {
    margin-top: $spacing-12;
  }

  &__meta text {
    margin-right: $spacing-14;
    margin-bottom: $spacing-8;
    padding: $spacing-6 $spacing-14;
    border-radius: $radius-md;
    background: $surface_container_low;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__arrow {
    flex-shrink: 0;
    width: 28rpx;
    height: 28rpx;
    margin-left: $spacing-16;
  }

  &__more {
    display: block;
    padding: $spacing-28 0;
    color: $text-placeholder;
    font-size: $font-size-sm-rpx;
    text-align: center;
  }
}
</style>
