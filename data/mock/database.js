import Mock from "./mockjs";

const { Random } = Mock;

function list(count, factory) {
  return Array.from({ length: count }, (_, index) => factory(index + 1));
}

function imageList(seed, count = 3) {
  return list(count, (index) => Random.image(`${seed}-${index}`));
}

const colleges = ["计算机学院", "经济管理学院", "艺术设计学院", "外国语学院", "智能制造学院"];
const majors = ["软件工程", "数字媒体技术", "会计学", "英语", "机器人工程"];
const places = ["第一教学楼", "图书馆南门", "二食堂", "体育馆", "创新创业中心", "学生公寓 6 栋", "快递驿站", "湖畔广场"];
const campusAddresses = [
  { province: "浙江省", city: "杭州市", district: "西湖区", detailAddress: "紫金港校区丹阳青溪 3 舍 502", tag: "宿舍" },
  { province: "江苏省", city: "南京市", district: "江宁区", detailAddress: "大学城文鼎广场快递驿站 A12 货架", tag: "快递" },
  { province: "广东省", city: "广州市", district: "番禺区", detailAddress: "大学城北三路实验楼 B 座 407", tag: "实验室" },
  { province: "上海市", city: "上海市", district: "杨浦区", detailAddress: "四平路校区同济书店门口", tag: "校门口" },
  { province: "四川省", city: "成都市", district: "双流区", detailAddress: "航空港校区西苑食堂二楼取餐口", tag: "食堂" },
  { province: "湖北省", city: "武汉市", district: "洪山区", detailAddress: "珞喻路校区图书馆南门自习区", tag: "图书馆" },
  { province: "北京市", city: "北京市", district: "海淀区", detailAddress: "学院路校区体育馆东门看台入口", tag: "运动" },
  { province: "陕西省", city: "西安市", district: "碑林区", detailAddress: "友谊西路校区创新创业中心 2 楼", tag: "办公" },
];
const courseNames = ["高等数学", "大学英语", "数据结构", "计算机网络", "操作系统", "线性代数", "产品设计基础", "人工智能导论"];

const users = list(24, (id) =>
  Mock.mock({
    id,
    role: id % 5 === 0 ? 2 : 1,
    studentId: `2026${String(id).padStart(4, "0")}`,
    name: Random.cname(),
    college: Random.pick(colleges),
    major: Random.pick(majors),
    classId: 1,
    className: "软件工程 2601 班",
    avatar: Random.image(`avatar-${id}`),
    email: `student${id}@campus.edu.cn`,
    phone: `1380000${String(id).padStart(4, "0")}`,
    gender: id % 2,
    authStatus: id === 1 ? 1 : 1,
    isOnline: id % 3 !== 0 ? 1 : 0,
    createTime: Random.date(),
  }),
);

const announcements = list(16, (id) =>
  Mock.mock({
    id,
    type: Random.pick(["系统公告", "教务通知", "活动预告", "校园新闻"]),
    publisher: Random.pick(["学生事务中心", "教务处", "校园服务中心", "图书馆"]),
    title: Random.pick(["五一后课程安排与补课说明", "校园卡系统维护通知", "图书馆延长开放时间试运行", "春季运动会志愿者招募", "实验楼网络升级公告", "毕业设计材料提交提醒"]),
    content: Random.paragraph(),
    viewCount: Random.integer(60, 600),
    image: Random.image(`notice-${id}`),
    cover: Random.image(`notice-cover-${id}`),
    createTime: Random.date(),
  }),
);

