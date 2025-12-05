const helpers = require('../utils/helpers');
const notificationManager = require('./notificationManager');

class TaskManager {
    constructor() {
        this.tasks = [];
        this.nextId = 1;
    }

    // 过长的方法
    addTask(title, description, priority, deadline, assignee, tags) {
        // 验证输入
        if (!title || title.trim() === '') {
            throw new Error('任务标题不能为空');
        }

        if (!description || description.trim() === '') {
            throw new Error('任务描述不能为空');
        }

        if (!['low', 'medium', 'high'].includes(priority)) {
            throw new Error('优先级必须是low, medium或high');
        }

        if (deadline && !helpers.isValidDate(deadline)) {
            throw new Error('截止日期格式无效');
        }

        if (assignee && !userManager.userExists(assignee)) {
            throw new Error('分配的用户不存在');
        }

        // 创建任务
        const task = {
            id: this.nextId++,
            title: title.trim(),
            description: description.trim(),
            priority: priority,
            deadline: deadline,
            assignee: assignee,
            tags: tags || [],
            createdAt: new Date(),
            updatedAt: new Date(),
            status: 'pending'
        };

        // 添加到列表
        this.tasks.push(task);

        // 发送通知
        if (assignee) {
            notificationManager.sendNotification(assignee, `您有新任务: ${title}`);
        }

        // 记录日志
        console.log(`任务已创建: ${task.id} - ${task.title}`);

        return task;
    }

    // 重复的方法 - 与updateTask相似
    updateTaskStatus(taskId, status) {
        const task = this.tasks.find(t => t.id === taskId);
        if (!task) {
            throw new Error('任务不存在');
        }

        task.status = status;
        task.updatedAt = new Date();

        if (task.assignee) {
            notificationManager.sendNotification(task.assignee, `任务状态更新: ${task.title} -> ${status}`);
        }

        return task;
    }

    // 与updateTaskStatus相似
    updateTask(taskId, updates) {
        const task = this.tasks.find(t => t.id === taskId);
        if (!task) {
            throw new Error('任务不存在');
        }

        if (updates.title) task.title = updates.title;
        if (updates.description) task.description = updates.description;
        if (updates.priority) task.priority = updates.priority;
        if (updates.deadline) task.deadline = updates.deadline;
        if (updates.assignee) task.assignee = updates.assignee;
        if (updates.tags) task.tags = updates.tags;

        task.updatedAt = new Date();

        if (updates.assignee) {
            notificationManager.sendNotification(updates.assignee, `任务已分配给您: ${task.title}`);
        }

        return task;
    }

    // 复杂的方法 - 多个条件分支
    getTasks(filter = {}) {
        let filtered = this.tasks;

        if (filter.status) {
            filtered = filtered.filter(t => t.status === filter.status);
        }

        if (filter.priority) {
            filtered = filtered.filter(t => t.priority === filter.priority);
        }

        if (filter.assignee) {
            filtered = filtered.filter(t => t.assignee === filter.assignee);
        }

        if (filter.deadlineFrom) {
            filtered = filtered.filter(t => t.deadline >= filter.deadlineFrom);
        }

        if (filter.deadlineTo) {
            filtered = filtered.filter(t => t.deadline <= filter.deadlineTo);
        }

        if (filter.search) {
            const searchLower = filter.search.toLowerCase();
            filtered = filtered.filter(t =>
                t.title.toLowerCase().includes(searchLower) ||
                t.description.toLowerCase().includes(searchLower)
            );
        }

        // 排序
        if (filter.sortBy) {
            const sortOrder = filter.sortOrder === 'desc' ? -1 : 1;
            filtered.sort((a, b) => {
                if (a[filter.sortBy] < b[filter.sortBy]) return -1 * sortOrder;
                if (a[filter.sortBy] > b[filter.sortBy]) return 1 * sortOrder;
                return 0;
            });
        }

        return filtered;
    }
}

module.exports = new TaskManager();