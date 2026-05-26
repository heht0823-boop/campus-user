export const DEFAULT_PAGE_SIZE = 20;

/**
 * 根据总数和每页数量计算总页数。
 * @param {number} total 数据总数。
 * @param {number} pageSize 每页数量。
 * @returns {number} 至少为 1 的总页数。
 */
export function totalPages(total = 0, pageSize = DEFAULT_PAGE_SIZE) {
  const safeTotal = Math.max(0, Number(total) || 0);
  const safePageSize = Math.max(1, Number(pageSize) || DEFAULT_PAGE_SIZE);
  return Math.max(1, Math.ceil(safeTotal / safePageSize));
}

/**
 * 判断指定翻页偏移后是否仍在合法页码范围内。
 * @param {number} page 当前页码。
 * @param {number} total 数据总数。
 * @param {number} pageSize 每页数量。
 * @param {number} offset 翻页偏移，默认下一页。
 * @returns {boolean} 是否可以翻页。
 */
export function canTurnPage(page = 1, total = 0, pageSize = DEFAULT_PAGE_SIZE, offset = 1) {
  const nextPage = Math.max(1, Number(page) || 1) + offset;
  return nextPage >= 1 && nextPage <= totalPages(total, pageSize);
}

/**
 * 统一后端分页字段，并对缺失值提供兜底。
 * @param {Object} res 后端分页响应。
 * @param {Object} fallback 前端调用侧兜底分页。
 * @returns {{total:number,page:number,pageSize:number}} 标准分页信息。
 */
export function normalizePagination(res = {}, fallback = {}) {
  return {
    total: Number(res.total ?? fallback.total ?? 0) || 0,
    page: Number(res.page ?? fallback.page ?? 1) || 1,
    pageSize: Number(res.pageSize ?? fallback.pageSize ?? DEFAULT_PAGE_SIZE) || DEFAULT_PAGE_SIZE,
  };
}
