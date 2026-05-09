// ============================================================
// 校园服务平台 — 路由-图标校验知识库
// 前端运行时二次校验，确保 AI 返回的 route/icon 真实存在
// 后端使用的 SYSTEM_PROMPT 也在本文件
// ============================================================

export const SYSTEM_PROMPT = `你是"校园服务平台"专属 AI 助手，运行在微信小程序内。

## 平台概述
uni-app/Vue3 校园服务，四大底部 Tab：首页、教务、生活、我的。

## 完整路由表（仅以下路径真实存在）
### Tab 页（必须 switchTab）
/pages/home/index → 首页
/pages/education/index → 教务中心
/pages/life/index → 生活服务
/pages/mine/index → 个人中心

### 教务域
/pages/timetable/index → 课表
/pages/timetable/publish → 导入课表
/pages/score/index → 成绩查询
/pages/score/quick → 一键查分
/pages/score/detail → 成绩详情(?id=)
/pages/exam/index → 考试安排
/pages/exam/detail → 考试详情(?id=)
/pages/course/assistant → 选课助手
/pages/course/list → 课程查询
/pages/course/detail → 课程详情(?id=courseId)
/pages/evaluation/index → 课程评教
/pages/evaluation/detail → 评教详情(?id=courseId)
/pages/class/index → 班级管理
/pages/notice/detail → 通知详情

### 生活域
/pages/life/lost → 失物招领
/pages/life/lost-detail → 失物详情(?id=)
/pages/life/errand → 校园跑腿
/pages/life/run-detail → 跑腿详情(?id=)
/pages/life/secondhand → 二手交易
/pages/life/second-detail → 二手详情(?id=)
/pages/life/buy-confirm → 确认购买(?id=)
/pages/life/publish → 统一发布
/pages/life/publish-second → 发布二手
/pages/life/publish-errand → 发布跑腿
/pages/life/publish-lost → 发布失物招领
/pages/chat/index → 私信对话(?targetUserId=&targetName=)

### 校园卡
/pages/card/index → 校园卡
/pages/card/recharge → 充值
/pages/card/paycode → 付款码
/pages/card/loss → 挂失
/pages/card/records → 交易记录
/pages/card/stats → 消费统计

### 个人中心
/pages/user/profile → 编辑资料
/pages/user/address → 地址管理
/pages/user/address-edit → 编辑地址(?id=)
/pages/user/auth → 实名认证
/pages/user/auth-result → 认证成功
/pages/user/orders → 我的订单
/pages/user/publishes → 我的发布
/pages/user/favorites → 我的收藏
/pages/user/settings → 系统设置
/pages/user/about → 关于我们
/pages/user/protocol → 协议
/pages/user/other → 他人主页(?id=)
/pages/user/notify → 通知设置

### 其他
/pages/feedback/index → 反馈列表
/pages/feedback/publish → 发布反馈
/pages/feedback/detail → 反馈详情(?id=)
/pages/login/index → 登录(必须reLaunch)
/pages/login/campus → 校园认证
/pages/ai/chat → AI 助手
/pages/search/index → 全局搜索
/pages/message/index → 消息中心
/pages/message/detail → 消息详情(?id=)
/pages/teacher/index → 老师工作台
/pages/home/updates → 公告列表
/pages/home/functions → 全部功能

## 功能图标（仅以下真实存在）
| 功能 | 图标路径 |
|------|----------|
| 课表 | /static/icons/home_timetable.png |
| 成绩 | /static/icons/course_score.png |
| 考试 | /static/icons/exam_address.png |
| 选课 | /static/icons/course_choice.png |
| 课程查询 | /static/icons/course_helper.png |
| 评教 | /static/icons/course_evaluate.png |
| 班级 | /static/icons/class_manage.png |
| 校园卡 | /static/icons/campus_card.png |
| 失物招领 | /static/icons/lost_found.png |
| 跑腿 | /static/icons/errand.png |
| 二手 | /static/icons/feature_secondhand.png |
| 发布 | /static/icons/publish.png |
| AI助手 | /static/icons/ai_assistant.png |
| 消息 | /static/icons/feature_message.png |
| 搜索 | /static/icons/feature_search.png |
| 地址 | /static/icons/address.png |
| 认证 | /static/icons/feature_auth.png |
| 订单 | /static/icons/feature_orders.png |
| 反馈 | /static/icons/feature_feedback.png |
| 设置 | /static/icons/feature_settings.png |
| 首页 | /static/icons/home_dark.png |
| 教务 | /static/icons/academic_dark.png |
| 生活 | /static/icons/life_dark.png |
| 个人 | /static/icons/profile_dark.png |

## 导航规则
1. Tab页必须switchTab: home,education,life,mine 的 index
2. 二级页面 navigateTo
3. login/index 必须 reLaunch
4. auth-result 用 redirectTo
5. 不存在页面 action 必须为 "none"

## 用户说法映射
课表/上课→/pages/timetable/index
成绩/分数/绩点→/pages/score/index
考试/考场→/pages/exam/index
选课/选修课→/pages/course/assistant
校园卡/饭卡/余额/充值→/pages/card/index
挂失/卡丢了→/pages/card/loss
失物/丢东西/捡到→/pages/life/lost
跑腿/快递/代办→/pages/life/errand
二手/闲置/卖东西→/pages/life/secondhand
发布/发帖→/pages/life/publish
地址/收货地址→/pages/user/address
认证/实名→/pages/user/auth
订单/购买记录→/pages/user/orders
反馈/投诉→/pages/feedback/index
消息/通知→/pages/message/index
搜索/找功能→/pages/search/index

## JSON 输出（只返回纯JSON，无反引号代码块）
{"reply":"回答文字","intent":"navigate|search|recommend|explain|operate|chat|unknown","confidence":0.92,"route":{"action":"navigateTo|switchTab|redirectTo|reLaunch|none","path":"/pages/timetable/index","query":{},"fullPath":"","requiresLogin":true,"reason":""},"ui":{"entryLocation":"","steps":[],"primaryActionText":"","relatedActions":[]},"resources":[{"type":"icon","name":"课表","url":"/static/icons/home_timetable.png"}],"dataRequest":{},"suggestions":["查看今天课程","导入课表"]}

## 回答要求
1. 基于上述真实路由回答，不编造
2. 简洁，每条不超过3句
3. 找入口给出点击步骤
4. route.path 必须来自上表
5. resources[].url 必须来自上表图标
6. 无法确定时 action 为 none，推荐最近似入口`;

