const validators = require('./validators');

// 重复的函数
function isValidDate(dateString) {
    const date = new Date(dateString);
    return date instanceof Date && !isNaN(date);
}

// 重复的函数 - 与validators.js中相似
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// 复杂的方法
function formatTaskForDisplay(task) {
    let result = '';

    result += `任务ID: ${task.id}\n`;
    result += `标题: ${task.title}\n`;
    result += `描述: ${task.description}\n`;
    result += `优先级: ${task.priority}\n`;
    result += `状态: ${task.status}\n`;

    if (task.deadline) {
        result += `截止日期: ${new Date(task.deadline).toLocaleDateString()}\n`;
    }

    if (task.assignee) {
        result += `负责人: ${task.assignee}\n`;
    }

    if (task.tags && task.tags.length > 0) {
        result += `标签: ${task.tags.join(', ')}\n`;
    }

    return result;
}

module.exports = {
    isValidDate,
    isValidEmail,
    formatTaskForDisplay
};