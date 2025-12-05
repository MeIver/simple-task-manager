const notificationManager = require('./notificationManager');
const helpers = require('../utils/helpers');

class UserManager {
    constructor() {
        this.users = [];
        this.nextUserId = 1;
    }

    // 过长的方法
    registerUser(username, email, password, fullName, role, department) {
        // 验证
        if (!username || username.trim() === '') {
            throw new Error('用户名不能为空');
        }

        if (!helpers.isValidEmail(email)) {
            throw new Error('邮箱格式无效');
        }

        if (!password || password.length < 6) {
            throw new Error('密码必须至少6位');
        }

        if (this.userExists(username)) {
            throw new Error('用户名已存在');
        }

        if (this.emailExists(email)) {
            throw new Error('邮箱已注册');
        }

        // 创建用户
        const user = {
            id: this.nextUserId++,
            username: username.trim(),
            email: email.trim(),
            password: password, // 实际中应该哈希
            fullName: fullName || '',
            role: role || 'user',
            department: department || '',
            createdAt: new Date(),
            isActive: true
        };

        this.users.push(user);

        // 发送欢迎通知
        notificationManager.sendNotification(username, '欢迎注册!');

        return user;
    }

    userExists(username) {
        return this.users.some(u => u.username === username);
    }

    emailExists(email) {
        return this.users.some(u => u.email === email);
    }

    // 重复的方法 - 与updateUser相似
    updateUserStatus(username, isActive) {
        const user = this.users.find(u => u.username === username);
        if (!user) {
            throw new Error('用户不存在');
        }

        user.isActive = isActive;

        notificationManager.sendNotification(username, `您的账户已被${isActive ? '激活' : '停用'}`);

        return user;
    }
}

module.exports = new UserManager();