import db from "./database";

const MOCK_SERVER_ENABLED = true;
const MOCK_DELAY = 180;

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function pageOf(list, params = {}) {
  const page = Number(params.page || 1);
  const pageSize = Number(params.pageSize || 20);
  const start = (page - 1) * pageSize;
  return {
    list: list.slice(start, start + pageSize),
    total: list.length,
    page,
    pageSize,
  };
}

function findById(list, id) {
  return (
    list.find(
      (item) =>
        String(item.id) === String(id) || String(item.courseId) === String(id),
    ) || list[0]
  );
}

function ok(data) {
  return clone(data);
}

function cardRecord(item = {}) {
  return {
    id: item.id,
    amount: item.amount,
    type: item.type,
    location: item.location,
    orderNo: item.orderNo,
    createTime: item.createTime,
  };
}

function announcement(item = {}) {
  return {
    id: item.id,
    type: item.type,
    publisher: item.publisher,
    title: item.title,
    content: item.content,
    viewCount: item.viewCount,
    createTime: item.createTime,
  };
}

function courseElective(item = {}) {
  return {
    id: item.id,
    courseId: item.courseId,
    name: item.name,
    courseName: item.courseName,
    teacherId: item.teacherId,
    teacherUserId: item.teacherUserId,
    teacherName: item.teacherName,
    teacherAvatar: item.teacherAvatar,
    credit: item.credit,
    type: item.type,
    college: item.college,
    maxStudent: item.maxStudent,
    currentCount: item.currentCount,
    description: item.description,
    tags: item.tags,
    semester: item.semester,
    location: item.location,
    timeText: item.timeText,
    isSelected: item.isSelected,
  };
}

function courseEvaluation(item = {}) {
  return {
    courseId: item.courseId,
    courseName: item.courseName,
    teacherId: item.teacherId,
    teacherUserId: item.teacherUserId,
    teacherName: item.teacherName,
    teacherAvatar: item.teacherAvatar,
    semester: item.semester,
    credit: item.credit,
    evaluationStatus: item.evaluationStatus,
    evaluationId: item.evaluationId,
    evaluationScore: item.evaluationScore,
    evaluationContent: item.evaluationContent,
    evaluationTime: item.evaluationTime,
  };
}

function timetable(item = {}) {
  return {
    id: item.id,
    courseId: item.courseId,
    courseName: item.courseName,
    teacherId: item.teacherId,
    weekStart: item.weekStart,
    weekEnd: item.weekEnd,
    weekday: item.weekday,
    section: item.section,
    location: item.location,
    semester: item.semester,
  };
}

function scoreList(item = {}) {
  return {
    id: item.id,
    courseId: item.courseId,
    courseName: item.courseName,
    teacherId: item.teacherId,
    semester: item.semester,
    score: item.score,
    gpa: item.gpa,
    credit: item.credit,
    usualScore: item.usualScore,
    midScore: item.midScore,
    finalScore: item.finalScore,
    usualWeight: item.usualWeight,
    midWeight: item.midWeight,
    finalWeight: item.finalWeight,
    classRank: item.classRank,
    teacherComment: item.teacherComment,
    createTime: item.createTime,
  };
}

function scoreDetail(item = {}) {
  return {
    ...scoreList(item),
    teacherName: item.teacherName,
    rankingPercent: item.rankingPercent || item.rankPercent,
  };
}

function scoreCheck(item = {}) {
  return {
    id: item.id,
    courseId: item.courseId,
    courseName: item.courseName,
    semester: item.semester,
    score: item.score,
    gpa: item.gpa,
    credit: item.credit,
    usualScore: item.usualScore,
    midScore: item.midScore,
    finalScore: item.finalScore,
    classRank: item.classRank,
    createTime: item.createTime,
  };
}

function businessCommon(item = {}) {
  return {
    id: item.id,
    type: item.type,
    moduleType: item.moduleType,
    userId: item.userId,
    publisherName: item.publisherName,
    publisherAvatar: item.publisherAvatar,
    description: item.description,
    status: item.status,
    isLiked: item.isLiked,
    isFavorited: item.isFavorited,
    likeCount: item.likeCount,
    commentCount: item.commentCount,
    image: item.image,
    imageList: item.imageList,
    comments: item.comments,
    createTime: item.createTime,
  };
}

