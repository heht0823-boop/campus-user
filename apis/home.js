import request from '@/utils/request'

/**
 * 轮播图
 * @returns {Promise} - 返回首页顶部轮播图片链接
 */
export function getHomeBanner() {
  return request.get('/home/banner')
}

/**
 * 滚动公告
 * @returns {Promise} - 返回首页顶部滚动的简短通知文字
 */
export function getHomeNoticeBar() {
  return request.get('/home/notice-bar')
}

/**
 * 最新动态流
 * @param {object} params - 查询参数
 * @param {number} [params.page] - 页码
 * @param {number} [params.limit] - 每页数量
 * @returns {Promise} - 返回混合展示失物、跑腿、二手的最新动态
 */
export function getHomeNewsFeed(params) {
  return request.get('/home/news-feed', params)
}

/**
 * 综合流
 * @param {object} params - 查询参数
 * @param {number} params.page - 页码
 * @param {number} params.size - 每页数量
 * @param {string} [params.type] - 类型(all/lostfound/secondhand/errands)
 * @returns {Promise} - 返回综合流数据
 */
export function getCombineList(params) {
  return request.get('/home/combine-list', params)
}

/**
 * 我的全部
 * @returns {Promise} - 返回我的发布、跑腿、收藏汇总
 */
export function getMyAll() {
  return request.get('/home/user/my-all')
}

/**
 * 首页统计
 * @returns {Promise} - 返回用户统计数据，同/user/stats
 */
export function getHomeStatistics() {
  return request.get('/home/statistics')
}

/**
 * 今日教务
 * @returns {Promise} - 返回今日课表摘要、考试提醒等
 */
export function getHomeTodayEducation() {
  return request.get('/home/today-education')
}

/**
 * 生活聚合
 * @param {object} params - 查询参数
 * @param {number} [params.tab] - 标签(0全部/1失物/2跑腿/3二手)
 * @returns {Promise} - 返回整合展示的生活信息
 */
export function getLifeFeed(params) {
  return request.get('/life/feed', params)
}

/**
 * 统一发布（备用）
 * @param {object} data - 发布数据
 * @param {string} data.type - 发布类型
 * @param {object} data.data - 发布内容
 * @returns {Promise} - 返回发布结果
 */
export function lifePublish(data) {
  return request.post('/life/publish', data)
}

