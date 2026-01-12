// File: src/middlewares/auth.middleware.js
const jwt = require('jsonwebtoken');
const config = require('../config/setting.json');

const authMiddleware = (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
        return res.status(401).json({ status: false, message: "Không có quyền truy cập!" });
    }

    try {
        const verified = jwt.verify(token, config.jwt.secret);
        req.user = verified;
        next();
    } catch (error) {
        res.status(400).json({ status: false, message: "Token không hợp lệ!" });
    }
};

module.exports = authMiddleware; // Xuất trực tiếp hàm ra ngoài