// 教务中心页面处理脚本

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

// 处理教务中心页面
function processEducationPages() {
  console.log('开始处理教务中心页面...');
  
  const educationPages = [
    // 教务主页
    'pages/education/index.vue',
    'pages/education/class.vue',
    // 课表查询
    'pages/timetable/index.vue',
    'pages/timetable/publish.vue',
    // 成绩查询
    'pages/score/index.vue',
    // 考试安排
    'pages/examPlan/index.vue',
    'pages/examPlan/detail.vue',
    // 教务公告/选课/评教
    'pages/educateNotice/index.vue',
    'pages/educateNotice/detail.vue',
    'pages/educateNotice/courseDetail.vue',
    'pages/educateNotice/evaluate.vue',
    // 其他功能
    'pages/otherFunction/queryScore.vue',
    'pages/otherFunction/courseHelp.vue'
  ];
  
  educationPages.forEach(pagePath => {
    const fullPath = path.join(__dirname, '..', pagePath);
    if (fs.existsSync(fullPath)) {
      report.totalPages++;
      processVueFile(fullPath);
    } else {
      console.log(`文件不存在: ${fullPath}`);
    }
  });
  
  console.log('教务中心页面处理完成!');
  console.log(`总计: ${report.totalPages} 个页面, 成功处理: ${report.processedPages} 个页面`);
  
  // 生成报告文件
  const reportPath = path.join(__dirname, '..', 'styles', 'education_process_report.json');
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2), 'utf8');
  console.log(`报告已生成: ${reportPath}`);
  
  return report;
}

// 执行处理
if (require.main === module) {
  processEducationPages();
}

module.exports = {
  processEducationPages
};