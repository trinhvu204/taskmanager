const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/AuthController');
// Chú ý: Kiểm tra tên file middleware của bạn là 'auth.middleware' hay 'authMiddleware'
const authMiddleware = require('../middlewares/auth.middleware'); 
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// 1. Cấu hình nơi lưu ảnh
const uploadDir = path.join(__dirname, '../public/uploads');
// Tự động tạo thư mục nếu chưa có
if (!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir)
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'avatar-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// 2. Các Route
router.post('/register', AuthController.register);
router.post('/login', AuthController.login);
router.get('/members', authMiddleware, AuthController.getGroupMembers);

// 👇 ROUTE UPLOAD QUAN TRỌNG
router.post('/upload-avatar', authMiddleware, upload.single('avatar'), AuthController.uploadAvatar);

module.exports = router;