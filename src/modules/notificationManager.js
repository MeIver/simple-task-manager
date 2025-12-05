const taskManager = require('./taskManager');

class NotificationManager {
    constructor() {
        this.notifications = [];
    }

    sendNotification(user, message) {
        const notification = {
            user,
            message,
            timestamp: new Date(),
            read: false
        };

        this.notifications.push(notification);
        console.log(`通知已发送给 ${user}: ${message}`);
    }

    // 循环依赖的方法
    sendTaskDueNotifications() {
        const tasks = taskManager.getTasks({ status: 'pending' });

        tasks.forEach(task => {
            if (task.deadline && new Date(task.deadline) < new Date(Date.now() + 24 * 60 * 60 * 1000)) {
                this.sendNotification(task.assignee, `任务即将到期: ${task.title}`);
            }
        });
    }
}

module.exports = new NotificationManager();