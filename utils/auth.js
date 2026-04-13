/**
 * 检查用户是否登录
 * @returns {boolean} 是否登录
 */
export const checkLogin = () => {
  const token = uni.getStorageSync('token');
  return !!token;
};

/**
 * 检查登录状态，如果未登录则跳转到登录页面
 * @returns {boolean} 是否登录
 */
export const requireLogin = () => {
  const isLoggedIn = checkLogin();
  if (!isLoggedIn) {
    uni.showToast({
      title: '请先登录',
      icon: 'none'
    });
    setTimeout(() => {
      uni.navigateTo({
        url: '/pages/login/index'
      });
    }, 1000);
  }
  return isLoggedIn;
};

/**
 * 获取当前登录用户的token
 * @returns {string} token
 */
export const getToken = () => {
  return uni.getStorageSync('token');
};