const businesses = list(45, (id) => {
  const moduleType = ["lost", "run", "second"][id % 3];
  const publisher = users[id % users.length];
  const base = Mock.mock({
    id,
    userId: publisher.id,
    publisherName: publisher.name,
    publisherAvatar: publisher.avatar,
    publisherCollege: publisher.college,
    publisherMajor: publisher.major,
    moduleType,
    type: moduleType,
    location: Random.pick(places),
    startLocation: Random.pick(places),
    endLocation: Random.pick(places),
    deadline: Random.future(10, 18),
    eventTime: Random.date(),
    lostTime: Random.date(),
    remark: "可私信联系，模拟数据用于完整页面链路测试。",
    status: 1,
    isLiked: id % 2 === 0,
    isFavorited: id % 4 === 0,
    likeCount: Random.integer(3, 88),
    commentCount: Random.integer(5, 16),
    viewCount: Random.integer(50, 900),
    imageList: imageList(`business-${id}`),
    createTime: Random.date(),
  });
  base.image = base.imageList[0];
  if (moduleType === "lost") {
    const title = `${id % 2 ? "丢失" : "拾到"}${Random.pick(["校园卡", "蓝牙耳机", "黑色雨伞", "学生证", "水杯"])}`;
    const content = Random.paragraph();
    return { ...base, lostType: id % 2 ? 1 : 2, title, name: title, content, description: content, category: Random.pick(["证件", "数码", "雨具", "生活用品"]) };
  }
  if (moduleType === "run") {
    const reward = Random.float(6, 35, 1, 1);
    const tasks = [
      { runType: "取快递", title: "西门顺丰网点取大件，需小推车", description: "今日 18:00 前送达，快递比较大，最好带小推车。" },
      { runType: "代买食堂", title: "二食堂冒菜一份，送到13栋402", description: "距离 400m，少辣，不要香菜。" },
      { runType: "其它代办", title: "图书馆帮占个位，靠窗带插座", description: "紧急任务，需要今晚自习位置。" },
      { runType: "资料打印", title: "打印实验报告并送到实验楼", description: "黑白双面，订书钉装订。" },
      { runType: "送文件", title: "把社团材料送到创新中心", description: "今天 16:30 前送到二楼办公室。" },
    ];
    const task = tasks[id % tasks.length];
    return { ...base, ...task, name: task.title, content: task.description, isMine: id % 4 === 0, price: reward, reward };
  }
  const price = Random.float(18, 899, 1, 1);
  const secondTitle = Random.pick(["九成新显示器", "考研资料整套", "宿舍折叠椅", "无线键盘", "拍立得相机"]);
  return { ...base, secondCategory: Random.pick(["数码", "教材", "生活用品", "运动器材"]), title: secondTitle, name: secondTitle, content: Random.paragraph(), description: Random.paragraph(), price, originalPrice: Number((price + Random.float(20, 500, 1, 1)).toFixed(1)) };
});

const courses = list(24, (id) =>
  Mock.mock({
    id,
    courseId: id,
    name: Random.pick(courseNames),
    courseName: Random.pick(courseNames),
    teacherId: id + 100,
    teacherUserId: id + 100,
    teacherName: Random.pick(["王老师", "李老师", "赵老师", "刘老师", "孙老师"]),
    teacherAvatar: Random.image(`teacher-${id}`),
    credit: Random.integer(2, 5),
    type: id % 3 === 0 ? 2 : 1,
    typeText: id % 3 === 0 ? "选修课" : "必修课",
    courseTypeName: id % 3 === 0 ? "选修课" : "必修课",
    college: Random.pick(colleges),
    maxStudent: 80,
    currentCount: Random.integer(20, 78),
    description: Random.paragraph(),
    content: Random.paragraph(),
    tags: Random.pick(["核心课,考试", "实践课,项目制", "通识课,线上线下", "选修课,热门"]),
    semester: Random.pick(["2025-2026-2", "2025-2026-1", "2024-2025-2"]),
    evaluationStatus: id % 3 === 0 ? 1 : 0,
    evaluationScore: id % 3 === 0 ? Random.integer(4, 5) : undefined,
    evaluationContent: id % 3 === 0 ? "课堂内容清晰，案例很多。" : "",
    isSelected: id % 4 === 0,
    location: `${Random.pick(["A", "B", "C"])}-${200 + id}`,
    timeText: `周${(id % 5) + 1} 第${(id % 4) + 1}-${(id % 4) + 2}节`,
    avatar: Random.image(`course-avatar-${id}`, 96, 96),
    courseAvatar: Random.image(`course-avatar-${id}`, 96, 96),
    image: Random.image(`course-${id}`),
    cover: Random.image(`course-cover-${id}`),
  }),
);

const timetables = courses.slice(0, 18).map((course, index) => ({
  id: index + 1,
  courseId: course.courseId,
  courseName: course.courseName,
  teacherId: course.teacherId,
  teacherName: course.teacherName,
  weekStart: 1,
  weekEnd: 16,
  weekday: (index % 5) + 1,
  section: `${(index % 4) * 2 + 1}-${(index % 4) * 2 + 2}`,
  location: course.location,
  semester: course.semester,
}));

const scores = courses.slice(0, 16).map((course, index) => {
  const score = 68 + ((index * 7) % 31);
  return {
    id: index + 1,
    courseId: course.courseId,
    courseName: course.courseName,
    courseAvatar: course.courseAvatar || course.avatar || course.image,
    avatar: course.avatar || course.courseAvatar || course.image,
    teacherId: course.teacherId,
    teacherName: index === 0 ? "陈建国 教授" : course.teacherName,
    teacherAvatar: course.teacherAvatar,
    semester: course.semester,
    score,
    gpa: Number(Math.min(4, Math.max(1, (score - 50) / 10)).toFixed(1)),
    credit: course.credit,
    grade: score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : score >= 60 ? "D" : "F",
    courseTypeName: course.type === 2 ? "选修课" : "必修课",
    usualScore: Math.min(100, score + 2),
    usualWeight: 20,
    midScore: Math.max(60, score - 4),
    midWeight: 30,
    finalScore: Math.min(100, score + 5),
    finalWeight: 50,
    classRank: index + 1,
    rankPercent: index === 0 ? 5 : Math.min(45, (index + 1) * 4),
    assessmentName: Random.pick(["期中考试", "视觉分析论文", "交互案例研究", "课程项目汇报", "实验报告"]),
    teacherCommentTitle: "卓越的逻辑思维与工程实践能力",
    teacherComment: "该生在课程大作业中表现出极强的 OOP 设计能力，代码架构清晰且具有良好的可扩展性。不仅在期末考试中取得了优异成绩，在课堂互动中也展现了深入的思考。继续保持对技术底层逻辑的钻研精神。",
    nextSuggestion: "基于你的表现，建议选修：",
    suggestedCourse: "高级软件架构",
    courseType: course.type,
    createTime: Random.date(),
  };
});

