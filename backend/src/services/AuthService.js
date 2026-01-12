const User = require('../models/Users'); 
const bcrypt = require('bcrypt'); 
const jwt = require('jsonwebtoken');
const path = require('path');
const fs = require('fs');

// 👇 ĐÃ SỬA LẠI ĐƯỜNG DẪN Ở ĐÂY 👇
const settingPath = path.join(__dirname, '../config/setting.json');
// 👆 -------------------------- 👆

let setting = {};
try {
    if (fs.existsSync(settingPath)) {
        setting = JSON.parse(fs.readFileSync(settingPath, 'utf8'));
    } else {
        console.error("❌ Không tìm thấy file setting.json tại:", settingPath);
    }
} catch (e) {
    console.error("Lỗi đọc file setting:", e);
}

class AuthService {
    
    // Hàm đăng nhập
    async login(email, password) {
        try {
            const user = await User.findOne({ email: email });

            if (!user) {
                return { success: false, message: "Email không tồn tại!" };
            }

            if (user.password !== password) { 
                return { success: false, message: "Sai mật khẩu!" };
            }

            const token = jwt.sign(
                { id: user._id, email: user.email },
                (setting.jwt && setting.jwt.secret) ? setting.jwt.secret : "secret-mac-dinh",
                { expiresIn: (setting.jwt && setting.jwt.expiresIn) ? setting.jwt.expiresIn : "24h" }
            );

            return {
                success: true,
                message: "Đăng nhập thành công!",
                token: token,
                user: user
            };

        } catch (error) {
            console.log("Lỗi Login Service:", error);
            return { success: false, message: "Lỗi hệ thống" };
        }
    }

    // Hàm đăng ký
    async register(userData) {
        try {
            const existingUser = await User.findOne({ email: userData.email });
            if (existingUser) {
                return { success: false, message: "Email đã tồn tại!" };
            }

            const newUser = await User.create(userData);
            
            return { success: true, data: newUser };
        } catch (error) {
            console.log("Lỗi Register Service:", error);
            return { success: false, message: "Lỗi tạo tài khoản" };
        }
    }
}

module.exports = new AuthService();