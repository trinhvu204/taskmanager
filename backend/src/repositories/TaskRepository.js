const Task = require('../models/Task');

class TaskRepository {
    async createTask(data) { /* ... code cũ ... */ return await Task.create(data); }
    async getAllTasks() { /* ... code cũ ... */ return await Task.find({}); }

    // 👇 THÊM HÀM NÀY ĐỂ CẬP NHẬT TRẠNG THÁI 👇
    async updateTask(id, data) {
        try {
            // Tìm theo ID và update, {new: true} để trả về dữ liệu mới nhất sau khi sửa
            return await Task.findByIdAndUpdate(id, data, { new: true });
        } catch (error) {
            console.log("Lỗi update Task:", error);
            throw error;
        }
    }
}
module.exports = new TaskRepository();