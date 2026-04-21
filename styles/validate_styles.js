// 样式验证脚本
// 用于验证模板中的类名和样式中的变量是否有效

// 有效变量列表（从variables.scss）
const validVariables = new Set([
  // 主色
  '$primary', '$primary_container', '$primary_dim',
  // 辅助色
  '$tertiary', '$tertiary_container',
  // 功能色
  '$success-color', '$warning-color', '$error-color', '$info-color',
  // 文字颜色
  '$on_surface', '$on_surface_variant', '$on_primary', '$on_tertiary', '$text-placeholder',
  // 文字别名
  '$text-primary', '$text-regular', '$text-secondary', '$text-main', '$text-title', '$text-desc', '$text-tip', '$text-white',
  // 背景色
  '$surface', '$surface_container_low', '$surface_container_lowest', '$surface_container', '$surface_container_high',
  // 背景色别名
  '$bg-primary', '$bg-main', '$bg-page', '$bg-card', '$bg-light', '$bg-gray', '$bg-white', '$bg-success', '$bg-warning', '$bg-error', '$bg-info',
  // 字体
  '$font-family-display', '$font-family-body', '$font-family',
  // 字体大小
  '$font-size-xs', '$font-size-sm', '$font-size-base', '$font-size-lg', '$font-size-xl', '$font-size-2xl', '$font-size-3xl', '$font-size-4xl', '$font-size-5xl',
  // 字体大小（rpx）
  '$font-size-xs-rpx', '$font-size-sm-rpx', '$font-size-base-rpx', '$font-size-lg-rpx', '$font-size-xl-rpx', '$font-size-2xl-rpx', '$font-size-3xl-rpx', '$font-size-4xl-rpx', '$font-size-5xl-rpx',
  // 字体权重
  '$font-weight-normal', '$font-weight-medium', '$font-weight-bold',
  // 字体别名
  '$font-title', '$font-subtitle', '$font-content', '$font-desc', '$font-tip',
  // 排版令牌
  '$display-lg', '$headline-sm', '$body-lg', '$body-sm',
  // 间距
  '$spacing-4', '$spacing-8', '$spacing-12', '$spacing-16', '$spacing-20', '$spacing-24', '$spacing-28', '$spacing-32', '$spacing-40', '$spacing-48', '$spacing-56', '$spacing-64', '$spacing-72', '$spacing-80', '$spacing-96', '$spacing-120', '$spacing-160', '$spacing-200',
  // 圆角
  '$radius-sm', '$radius-md', '$radius-lg', '$radius-xl', '$radius-2xl', '$radius-full',
  // 圆角别名
  '$border-radius-sm', '$border-radius-md', '$border-radius-lg', '$border-radius-xl', '$border-radius-full',
  // 阴影
  '$shadow-sm', '$shadow-md', '$shadow-lg', '$shadow-ambient',
  // 边框
  '$outline_variant', '$border-width', '$border-base', '$border-light', '$border-color',
  // 过渡
  '$transition-base', '$transition-fast', '$transition-slow'
]);

