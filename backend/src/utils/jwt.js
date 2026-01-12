const jwt = require('jsonwebtoken');
const config = require('../config/setting.json'); // Đảm bảo đường dẫn tới file config đúng

const authMiddleware = (req, res, next) => {
    // 1. Lấy token từ header (Authorization: Bearer <token>)
    const token = req.header('Authorization')?.replace('Bearer ', '');

    // 2. Nếu không có token -> Chặn
    if (!token) {
        return res.status(401).json({ 
            status: false, 
            message: "Truy cập bị từ chối! Vui lòng đăng nhập." 
        });
    }

    try {
        // 3. Xác thực token
        const verified = jwt.verify(token, config.jwt.secret);
        
        // 4. Lưu thông tin user vào req để dùng ở Controller
        req.user = verified; 
        
        // 5. Cho phép đi tiếp
        next();
    } catch (error) {
        res.status(400).json({ 
            status: false, 
            message: "Token không hợp lệ hoặc đã hết hạn!" 
        });
    }
};

module.exports = authMiddleware;