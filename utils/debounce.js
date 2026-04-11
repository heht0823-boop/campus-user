function debounce(fn, delay, leading = false) {
  let timer = null;

  return function (...args) {
    // 保存上下文和参数
    const context = this;

    // 1. 每次触发都清空之前的定时器
    if (timer) clearTimeout(timer);

    // 2. 立即执行模式：leading=true
    if (leading) {
      // 只有 timer 为 null 时才执行（保证 delay 内只执行一次）
      const canExec = !timer;
      timer = setTimeout(() => {
        timer = null; // delay 结束后解锁
      }, delay);
      if (canExec) {
        fn.apply(context, args);
      }
    }
    // 3. 延迟执行模式（默认）：最后一次触发 delay 后执行
    else {
      timer = setTimeout(() => {
        fn.apply(context, args);
        timer = null;
      }, delay);
    }
  };
}
