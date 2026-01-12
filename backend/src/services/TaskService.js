var DatabaseConnection = require('../database/database');
var TaskRepository = require('../repositories/TaskRepository');
var UserRepository = require('../repositories/UserRepository');
var config = require("../config/setting.json");
var { sendMailNotification } = require('../utils/email'); 

class TaskService {
    constructor() {
        this.client = DatabaseConnection.getMongoClient();
        this.dbName = config.mongodb.database;
    }

    async createTask(taskData) {
        await this.client.connect();
        const db = this.client.db(this.dbName);
        const taskRepo = new TaskRepository(db);

        taskData.status = "TODO"; 
        taskData.createdAt = new Date();
        
        const result = await taskRepo.createTask(taskData);

        global._io.emit("SERVER_SEND_NEW_TASK", taskData);

        sendMailNotification(
            "email_nguoi_nhan@gmail.com", 
            "Công việc mới: " + taskData.title,
            `Một công việc mới vừa được tạo với mức độ ưu tiên: ${taskData.priority}`
        );

        return result;
    }

    async updateTaskStatus(taskId, status) {
        await this.client.connect();
        const db = this.client.db(this.dbName);
        const taskRepo = new TaskRepository(db);

        const validStatuses = ["TODO", "IN_PROGRESS", "DONE"];
        if (!validStatuses.includes(status)) throw new Error("Trạng thái sai");

        const result = await taskRepo.updateStatus(taskId, status);

        global._io.emit("SERVER_UPDATE_TASK", { _id: taskId, status: status });

        sendMailNotification(
            "email_nguoi_nhan@gmail.com",
            "Cập nhật trạng thái Task",
            `Công việc ID ${taskId} vừa chuyển sang trạng thái: ${status}`
        );

        return result;
    }

    async getListTasks() {
        await this.client.connect();
        const db = this.client.db(this.dbName);
        const taskRepo = new TaskRepository(db);
        return await taskRepo.getListTasks();
    }
}
module.exports = new TaskService();