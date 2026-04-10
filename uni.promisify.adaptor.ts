interface UniInterceptorOptions {
  returnValue?: (res: any) => any;
  [key: string]: any;
}

uni.addInterceptor({
  returnValue (res: any) {
    if (!(!!res && (typeof res === "object" || typeof res === "function") && typeof res.then === "function")) {
      return res;
    }
    return new Promise((resolve, reject) => {
      res.then((res: [any, any]) => {
        if (!res) return resolve(res)
        return res[0] ? reject(res[0]) : resolve(res[1])
      });
    });
  },
} as UniInterceptorOptions);