const exams = courses.slice(0, 12).map((course, index) => {
  const status = index < 8 ? "upcoming" : "ended";
  const daysLeft = index < 8 ? index + 2 : 0;
  return {
    id: index + 1,
    courseId: course.courseId,
    courseCode: `BIOL-${4051 + index}`,
    courseName: index === 0 ? "高级建筑综合设计 II" : course.courseName,
    teacherName: index === 0 ? "阿里斯·索恩 博士" : course.teacherName,
    examDate: `2026-05-${String(10 + index).padStart(2, "0")}`,
    examTime: Random.pick(["09:30 AM", "02:00 PM", "07:00 PM"]),
    duration: Random.pick([120, 150, 180]),
    location: index === 0 ? "402 工作室" : `${Random.pick(["B  礼堂", "明德楼", "博学楼", "实验楼"])} ${301 + index}`,
    building: index === 0 ? "中庭大厅" : Random.pick(["明德楼", "博学楼", "实验楼", "中庭大厅"]),
    room: index === 0 ? "402 室" : `${301 + index} 室`,
    campus: "北校区副楼",
    seat: Random.pick(["A-24", "C-12", "B-08", "D-21"]),
    status,
    statusText: status === "ended" ? "已结束" : index % 2 === 0 ? `${daysLeft}天后` : "即将开始",
    daysLeft,
    reviewProgress: status === "ended" ? 100 : Random.integer(35, 82),
    attendStatus: index < 8 ? 0 : 1,
    rules: ["请至少提前 20 分钟到达考场进行身份验证。", "请携带纸质 学生证 原件。不接受电子证件。", "允许携带的物品：科学计算器（非编程类）和 2B 铅笔。", "所有电子设备必须关机并放置在指定的存放处。"],
    mapImage: Random.image(`exam-map-${index}`),
    createTime: Random.date(),
  };
});

const feedbacks = list(16, (id) => {
  const user = users[id % users.length];
  return {
    id,
    userId: user.id,
    userName: user.name,
    userAvatar: user.avatar,
    title: Random.pick(["宿舍报修处理进度", "食堂排队动线建议", "教室空调温度反馈", "校园网连接不稳定"]),
    content: Random.paragraph(),
    status: id % 3 === 0 ? 1 : 0,
    handleDepartment: Random.pick(["后勤处", "网络中心", "学生事务中心"]),
    handleContent: id % 3 === 0 ? "已安排工作人员处理，感谢反馈。" : "",
    handleTime: id % 3 === 0 ? Random.date() : "",
    satisfaction: id % 3 === 0 ? Random.integer(3, 5) : undefined,
    imageList: imageList(`feedback-${id}`, 2),
    createTime: Random.date(),
  };
});

const messages = list(18, (id) => ({
  id,
  type: (id % 3) + 1,
  title: Random.pick(["认证审核通过", "跑腿订单有新进展", "你的发布收到评论", "校园卡消费提醒"]),
  content: Random.paragraph(),
  relatedId: id,
  isRead: id % 4 === 0 ? 1 : 0,
  cover: Random.image(`message-${id}`),
  relatedType: Random.pick(["announcement", "business", "feedback"]),
  createTime: Random.date(),
}));

const comments = list(20, (id) => {
  const user = users[id % users.length];
  const samples = [
    "下午4点的时候好像在四楼咨询台看到过类似的，可以去问问那里的老师。",
    "我帮你转发到班群了，希望能快点找到。",
    "这个物品描述很清楚，建议也去失物招领处登记一下。",
    "我刚从图书馆出来，路过服务台时会帮你留意。",
    "同学别着急，校园卡和电子设备一般都会有人交到楼管处。",
  ];
  return {
    id,
    userName: user.name,
    userAvatar: user.avatar,
    avatarText: user.name.slice(0, 1),
    avatarColor: Random.pick(["#dbe7ff", "#dff2e1", "#ffe8d4", "#eadfff", "#ffe0eb"]),
    content: samples[(id - 1) % samples.length],
    timeText: `${(id % 5) + 1}小时前`,
    createTime: Random.date(),
  };
});