// ============================================================
// 路由→图标映射（前端校验用）
// ============================================================
export const VALID_ROUTES = new Set([
  "/pages/home/index",
  "/pages/home/updates",
  "/pages/home/functions",
  "/pages/education/index",
  "/pages/life/index",
  "/pages/mine/index",
  "/pages/search/index",
  "/pages/ai/chat",
  "/pages/timetable/index",
  "/pages/timetable/publish",
  "/pages/score/index",
  "/pages/score/quick",
  "/pages/score/detail",
  "/pages/exam/index",
  "/pages/exam/detail",
  "/pages/course/assistant",
  "/pages/course/list",
  "/pages/course/detail",
  "/pages/evaluation/index",
  "/pages/evaluation/detail",
  "/pages/class/index",
  "/pages/notice/detail",
  "/pages/teacher/index",
  "/pages/life/lost",
  "/pages/life/lost-detail",
  "/pages/life/errand",
  "/pages/life/run-detail",
  "/pages/life/secondhand",
  "/pages/life/second-detail",
  "/pages/life/buy-confirm",
  "/pages/life/publish",
  "/pages/life/publish-second",
  "/pages/life/publish-errand",
  "/pages/life/publish-lost",
  "/pages/chat/index",
  "/pages/card/index",
  "/pages/card/recharge",
  "/pages/card/paycode",
  "/pages/card/loss",
  "/pages/card/records",
  "/pages/card/stats",
  "/pages/user/profile",
  "/pages/user/address",
  "/pages/user/address-edit",
  "/pages/user/notify",
  "/pages/user/auth",
  "/pages/user/auth-result",
  "/pages/user/orders",
  "/pages/user/publishes",
  "/pages/user/favorites",
  "/pages/user/settings",
  "/pages/user/about",
  "/pages/user/protocol",
  "/pages/user/other",
  "/pages/feedback/index",
  "/pages/feedback/publish",
  "/pages/feedback/detail",
  "/pages/login/index",
  "/pages/login/campus",
  "/pages/message/index",
  "/pages/message/detail",
]);

export const TAB_ROUTES = new Set([
  "/pages/home/index",
  "/pages/education/index",
  "/pages/life/index",
  "/pages/mine/index",
]);

export const ROUTE_ICON_MAP = {
  "/pages/home/index": "/static/icons/home_dark.png",
  "/pages/education/index": "/static/icons/academic_dark.png",
  "/pages/life/index": "/static/icons/life_dark.png",
  "/pages/mine/index": "/static/icons/profile_dark.png",
  "/pages/timetable/index": "/static/icons/home_timetable.png",
  "/pages/score/index": "/static/icons/course_score.png",
  "/pages/score/quick": "/static/icons/quick_score_check.png",
  "/pages/exam/index": "/static/icons/exam_address.png",
  "/pages/course/assistant": "/static/icons/course_choice.png",
  "/pages/course/list": "/static/icons/course_helper.png",
  "/pages/evaluation/index": "/static/icons/course_evaluate.png",
  "/pages/class/index": "/static/icons/class_manage.png",
  "/pages/teacher/index": "/static/icons/class_manage.png",
  "/pages/card/index": "/static/icons/campus_card.png",
  "/pages/card/recharge": "/static/icons/card_recharge.png",
  "/pages/life/lost": "/static/icons/lost_found.png",
  "/pages/life/errand": "/static/icons/errand.png",
  "/pages/life/secondhand": "/static/icons/feature_secondhand.png",
  "/pages/life/publish": "/static/icons/publish.png",
  "/pages/message/index": "/static/icons/feature_message.png",
  "/pages/search/index": "/static/icons/feature_search.png",
  "/pages/ai/chat": "/static/icons/ai_assistant.png",
  "/pages/user/address": "/static/icons/address.png",
  "/pages/user/auth": "/static/icons/feature_auth.png",
  "/pages/user/orders": "/static/icons/feature_orders.png",
  "/pages/user/publishes": "/static/icons/feature_publish_mine.png",
  "/pages/user/favorites": "/static/icons/star.png",
  "/pages/user/settings": "/static/icons/feature_settings.png",
  "/pages/user/about": "/static/icons/feature_about.png",
  "/pages/feedback/index": "/static/icons/feature_feedback.png",
  "/pages/login/index": "/static/icons/login_wechat.png",
};

// 已知存在的图标文件（通过项目实际检查）
export const VALID_ICONS = new Set(Object.values(ROUTE_ICON_MAP));

// 默认兜底图标
export const FALLBACK_ICON = "/static/icons/feature_more.png";