function businessList(item = {}) {
  const base = businessCommon(item);
  if (item.moduleType === "lost")
    return {
      ...base,
      title: item.title,
      location: item.location,
      eventTime: item.eventTime,
      remark: item.remark,
    };
  if (item.moduleType === "run")
    return {
      ...base,
      title: item.title,
      location: item.location,
      startLocation: item.startLocation,
      endLocation: item.endLocation,
      price: item.price,
      deadline: item.deadline,
    };
  return {
    ...base,
    title: item.title,
    name: item.name,
    price: item.price,
    location: item.location,
  };
}

function businessDetail(item = {}) {
  return {
    ...businessList(item),
    publisherCollege: item.publisherCollege,
    publisherMajor: item.publisherMajor,
    statusText: item.statusText || "",
    viewCount: item.viewCount,
  };
}

function businessFavorite(item = {}) {
  return {
    id: item.id,
    type: item.type,
    moduleType: item.moduleType,
    title: item.title,
    description: item.description,
    price: item.price,
    location: item.location,
    startLocation: item.startLocation,
    endLocation: item.endLocation,
    status: item.status,
    image: item.image,
    imageList: item.imageList,
    createTime: item.createTime,
  };
}

function myPublish(item = {}, index = 0) {
  return {
    id: item.id,
    orderId: index + 1,
    orderNo: `MYPUBLISH20260506${String(index + 1).padStart(3, "0")}`,
    moduleType: item.moduleType,
    type: item.type,
    title: item.title,
    description: item.description,
    image: item.image,
    price: item.price,
    amount: item.price || item.reward || 0,
    status: item.status,
    statusText: item.statusText || "已发布",
    viewCount: item.viewCount,
    commentCount: item.commentCount,
    createTime: item.createTime,
  };
}

function feedbackList(item = {}) {
  return {
    id: item.id,
    userId: item.userId,
    userName: item.userName,
    userAvatar: item.userAvatar,
    title: item.title,
    content: item.content,
    status: item.status,
    handleDepartment: item.handleDepartment,
    handleContent: item.handleContent,
    handleTime: item.handleTime,
    satisfaction: item.satisfaction,
    createTime: item.createTime,
  };
}

function feedbackDetail(item = {}) {
  return { ...feedbackList(item), imageList: item.imageList };
}

function messageList(item = {}) {
  return {
    id: item.id,
    type: item.type,
    title: item.title,
    content: item.content,
    relatedId: item.relatedId,
    isRead: item.isRead,
    createTime: item.createTime,
  };
}

function messageDetail(item = {}) {
  return {
    ...messageList(item),
    relatedType: item.relatedType,
    cover: item.cover,
  };
}

function chatSession(item = {}) {
  return {
    sessionId: item.sessionId,
    otherUserId: item.otherUserId,
    otherUserName: item.otherUserName,
    otherUserAvatar: item.otherUserAvatar,
    lastMessage: item.lastMessage,
    lastMessageTime: item.lastMessageTime,
    unreadCount: item.unreadCount,
  };
}

function chatMessage(item = {}) {
  return {
    id: item.id,
    sessionId: item.sessionId,
    senderId: item.senderId || (item.isMine ? 1 : item.receiverId || 2),
    receiverId: item.receiverId || (item.isMine ? 2 : 1),
    msgType: item.msgType,
    content: item.content,
    fileUrl: item.fileUrl || item.image || "",
    voiceDuration: item.voiceDuration,
    status: item.status || 1,
    isMine: item.isMine,
    createTime: item.createTime,
  };
}

function orders() {
  return db.businesses.slice(0, 12).map((item, index) => ({
    id: index + 1,
    orderNo: `MOCKORDER20260506${String(index + 1).padStart(3, "0")}`,
    businessType: item.moduleType,
    businessId: item.id,
    businessTitle: item.title,
    amount: item.price || item.reward || 0,
    status: index % 3,
    payStatus: index % 2,
    buyerUserId: 1,
    sellerUserId: item.userId,
    publisherUserId: item.userId,
    acceptUserId: index % 2 ? 1 : item.userId,
    createTime: item.createTime,
    image: item.image,
  }));
}

