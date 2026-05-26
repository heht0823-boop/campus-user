/**
 * 安全读取窗口信息，兼容没有 wx.getWindowInfo 的运行环境。
 * @returns {Object} 窗口信息。
 */
export function getWindowInfoCompat() {
  try {
    if (typeof wx !== "undefined" && wx.getWindowInfo) {
      return wx.getWindowInfo();
    }
    return {};
  } catch (error) {
    return {};
  }
}

/**
 * 获取状态栏高度。
 * @param {number} defaultHeight 获取失败时的默认高度。
 * @returns {number} 状态栏高度。
 */
export function getStatusBarHeight(defaultHeight = 24) {
  const windowInfo = getWindowInfoCompat();
  return windowInfo.statusBarHeight || defaultHeight;
}

/**
 * 安全读取小程序胶囊按钮位置信息。
 * @returns {Object} 胶囊按钮矩形信息。
 */
export function getMenuButtonRectCompat() {
  try {
    if (typeof wx !== "undefined" && wx.getMenuButtonBoundingClientRect) {
      return wx.getMenuButtonBoundingClientRect();
    }
    return {};
  } catch (error) {
    return {};
  }
}
