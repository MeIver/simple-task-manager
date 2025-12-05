// 重复的验证函数
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validateDate(dateString) {
    const date = new Date(dateString);
    return date instanceof Date && !isNaN(date);
}

// 复杂的方法 - 多个条件
function validateTaskData(taskData) {
    const errors = [];

    if (!taskData.title || taskData.title.trim() === '') {
        errors.push('任务标题不能为空');
    }

    if (!taskData.description || taskData.description.trim() === '') {
        errors.push('任务描述不能为空');
    }

    if (taskData.priority && !['low', 'medium', 'high'].includes(taskData.priority)) {
        errors.push('优先级必须是low, medium或high');
    }

    if (taskData.deadline && !validateDate(taskData.deadline)) {
        errors.push('截止日期格式无效');
    }

    return errors.length === 0 ? null : errors;
}

module.exports = {
    validateEmail,
    validateDate,
    validateTaskData
};