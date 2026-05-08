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

export function getStatusBarHeight(defaultHeight = 24) {
  const windowInfo = getWindowInfoCompat();
  return windowInfo.statusBarHeight || defaultHeight;
}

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