function search(params = {}) {
  const keyword = String(params.keyword || "").trim();
  const pool = [
    ...db.businesses,
    ...db.courses.map((item) => ({
      ...item,
      type: "course",
      title: item.courseName,
      teacher: item.teacherName,
    })),
    ...db.feedbacks.map((item) => ({
      ...item,
      type: "feedback",
      description: item.content,
    })),
  ];
  const matched = keyword
    ? pool.filter((item) =>
        `${item.title || item.name || ""}${item.description || ""}${item.location || ""}${item.teacher || ""}`.includes(
          keyword,
        ),
      )
    : pool;
  const toResult = (item = {}) => ({
    id: item.id,
    type: item.type,
    title: item.title || item.name,
    description: item.description || item.content,
    location: item.location || item.startLocation || item.endLocation,
    price: item.price,
    viewCount: item.viewCount,
    credit: item.credit,
    teacher: item.teacher,
    college: item.college,
    tags: item.tags,
    createTime: item.createTime,
    image: item.image,
  });
  return pageOf(
    (matched.length ? matched : pool.slice(0, 12)).map(toResult),
    params,
  );
}

function cardStats(params = {}) {
  const expenses = db.records.filter((item) => item.type === 2);
  const sumBy = (category) =>
    expenses
      .filter((item) => item.category === category)
      .reduce((total, item) => total + Number(item.amount || 0), 0);
  const eating = sumBy("eating");
  const shopping = sumBy("shopping");
  const entertainment = sumBy("entertainment");
  const other = sumBy("other");
  const total = eating + shopping + entertainment + other;
  const toPercent = (value) =>
    total ? Number(((value / total) * 100).toFixed(1)) : 0;
  const trend = Array.from({ length: 30 }, (_, index) => ({
    date: `2026-05-${String(index + 1).padStart(2, "0")}`,
    amount: Number((8 + ((index * 7) % 46) + (index % 4) * 2.6).toFixed(2)),
  }));
  return {
    thisMonthTotal: Number(total.toFixed(2)),
    percentChange: 12.8,
    breakdown: {
      eatingPercent: toPercent(eating),
      shoppingPercent: toPercent(shopping),
      entertainmentPercent: toPercent(entertainment),
      otherPercent: toPercent(other),
    },
    trend,
    records: pageOf(db.records.map(cardRecord), params),
  };
}

function cardInfoStats() {
  const expenses = db.records.filter((item) => item.type === 2);
  const sumBy = (category) =>
    expenses
      .filter((item) => item.category === category)
      .reduce((total, item) => total + Number(item.amount || 0), 0);
  const eatingTotal = Number(sumBy("eating").toFixed(2));
  const shoppingTotal = Number(sumBy("shopping").toFixed(2));
  const otherTotal = Number(
    expenses
      .filter((item) => !["eating", "shopping"].includes(item.category))
      .reduce((total, item) => total + Number(item.amount || 0), 0)
      .toFixed(2),
  );
  const monthTotal = Number(
    (eatingTotal + shoppingTotal + otherTotal).toFixed(2),
  );
  const percent = (value) =>
    monthTotal ? Number(((value / monthTotal) * 100).toFixed(1)) : 0;
  return {
    monthTotal,
    eatingTotal,
    shoppingTotal,
    otherTotal,
    eatingPercent: percent(eatingTotal),
    shoppingPercent: percent(shoppingTotal),
    otherPercent: percent(otherTotal),
  };
}

