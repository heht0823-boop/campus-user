// 页面处理脚本
// 用于批量处理Vue页面的样式重构

const fs = require('fs');
const path = require('path');
const { cleanTemplateClass, cleanStyle } = require('../styles/validate_styles');

// 处理报告
const report = {
  totalPages: 0,
  processedPages: 0,
  pages: {}
};

// 处理单个Vue文件
function processVueFile(filePath) {
  try {
    console.log(`处理文件: ${filePath}`);
    
    const content = fs.readFileSync(filePath, 'utf8');
    
    // 提取模板部分
    const templateMatch = content.match(/<template[\s\S]*?<\/template>/);
    let templateContent = templateMatch ? templateMatch[0] : '';
    
    // 提取样式部分
    const styleMatch = content.match(/<style[\s\S]*?<\/style>/);
    let styleContent = styleMatch ? styleMatch[0] : '';
    
    // 处理模板中的class属性
    let templateReport = {
      invalidClasses: []
    };
    
    if (templateContent) {
      // 匹配所有class属性
      templateContent = templateContent.replace(/class="([^"]*)"/g, (match, classStr) => {
        const { cleaned, invalid } = cleanTemplateClass(classStr);
        if (invalid.length > 0) {
          templateReport.invalidClasses.push(...invalid);
        }
        return `class="${cleaned}"`;
      });
      
      // 匹配单引号的class属性
      templateContent = templateContent.replace(/class='([^']*)'/g, (match, classStr) => {
        const { cleaned, invalid } = cleanTemplateClass(classStr);
        if (invalid.length > 0) {
          templateReport.invalidClasses.push(...invalid);
        }
        return `class='${cleaned}'`;
      });
    }
    
    // 处理样式部分
    let styleReport = {
      invalidVariables: [],
      invalidSelectors: []
    };
    
    if (styleContent) {
      // 提取style标签内容
      const styleInnerMatch = styleContent.match(/<style[\s\S]*?>([\s\S]*?)<\/style>/);
      if (styleInnerMatch && styleInnerMatch[1]) {
        const { cleaned, invalidVariables, invalidSelectors } = cleanStyle(styleInnerMatch[1]);
        styleReport.invalidVariables = invalidVariables;
        styleReport.invalidSelectors = invalidSelectors;
        styleContent = styleContent.replace(/<style[\s\S]*?>([\s\S]*?)<\/style>/, `<style scoped>\n${cleaned}\n</style>`);
      }
    }
    
    // 重构完整内容
    let newContent = content;
    if (templateContent) {
      newContent = newContent.replace(/<template[\s\S]*?<\/template>/, templateContent);
    }
    if (styleContent) {
      newContent = newContent.replace(/<style[\s\S]*?<\/style>/, styleContent);
    }
    
    // 写入文件
    fs.writeFileSync(filePath, newContent, 'utf8');
    
    // 更新报告
    report.processedPages++;
    report.pages[filePath] = {
      template: templateReport,
      style: styleReport
    };
    
    console.log(`处理完成: ${filePath}`);
    return true;
  } catch (error) {
    console.error(`处理文件失败: ${filePath}`, error);
    return false;
  }
}

// 处理页面目录
function processPageDirectory(directory) {
  try {
    const files = fs.readdirSync(directory);
    files.forEach(file => {
      const filePath = path.join(directory, file);
      const stat = fs.statSync(filePath);
      if (stat.isDirectory()) {
        processPageDirectory(filePath);
      } else if (file.endsWith('.vue')) {
        report.totalPages++;
        processVueFile(filePath);
      }
    });
  } catch (error) {
    console.error(`处理目录失败: ${directory}`, error);
  }
}

// 处理核心基础页面
function processCorePages() {
  console.log('开始处理核心基础页面...');
  
  const corePages = [
    'pages/home/index.vue',
    'pages/login/index.vue',
    'pages/search/index.vue',
    'pages/message/index.vue',
    'pages/message/detail.vue'
  ];
  
  corePages.forEach(pagePath => {
    const fullPath = path.join(__dirname, '..', pagePath);
    if (fs.existsSync(fullPath)) {
      report.totalPages++;
      processVueFile(fullPath);
    } else {
      console.log(`文件不存在: ${fullPath}`);
    }
  });
  
  console.log('核心基础页面处理完成!');
  console.log(`总计: ${report.totalPages} 个页面, 成功处理: ${report.processedPages} 个页面`);
  
  // 生成报告文件
  const reportPath = path.join(__dirname, '..', 'styles', 'process_report.json');
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2), 'utf8');
  console.log(`报告已生成: ${reportPath}`);
  
  return report;
}

// 执行处理
if (require.main === module) {
  processCorePages();
}

module.exports = {
  processVueFile,
  processPageDirectory,
  processCorePages
};