businesses.forEach((item, index) => {
  item.comments = comments.slice(index % 6, (index % 6) + 3);
  item.commentCount = item.comments.length;
});

const records = list(36, (id) => {
  const scenes = [
    { location: "一食堂早餐窗口", category: "eating", amount: 7.5 },
    { location: "二食堂麻辣香锅", category: "eating", amount: 18.8 },
    { location: "校园超市生活区", category: "shopping", amount: 24.6 },
    { location: "图书馆咖啡角", category: "entertainment", amount: 16 },
    { location: "打印店资料装订", category: "other", amount: 9.2 },
    { location: "体育馆羽毛球场", category: "entertainment", amount: 12 },
  ];
  const isRecharge = id % 7 === 0;
  const scene = scenes[id % scenes.length];
  return {
    id,
    amount: isRecharge ? Random.pick([50, 100, 200]) : Number((scene.amount + (id % 5) * 1.3).toFixed(2)),
    type: isRecharge ? 1 : 2,
    category: isRecharge ? "recharge" : scene.category,
    location: isRecharge ? "校园卡自助充值" : scene.location,
    orderNo: `CARD20260506${String(id).padStart(3, "0")}`,
    createTime: Random.date(),
  };
});
let cardBalance = 328.6;
records.forEach((item) => {
  cardBalance += item.type === 1 ? Number(item.amount || 0) : -Number(item.amount || 0);
  item.balance = Number(cardBalance.toFixed(2));
});

const addresses = campusAddresses.map((item, index) => ({
  id: index + 1,
  contactName: users[index % users.length].name,
  contactPhone: `138${String(12000000 + index * 3719).slice(0, 8)}`,
  province: item.province,
  city: item.city,
  district: item.district,
  detailAddress: item.detailAddress,
  tag: item.tag,
  isDefault: index === 0 ? 1 : 0,
  createTime: Random.date(),
}));

const classDetail = {
  classInfo: {
    id: 1,
    name: "软件工程 2601 班",
    major: "软件工程",
    semester: "2025-2026-2",
    college: "计算机学院",
    avatar: Random.image("class-home"),
    teacherName: "李明",
    teacherPhone: "13800000001",
    teacherEmail: "liming@campus.edu.cn",
    studentCount: users.length,
    noticeCount: 8,
    createTime: Random.date(),
  },
  noticeList: list(8, (id) => ({ id, title: Random.pick(["班会通知", "课程实践分组", "创新项目报名", "宿舍安全提醒"]), content: Random.paragraph(), type: "班级通知", location: Random.pick(places), publisherName: "李明", publisherAvatar: Random.image("teacher-class"), createTime: Random.date() })),
  studentList: users,
  total: users.length,
  page: 1,
  pageSize: 20,
};

const sessions = list(8, (id) => {
  const user = users[id % users.length];
  return { id, sessionId: id, userId1: 1, userId2: user.id, targetUserId: user.id, otherUserId: user.id, otherUserName: user.name, otherUserAvatar: user.avatar, avatar: user.avatar, nickname: user.name, lastMessage: "模拟会话消息，点击可进入聊天详情。", lastMessageTime: Random.date(), createTime: Random.date(), unreadCount: id % 3 };
});

const chatContents = [
  "你好！关于你提交的失物信息，我这边已经看到了。描述挺清楚的。",
  "太好了！请问是在图书馆四楼附近看到的吗？",
  "可以参考你发的图片，我会帮你问一下四楼咨询台和值班老师。",
  "谢谢，我现在过去看看。如果找到的话我请你喝咖啡。",
  "不用客气，校园里互相帮忙嘛。",
  "我刚确认过，服务台说有一个相似的物品，建议你带学生证过去核对。",
  "收到，我马上去。真的太感谢了！",
  "不客气，找到后记得把状态改成已找回。",
];
const chatMessages = list(40, (id) => ({
  id,
  sessionId: ((id - 1) % 8) + 1,
  msgType: id % 9 === 0 ? 3 : id % 7 === 0 ? 2 : 1,
  content: chatContents[(id - 1) % chatContents.length],
  image: id % 7 === 0 ? Random.image(`chat-image-${id}`) : "",
  voiceDuration: id % 9 === 0 ? 12 + (id % 8) : undefined,
  isMine: id % 3 === 0,
  createTime: `2026-05-06 ${String(10 + (id % 6)).padStart(2, "0")}:${String((id * 7) % 60).padStart(2, "0")}:00`,
}));

export default {
  users,
  announcements,
  businesses,
  courses,
  timetables,
  scores,
  exams,
  feedbacks,
  messages,
  comments,
  records,
  addresses,
  classDetail,
  sessions,
  chatMessages,
};
