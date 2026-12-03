// 同一 Store 的多个异步请求并发时，最后一个结束才关闭页面 Loading。
const counters = new WeakMap();

export function beginLoading(flag) {
  counters.set(flag, (counters.get(flag) || 0) + 1);
  flag.value = true;
}

export function endLoading(flag) {
  const pending = Math.max(0, (counters.get(flag) || 0) - 1);
  counters.set(flag, pending);
  flag.value = pending > 0;
}
