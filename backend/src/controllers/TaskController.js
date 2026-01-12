// 👇 ĐÃ SỬA TÊN FILE IMPORT CHO ĐÚNG VỚI CỦA BẠN
const Task = require('../models/Task'); 
const User = require('../models/Users'); 
const { sendMailNotification } = require('../services/emailService'); 

class TaskController {

    // 1. Hàm lấy danh sách (Giữ nguyên để hiển thị bảng)
    async index(req, res) {
        try {
            const tasks = await Task.find({});
            return res.status(200).json(tasks);
        } catch (error) {
            return res.status(500).json({ message: "Lỗi lấy danh sách task" });
        }
    }

    // 2. Hàm cập nhật trạng thái (Kéo thả)
    async update(req, res) {
        try {
            const { id } = req.params;
            const updatedTask = await Task.findByIdAndUpdate(id, req.body, { new: true });
            return res.status(200).json(updatedTask);
        } catch (error) {
            return res.status(500).json({ message: "Lỗi cập nhật task" });
        }
    }

    // 3. Hàm tạo Task (Có chức năng gửi mail)
    async create(req, res) {
        try {
            const { title, description, priority, deadline, assigneeId, groupId, progress } = req.body;
            
            // Lưu ý: Nếu chưa đăng nhập thì req.user sẽ không có. 
            // Tạm thời để null nếu chưa làm middleware xác thực
            const reporterId = req.user ? req.user._id : null; 

            // Tạo Task mới
            const newTask = await Task.create({
                title,
                description,
                priority,
                deadline,
                assigneeId,
                reporterId,
                groupId: groupId || "DEFAULT",
                status: "TODO", // Mặc định là TODO
                progress: progress || 0
            });

            // 👇 LOGIC GỬI EMAIL 👇
            // Chỉ gửi nếu có người được giao việc (assigneeId)
            if (assigneeId) {
                const assignee = await User.findById(assigneeId);
                
                if (assignee && assignee.email) {
                    const subject = `[Task Manager] Công việc mới: ${title}`;
                    const htmlContent = `
                        <h3>Xin chào ${assignee.name || "Bạn"},</h3>
                        <p>Bạn vừa được giao một công việc mới.</p>
                        <div style="background: #f4f5f7; padding: 15px; border-radius: 5px;">
                            <p><strong>Công việc:</strong> ${title}</p>
                            <p><strong>Độ ưu tiên:</strong> <span style="color:red">${priority}</span></p>
                            <p><strong>Hạn chót:</strong> ${deadline || 'Không có'}</p>
                        </div>
                    `;

                    // Gửi mail (không await để tránh user phải chờ lâu)
                    sendMailNotification(assignee.email, subject, htmlContent);
                }
            }

            res.status(201).json(newTask);

        } catch (error) {
            console.error(error);
            res.status(500).json({ message: error.message });
        }
    }
}

module.exports = new TaskController();