const routes = [
  [
    "GET",
    /^\/announcements$/,
    ({ data }) => pageOf(db.announcements.map(announcement), data),
  ],
  [
    "GET",
    /^\/announcements\/(\d+)$/,
    ({ match }) => announcement(findById(db.announcements, match[1])),
  ],
  [
    "POST",
    /^\/auth\/(wx-login|login)$/,
    () => ({ token: "mock-token", user: db.users[0] }),
  ],
  [
    "GET",
    /^\/users\/profile$/,
    () => ({
      user: db.users[0],
      recentPosts: db.businesses
        .slice(0, 8)
        .map((item) => ({
          id: item.id,
          title: item.title,
          content: item.description,
          viewCount: item.viewCount,
          likeCount: item.likeCount,
          commentCount: item.commentCount,
          createTime: item.createTime,
        })),
    }),
  ],
  [
    "GET",
    /^\/users\/(\d+)\/public-profile$/,
    ({ match }) => ({
      user: {
        ...findById(db.users, match[1]),
        bio: "热爱校园服务与前端开发。",
        publishCount: 12,
        likeCount: 88,
        isFollowed: false,
      },
      posts: db.businesses
        .slice(0, 8)
        .map((item) => ({
          id: item.id,
          moduleType: item.moduleType,
          title: item.title,
          description: item.description,
          image: item.image,
          likeCount: item.likeCount,
          createTime: item.createTime,
        })),
    }),
  ],
  [
    "GET",
    /^\/users\/notify-settings$/,
    () => ({
      systemNotify: 1,
      orderNotify: 1,
      commentNotify: 1,
      likeNotify: 1,
    }),
  ],
  ["GET", /^\/users\/addresses$/, () => ({ list: db.addresses })],
  [
    "POST",
    /^\/users\/addresses$/,
    ({ data }) => {
      const address = {
        id: Date.now(),
        ...data,
        isDefault: Number(data.isDefault || 0),
        createTime: "2026-05-06 09:00:00",
      };
      if (address.isDefault === 1)
        db.addresses.forEach((item) => {
          item.isDefault = 0;
        });
      db.addresses.unshift(address);
      return address;
    },
  ],
  [
    "PUT",
    /^\/users\/addresses\/default$/,
    ({ data }) => {
      db.addresses.forEach((item) => {
        item.isDefault = String(item.id) === String(data.addressId) ? 1 : 0;
      });
      return { addressId: data.addressId, message: "已设为默认地址" };
    },
  ],
  [
    "PUT",
    /^\/users\/notify-settings$/,
    ({ data }) => ({ [data.settingKey]: data.status ? 1 : 0 }),
  ],
  [
    "PUT",
    /^\/users\/addresses\/(\d+)$/,
    ({ match, data }) => {
      const address = findById(db.addresses, match[1]);
      Object.assign(address, data);
      return address;
    },
  ],
  [
    "DELETE",
    /^\/users\/addresses\/(\d+)$/,
    ({ match }) => {
      const index = db.addresses.findIndex(
        (item) => String(item.id) === String(match[1]),
      );
      if (index >= 0) db.addresses.splice(index, 1);
      if (
        db.addresses.length &&
        !db.addresses.some((item) => item.isDefault === 1)
      )
        db.addresses[0].isDefault = 1;
      return { success: true, message: "已删除地址" };
    },
  ],
  [
    "GET",
    /^\/businesses$/,
    ({ data }) =>
      pageOf(
        (data.moduleType && data.moduleType !== "all"
          ? db.businesses.filter((item) => item.moduleType === data.moduleType)
          : db.businesses
        ).map(businessList),
        data,
      ),
  ],
  ["GET", /^\/businesses\/comments$/, ({ data }) => pageOf(db.comments, data)],
  [
    "GET",
    /^\/businesses\/favorites$/,
    ({ data }) =>
      pageOf(
        db.businesses
          .filter((item) => item.isFavorited)
          .concat(db.businesses.slice(0, 5))
          .map(businessFavorite),
        data,
      ),
  ],
  [
    "GET",
    /^\/businesses\/orders$/,
    ({ data }) => {
      const orderType = data.orderType || "all";
      const list =
        orderType && orderType !== "all"
          ? orders().filter((item) => item.businessType === orderType)
          : orders();
      return pageOf(list, data);
    },
  ],
  [
    "GET",
    /^\/businesses\/orders\/(\d+)$/,
    ({ match }) => findById(orders(), match[1]),
  ],
  [
    "GET",
    /^\/businesses\/my-publish$/,
    ({ data }) => {
      const tabType = data.tabType || "publish";
      const source =
        tabType === "accept"
          ? db.businesses
              .filter((item) => item.moduleType === "run")
              .concat(
                db.businesses
                  .filter((item) => item.moduleType === "second")
                  .slice(0, 2),
              )
              .map(myPublish)
          : db.businesses.slice(0, 18).map(myPublish);
      return pageOf(source, data);
    },
  ],
  [
    "GET",
    /^\/businesses\/second-hand\/list$/,
    ({ data }) =>
      pageOf(
        db.businesses
          .filter((item) => item.moduleType === "second")
          .map(businessList),
        data,
      ),
  ],
  [
    "GET",
    /^\/teacher\/classes\/my$/,
    () => ({
      list: [
        {
          ...db.classDetail.classInfo,
          inviteCode: "ABC123",
          status: 1,
        },
      ],
    }),
  ],
  [
    "POST",
    /^\/teacher\/classes\/create$/,
    ({ data }) => ({
      id: Date.now(),
      ...data,
      inviteCode: "NEW888",
      status: 1,
      studentCount: 0,
      createTime: new Date().toISOString(),
    }),
  ],
  [
    "GET",
    /^\/teacher\/classes\/(\d+)$/,
    () => ({
      ...db.classDetail.classInfo,
      inviteCode: "ABC123",
      status: 1,
    }),
  ],
  [
    "PUT",
    /^\/teacher\/classes\/(\d+)$/,
    ({ data }) => ({
      ...db.classDetail.classInfo,
      ...data,
      inviteCode: "ABC123",
      status: data.status ?? 1,
    }),
  ],
  [
    "PUT",
    /^\/teacher\/classes\/(\d+)\/reset-invite-code$/,
    () => ({ inviteCode: "T" + String(Math.floor(Math.random() * 900000 + 100000)), message: "邀请码已重置" }),
  ],
  [
    "GET",
    /^\/teacher\/classes\/(\d+)\/students$/,
    ({ data }) => {
      const keyword = String(data.keyword || "");
      const list = db.classDetail.studentList
        .filter((item) => !keyword || `${item.name}${item.studentId}`.includes(keyword))
        .map((item) => ({ ...item, userId: item.id }));
      return pageOf(list, data);
    },
  ],
  [
    "GET",
    /^\/teacher\/classes\/(\d+)\/notices$/,
    ({ data }) => pageOf(db.classDetail.noticeList, data),
  ],
  [
    "POST",
    /^\/teacher\/classes\/(\d+)\/notices$/,
    ({ data }) => ({
      id: Date.now(),
      type: "班级通知",
      status: 1,
      publisherName: "李明",
      createTime: new Date().toISOString(),
      ...data,
    }),
  ],
  [
    "PUT",
    /^\/teacher\/classes\/(\d+)\/notices\/(\d+)$/,
    ({ match, data }) => ({ ...findById(db.classDetail.noticeList, match[2]), ...data }),
  ],
  [
    "DELETE",
    /^\/teacher\/classes\/(\d+)\/notices\/(\d+)$/,
    () => ({ success: true, message: "删除通知成功" }),
  ],
  [
    "GET",
    /^\/teacher\/notices\/(\d+)$/,
    ({ match }) => findById(db.classDetail.noticeList, match[1]),
  ],
  [
    "GET",
    /^\/teacher\/scores\/class\/(\d+)$/,
    ({ data }) =>
      pageOf(
        db.scores.map((item, index) => ({
          ...scoreList(item),
          userId: db.users[index % db.users.length].id,
          userName: db.users[index % db.users.length].name,
          studentId: db.users[index % db.users.length].studentId,
        })),
        data,
      ),
  ],
  [
    "GET",
    /^\/teacher\/scores\/class\/(\d+)\/student\/(\d+)$/,
    ({ match }) => ({
      student: findById(db.users, match[2]),
      scores: db.scores.slice(0, 4).map(scoreList),
      statistics: { totalCourses: 4, totalCredit: 14, avgScore: 88 },
    }),
  ],
  [
    "GET",
    /^\/teacher\/exams\/my$/,
    ({ data }) => pageOf(db.exams, data),
  ],
  [
    "GET",
    /^\/teacher\/exams\/class\/(\d+)$/,
    ({ data }) => pageOf(db.exams.map((item) => ({ ...item, studentCount: db.users.length })), data),
  ],
  ["GET", /^\/teacher\/exams\/(\d+)$/, ({ match }) => ({ ...findById(db.exams, match[1]), students: db.users.slice(0, 12) })],
  [
    "GET",
    /^\/teacher\/evaluations\/class\/(\d+)\/statistics$/,
    () => ({
      classId: 1,
      semester: "2025-2026-2",
      totalTasks: 35,
      submitCount: 30,
      pendingCount: 5,
      averageScore: 4.62,
      courseStatistics: db.courses.slice(0, 3).map((item) => ({
        courseId: item.courseId,
        courseName: item.courseName,
        totalTasks: 35,
        submitCount: 30,
        pendingCount: 5,
        averageScore: 4.62,
      })),
    }),
  ],
  [
    "GET",
    /^\/teacher\/timetables\/my$/,
    () => ({ list: db.timetables.map(timetable) }),
  ],
  [
    "GET",
    /^\/businesses\/second-hand\/my$/,
    ({ data }) =>
      pageOf(
        db.businesses
          .filter((item) => item.moduleType === "second")
          .map(myPublish),
        data,
      ),
  ],
  [
    "GET",
    /^\/businesses\/(lost|run|second)\/(\d+)$/,
    ({ match }) =>
      businessDetail(
        findById(
          db.businesses.filter((item) => item.moduleType === match[1]),
          match[2],
        ),
      ),
  ],
  [
    "GET",
    /^\/courses\/electives$/,
    ({ data }) => ({
      ...pageOf(db.courses.map(courseElective), data),
      creditStats: {
        earnedElectiveCredits: 12,
        requiredCredits: 16,
        completedRequiredCredits: 10,
        progress: 75,
      },
    }),
  ],
  [
    "GET",
    /^\/courses\/evaluations$/,
    ({ data }) => pageOf(db.courses.map(courseEvaluation), data),
  ],
  [
    "GET",
    /^\/courses\/timetables\/my$/,
    () => ({ list: db.timetables.map(timetable) }),
  ],
  [
    "GET",
    /^\/courses\/(\d+)$/,
    ({ match }) => courseElective(findById(db.courses, match[1])),
  ],
  [
    "POST",
    /^\/courses\/check-conflict$/,
    () => ({ hasConflict: false, conflicts: [] }),
  ],
  [
    "GET",
    /^\/exams$/,
    ({ data }) => {
      const filterType = data.filterType || "all";
      const exams =
        filterType && filterType !== "all"
          ? db.exams.filter((item) => item.status === filterType)
          : db.exams;
      return pageOf(exams, data);
    },
  ],
  ["GET", /^\/exams\/(\d+)$/, ({ match }) => findById(db.exams, match[1])],
  ["GET", /^\/classes\/(\d+)$/, () => db.classDetail],
  [
    "GET",
    /^\/classes\/notices\/(\d+)$/,
    ({ match }) => findById(db.classDetail.noticeList, match[1]),
  ],
  [
    "GET",
    /^\/scores\/check$/,
    () => ({
      personalData: {
        gpaList: db.scores.map((item) => ({
          courseId: item.courseId,
          courseName: item.courseName,
          semester: item.semester,
          score: item.score,
          gpa: item.gpa,
          credit: item.credit,
        })),
        averageGpa: 3.84,
        totalCredits: 124,
        ranking: 5,
        rankingPercent: 5,
      },
      recentScores: db.scores.slice(0, 8).map(scoreCheck),
    }),
  ],
  ["GET", /^\/scores$/, ({ data }) => pageOf(db.scores.map(scoreList), data)],
  [
    "GET",
    /^\/scores\/(\d+)$/,
    ({ match }) => scoreDetail(findById(db.scores, match[1])),
  ],
  [
    "GET",
    /^\/feedbacks$/,
    ({ data }) => pageOf(db.feedbacks.map(feedbackList), data),
  ],
  [
    "GET",
    /^\/feedbacks\/(\d+)$/,
    ({ match }) => feedbackDetail(findById(db.feedbacks, match[1])),
  ],
  [
    "GET",
    /^\/messages$/,
    ({ data }) => pageOf(db.messages.map(messageList), data),
  ],
  [
    "GET",
    /^\/messages\/(\d+)$/,
    ({ match }) => messageDetail(findById(db.messages, match[1])),
  ],
  [
    "GET",
    /^\/cards\/info$/,
    ({ data }) => ({
      card: { id: 1, cardNo: "2026000001", balance: 128.6, status: 1 },
      consumptionStats: cardInfoStats(),
      records: pageOf(db.records.map(cardRecord), data),
    }),
  ],
  [
    "GET",
    /^\/cards\/records$/,
    ({ data }) => pageOf(db.records.map(cardRecord), data),
  ],
  [
    "GET",
    /^\/cards\/pay-code$/,
    () => ({
      cardId: 1,
      cardNo: "2026000001",
      balance: 128.6,
      barcode: "MOCK-PAY-20260506",
      qrCodeContent: "MOCK-PAY-20260506",
      expiresAt: "2026-05-06 23:59:00",
      refreshInterval: 60,
    }),
  ],
  ["GET", /^\/cards\/consumption-stats$/, ({ data }) => cardStats(data)],
  ["GET", /^\/search$/, ({ data }) => search(data)],
  [
    "POST",
    /^\/chats\/sessions$/,
    ({ data }) => {
      const user = findById(db.users, data.targetUserId || 2);
      const existing = db.sessions.find(
        (item) =>
          String(item.otherUserId) === String(user.id) ||
          String(item.targetUserId) === String(user.id),
      );
      if (existing) return chatSession(existing);
      const session = {
        id: Date.now(),
        sessionId: Date.now(),
        userId1: 1,
        userId2: user.id,
        targetUserId: user.id,
        otherUserId: user.id,
        otherUserName: user.name,
        otherUserAvatar: user.avatar,
        lastMessage: "",
        lastMessageTime: "",
        unreadCount: 0,
      };
      db.sessions.unshift(session);
      return chatSession(session);
    },
  ],
  [
    "GET",
    /^\/chats\/sessions$/,
    ({ data }) => pageOf(db.sessions.map(chatSession), data),
  ],
  [
    "GET",
    /^\/chats\/sessions\/(\d+)\/messages$/,
    ({ match, data }) => {
      const matched = db.chatMessages.filter(
        (item) => String(item.sessionId) === String(match[1]),
      );
      return {
        session: chatSession(findById(db.sessions, match[1])),
        ...pageOf(
          (matched.length >= 5 ? matched : db.chatMessages.slice(0, 8)).map(
            chatMessage,
          ),
          data,
        ),
      };
    },
  ],
  [
    "POST",
    /^\/chats\/messages$/,
    ({ data }) => {
      const message = {
        id: Date.now(),
        sessionId: data.sessionId,
        msgType: data.msgType || 1,
        content: data.content || "",
        isMine: true,
        createTime: "2026-05-06 16:30:00",
      };
      db.chatMessages.push(message);
      return chatMessage(message);
    },
  ],
  [
    "PUT",
    /^\/messages\/(\d+)\/read$/,
    ({ match }) => ({ id: Number(match[1]), isRead: 1, success: true }),
  ],
  [
    "PUT",
    /^\/messages\/read-all$/,
    () => ({ updatedCount: db.messages.length, success: true }),
  ],
  [
    "POST",
    /^\/ai\/chat$/,
    ({ data }) => ({
      reply: `已基于本地 MockServer 分析：${data.query || "校园服务"}。你可以继续查看搜索结果、生活服务、成绩、考试和公告详情。`,
      route: { action: "none" },
      tips: ["当前为本地模拟回复", "所有列表与详情数据均来自 MockServer"],
    }),
  ],
  [
    "POST",
    /^\/businesses\/lost-found$/,
    ({ data }) => ({
      code: 200,
      data: { id: Date.now(), type: "lost", message: "发布成功" },
    }),
  ],
  [
    "POST",
    /^\/businesses\/errand$/,
    ({ data }) => ({
      code: 200,
      data: { id: Date.now(), type: "run", message: "发布成功" },
    }),
  ],
  [
    "POST",
    /^\/businesses\/second-hand$/,
    ({ data }) => ({
      code: 200,
      data: { id: Date.now(), type: "second", message: "发布成功" },
    }),
  ],
];

function resolve(config = {}) {
  if (!MOCK_SERVER_ENABLED) return undefined;
  const url = String(config.url || "").split("?")[0];
  const method = String(config.method || "GET").toUpperCase();
  for (const [routeMethod, pattern, handler] of routes) {
    if (routeMethod !== method) continue;
    const match = url.match(pattern);
    if (match) return ok(handler({ match, data: config.data || {}, config }));
  }
  if (method !== "GET") {
    return ok({
      id: Date.now(),
      msg: "mock success",
      message: "mock success",
      success: true,
      isLiked: true,
      isFavorited: true,
      isFollowed: true,
    });
  }
  return undefined;
}

function request(config = {}) {
  const data = resolve(config);
  if (data === undefined) return undefined;
  return new Promise((resolvePromise) => {
    setTimeout(() => resolvePromise(data), MOCK_DELAY);
  });
}

export default { enabled: MOCK_SERVER_ENABLED, request, resolve };
