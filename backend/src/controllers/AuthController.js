var AuthService = require('../services/AuthService');
const UserModel = require('../models/Users');
const { sendMailNotification } = require('../services/emailService');
const path = require('path');
const fs = require('fs');

class AuthController {
    async register(req, res) {
        try {
            const userData = {
                email: req.body.email,
                password: req.body.password,
                name: req.body.name,
                avatar: req.file ? `/uploads/${req.file.filename}` : "" 
            };

            await AuthService.register(userData);
            const subject = "Chào mừng gia nhập Task Manager!";
            const htmlContent = `
                <h3>Xin chào ${userData.name},</h3>
                <p>Chúc mừng bạn đã tạo tài khoản thành công.</p>
                <p>Tài khoản của bạn là: <b>${userData.email}</b></p>
                <p>Hãy bắt đầu quản lý công việc ngay hôm nay!</p>
            `;
            sendMailNotification(userData.email, subject, htmlContent);

            res.json({ status: true, message: "Đăng ký thành công!" });
        } catch (error) {
            res.json({ status: false, message: error.message });
        }
    }

    async login(req, res) {
        try {
            const { email, password } = req.body;
            const result = await AuthService.login(email, password);
            res.json({ status: true, message: "Đăng nhập thành công", data: result });
        } catch (error) {
            res.json({ status: false, message: error.message });
        }
    }

    async getGroupMembers(req, res) {
        try {
            // Logic lấy thành viên
            const currentUser = req.user; 
            // Nếu req.user chưa có data đầy đủ thì query lại
            const userFull = await UserModel.findById(currentUser._id);
            
            const groupId = userFull.groupId || "DEFAULT"; // Hoặc logic group của bạn
            
            // Tìm user cùng group (trừ bản thân ra nếu muốn)
            const members = await UserModel.find({ groupId: groupId }).select('-password');

            res.json({ status: true, data: members });
        } catch (error) {
            res.status(500).json({ status: false, message: error.message });
        }
    }

    // 1. MỜI THÀNH VIÊN QUA EMAIL
    async inviteMember(req, res) {
        try {
            const { email } = req.body;
            const currentUser = req.user; // Lấy từ token

            // Gửi email chứa link tham gia (Ví dụ: link trỏ về Frontend)
            // Giả sử groupId chính là ID của người tạo (hoặc logic group riêng của bạn)
            const groupId = currentUser.groupId || "DEFAULT_GROUP"; 
            const joinLink = `http://localhost:5173/join-group?groupId=${groupId}`;

            const subject = `[Lời mời] ${currentUser.name} mời bạn tham gia nhóm`;
            const htmlContent = `
                <h3>Xin chào,</h3>
                <p>Bạn nhận được lời mời tham gia làm việc cùng nhóm của <b>${currentUser.name}</b>.</p>
                <a href="${joinLink}" style="background:#0052cc; color:white; padding:10px 20px; text-decoration:none; border-radius:5px;">Chấp nhận tham gia ngay</a>
                <p>Hoặc copy link này: ${joinLink}</p>
            `;

            await sendMailNotification(email, subject, htmlContent);
            res.json({ status: true, message: "Đã gửi lời mời thành công!" });
        } catch (error) {
            res.status(500).json({ status: false, message: error.message });
        }
    }

    // 2. XÁC NHẬN THAM GIA NHÓM
    async joinGroup(req, res) {
        try {
            const { groupId } = req.body;
            const userId = req.user._id;

            await UserModel.findByIdAndUpdate(userId, { groupId: groupId });
            res.json({ status: true, message: "Bạn đã tham gia nhóm thành công!" });
        } catch (error) {
            res.status(500).json({ status: false, message: error.message });
        }
    }

    // 3. UPLOAD AVATAR
    async uploadAvatar(req, res) {
        try {
            if (!req.file) return res.status(400).json({ message: "Chưa chọn file!" });
            
            // Tạo đường dẫn file (Lưu ý: Bạn cần cấu hình static folder ở server.js)
            const avatarUrl = `/uploads/${req.file.filename}`;
            
            // Cập nhật vào DB
            await UserModel.findByIdAndUpdate(req.user._id, { avatar: avatarUrl });
            
            res.json({ status: true, data: avatarUrl, message: "Cập nhật ảnh đại diện thành công!" });
        } catch (error) {
            res.status(500).json({ status: false, message: error.message });
        }
    }
async uploadAvatar(req, res) {
        try {
            if (!req.file) {
                return res.status(400).json({ status: false, message: "Chưa chọn file!" });
            }
            
            // Tạo đường dẫn ảnh (Lưu ý: đường dẫn này sẽ được Frontend gọi)
            const avatarUrl = `/uploads/${req.file.filename}`;
            
            // Cập nhật vào DB
            await UserModel.findByIdAndUpdate(req.user._id, { avatar: avatarUrl });
            
            res.json({ status: true, data: avatarUrl, message: "Upload thành công!" });
        } catch (error) {
            console.error(error);
            res.status(500).json({ status: false, message: error.message });
        }
    }

}
module.exports = new AuthController();