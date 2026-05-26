/**
 * 功能入口分组配置。
 *
 * 页面、搜索和首页菜单共用这份配置，新增功能时优先在这里登记，
 * 再按需要加入 homeMenuFeatures 或对应页面的筛选逻辑。
 */
export const featureGroups = [
  {
    title: "校园教务",
    items: [
      {
        text: "课表",
        path: "/pages/timetable/index",
        icon: "/static/icons/home_timetable.png",
      },
      {
        text: "成绩",
        path: "/pages/score/index",
        icon: "/static/icons/course_score.png",
      },
      {
        text: "一键查分",
        path: "/pages/score/quick",
        icon: "/static/icons/quick_score_check.png",
      },
      {
        text: "选课",
        path: "/pages/course/assistant",
        icon: "/static/icons/course_choice.png",
      },
      {
        text: "课程查询",
        path: "/pages/course/list",
        icon: "/static/icons/course_helper.png",
      },
      {
        text: "考场",
        path: "/pages/exam/index",
        icon: "/static/icons/exam_address.png",
      },
      {
        text: "评教",
        path: "/pages/evaluation/index",
        icon: "/static/icons/course_evaluate.png",
      },
      {
        text: "班级",
        path: "/pages/class/index",
        icon: "/static/icons/class_manage.png",
      },
    ],
  },
  {
    title: "校园生活",
    items: [
      {
        text: "校园卡",
        path: "/pages/card/index",
        icon: "/static/icons/campus_card.png",
      },
      {
        text: "失物",
        path: "/pages/life/index",
        icon: "/static/icons/lost_found.png",
      },
      {
        text: "跑腿",
        path: "/pages/life/index",
        icon: "/static/icons/errand.png",
      },
      {
        text: "二手",
        path: "/pages/life/index",
        icon: "/static/icons/feature_secondhand.png",
      },
      {
        text: "统一发布",
        path: "/pages/life/publish",
        icon: "/static/icons/feature_publish.png",
      },
    ],
  },
  {
    title: "个人服务",
    items: [
      {
        text: "地址管理",
        path: "/pages/user/address",
        icon: "/static/icons/feature_address.png",
      },
      {
        text: "实名认证",
        path: "/pages/user/auth",
        icon: "/static/icons/feature_auth.png",
      },
      {
        text: "我的订单",
        path: "/pages/user/orders",
        icon: "/static/icons/feature_orders.png",
      },
      {
        text: "我的发布",
        path: "/pages/user/publishes",
        icon: "/static/icons/feature_publish_mine.png",
      },
      {
        text: "意见反馈",
        path: "/pages/feedback/index",
        icon: "/static/icons/feature_feedback.png",
      },
      {
        text: "系统设置",
        path: "/pages/user/settings",
        icon: "/static/icons/feature_settings.png",
      },
    ],
  },
  {
    title: "消息与工具",
    items: [
      {
        text: "AI 助手",
        path: "/pages/ai/chat",
        icon: "/static/icons/ai_assistant.png",
      },
      {
        text: "消息中心",
        path: "/pages/message/index",
        icon: "/static/icons/feature_message.png",
      },
      {
        text: "全局搜索",
        path: "/pages/search/index",
        icon: "/static/icons/feature_search.png",
      },
      {
        text: "关于我们",
        path: "/pages/user/about",
        icon: "/static/icons/feature_about.png",
      },
    ],
  },
];

/**
 * 首页宫格展示的快捷入口。
 * 使用 featureGroups 的引用可以避免图标、路径、文案在多个页面重复维护。
 */
export const homeMenuFeatures = [
  featureGroups[0].items[0],
  featureGroups[0].items[1],
  featureGroups[3].items[0],
  featureGroups[1].items[1],
  featureGroups[1].items[2],
  featureGroups[0].items[3],
  featureGroups[1].items[0],
  {
    text: "更多",
    path: "/pages/home/functions",
    icon: "/static/icons/feature_more.png",
  },
];