// 有效类名列表（从common.scss）
const validClasses = new Set([
  // 布局类
  'flex', 'flex-center', 'flex-between', 'flex-start', 'flex-end', 'flex-col', 'flex-col-center', 'flex-1', 'flex-2', 'flex-3', 'flex-wrap', 'flex-nowrap',
  // 间距类
  'p-4', 'p-8', 'p-12', 'p-16', 'p-20', 'p-24', 'p-28', 'p-32', 'p-40',
  'py-8', 'py-12', 'py-16', 'py-20', 'py-24', 'py-32',
  'px-8', 'px-12', 'px-16', 'px-20', 'px-24', 'px-32',
  'm-8', 'm-12', 'm-16', 'm-24', 'm-32',
  'my-8', 'my-12', 'my-16', 'my-20', 'my-24', 'my-32',
  'mx-8', 'mx-12', 'mx-16', 'mx-20', 'mx-24',
  'mr-4', 'mr-8', 'mr-12', 'mr-16', 'mr-20', 'mr-24', 'mr-32',
  'ml-4', 'ml-8', 'ml-12', 'ml-16', 'ml-20', 'ml-24', 'ml-32',
  'mt-4', 'mt-8', 'mt-12', 'mt-16', 'mt-20', 'mt-24', 'mt-28', 'mt-32', 'mt-40',
  'mb-4', 'mb-8', 'mb-12', 'mb-16', 'mb-20', 'mb-24', 'mb-28', 'mb-32', 'mb-40',
  // 圆角类
  'rounded-sm', 'rounded-md', 'rounded-lg', 'rounded-xl', 'rounded-full',
  // 背景色类
  'bg-primary', 'bg-page', 'bg-card', 'bg-light', 'bg-gray', 'bg-white', 'bg-success', 'bg-warning', 'bg-error', 'bg-info',
  'bg-surface', 'bg-surface-container-low', 'bg-surface-container-lowest', 'bg-surface-container', 'bg-surface-container-high', 'bg-glass',
  // 文字类
  'text-primary', 'text-regular', 'text-secondary', 'text-tip', 'text-white', 'text-success', 'text-warning', 'text-error', 'text-info', 'text-main',
  'text-accent-blue', 'text-accent-pink', 'text-accent-yellow', 'text-accent-green',
  'text-xs', 'text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl', 'text-3xl', 'text-4xl', 'text-5xl',
  'text-center', 'text-left', 'text-right',
  'font-normal', 'font-medium', 'font-bold',
  // 边框类
  'border', 'border-light', 'border-top', 'border-bottom', 'border-left', 'border-right',
  // 阴影类
  'shadow-sm', 'shadow-md', 'shadow-lg',
  // 其他工具类
  'overflow-hidden', 'overflow-auto', 'hidden', 'visible', 'invisible',
  'opacity-0', 'opacity-50', 'opacity-100',
  'ellipsis', 'ellipsis-2', 'ellipsis-3',
  'icon-size', 'icon-card', 'icon-arrow', 'icon-function',
  'w-96', 'h-96', 'w-56', 'h-56',
  'w-quarter', 'w-half', 'w-three-quarters', 'w-full',
  // 按钮类
  'btn', 'btn--small', 'btn--large', 'btn--primary', 'btn--secondary', 'btn--success', 'btn--warning', 'btn--error', 'btn--info', 'btn--outline', 'btn--text', 'btn--round', 'btn--square', 'btn--loading', 'btn-group',
  // 输入框类
  'input', 'input--small', 'input--large', 'input--primary', 'input--success', 'input--warning', 'input--error', 'input--round', 'input--square', 'input--focused',
  'input-group', 'input-group__prefix', 'input-group__suffix', 'input-group--prefix', 'input-group--suffix', 'input-group--both',
  'textarea',
  // 卡片类
  'card', 'card__header', 'card__title', 'card__body', 'card__footer',
  'card--small', 'card--medium', 'card--large', 'card--bordered', 'card--elevated', 'card--flat', 'card--loading', 'card--rounded', 'card--circle', 'card--shadow-sm', 'card--shadow-md', 'card--shadow-lg',
  'card-list', 'card-grid'
]);

// 验证类名是否有效
function validateClass(className) {
  return validClasses.has(className);
}

// 验证变量是否有效
function validateVariable(variable) {
  return validVariables.has(variable);
}

// 清理模板中的class属性
function cleanTemplateClass(classStr) {
  if (!classStr) return '';
  
  const classes = classStr.split(/\s+/).filter(c => c.trim());
  const validClassList = classes.filter(c => validateClass(c));
  const invalidClasses = classes.filter(c => !validateClass(c));
  
  return {
    cleaned: validClassList.join(' '),
    invalid: invalidClasses
  };
}

// 清理样式中的变量和选择器
function cleanStyle(styleContent) {
  if (!styleContent) return { cleaned: '', invalidVariables: [], invalidSelectors: [] };
  
  const lines = styleContent.split('\n');
  const validLines = [];
  const invalidVariables = [];
  const invalidSelectors = [];
  
  lines.forEach(line => {
    const trimmedLine = line.trim();
    
    // 跳过空行和注释
    if (!trimmedLine || trimmedLine.startsWith('//') || trimmedLine.startsWith('/*') || trimmedLine.startsWith('*') || trimmedLine.endsWith('*/')) {
      validLines.push(line);
      return;
    }
    
    // 检查变量
    const variableMatch = trimmedLine.match(/\$([a-zA-Z0-9-]+)/g);
    if (variableMatch) {
      const hasInvalidVariable = variableMatch.some(v => !validateVariable(v));
      if (hasInvalidVariable) {
        invalidVariables.push(trimmedLine);
        return;
      }
    }
    
    // 检查选择器中的类名
    if (trimmedLine.endsWith('{')) {
      const selector = trimmedLine.replace('{', '').trim();
      const classSelectors = selector.match(/\.(\w[\w-]*)/g) || [];
      const hasInvalidClass = classSelectors.some(c => !validateClass(c.replace('.', '')));
      if (hasInvalidClass) {
        invalidSelectors.push(trimmedLine);
        return;
      }
    }
    
    validLines.push(line);
  });
  
  return {
    cleaned: validLines.join('\n'),
    invalidVariables,
    invalidSelectors
  };
}

// 导出函数
module.exports = {
  validateClass,
  validateVariable,
  cleanTemplateClass,
  cleanStyle,
  validClasses,
  validVariables
};