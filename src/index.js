const taskManager = require('./modules/taskManager');
const userManager = require('./modules/userManager');

// 应用启动
taskManager.init();
userManager.init();