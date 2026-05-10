export const DEFAULT_PAGE_SIZE = 20;

export function totalPages(total = 0, pageSize = DEFAULT_PAGE_SIZE) {
  const safeTotal = Math.max(0, Number(total) || 0);
  const safePageSize = Math.max(1, Number(pageSize) || DEFAULT_PAGE_SIZE);
  return Math.max(1, Math.ceil(safeTotal / safePageSize));
}

export function canTurnPage(page = 1, total = 0, pageSize = DEFAULT_PAGE_SIZE, offset = 1) {
  const nextPage = Math.max(1, Number(page) || 1) + offset;
  return nextPage >= 1 && nextPage <= totalPages(total, pageSize);
}

export function normalizePagination(res = {}, fallback = {}) {
  return {
    total: Number(res.total ?? fallback.total ?? 0) || 0,
    page: Number(res.page ?? fallback.page ?? 1) || 1,
    pageSize: Number(res.pageSize ?? fallback.pageSize ?? DEFAULT_PAGE_SIZE) || DEFAULT_PAGE_SIZE,
  };
}
