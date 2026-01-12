const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const connectDB = async () => {
    try {
        // 1. Đọc file setting.json từ thư mục config
        // Đường dẫn đi từ thư mục database ra config: ../config/setting.json
        const configPath = path.join(__dirname, '../config/setting.json');
        
        // Kiểm tra file có tồn tại không để tránh lỗi crash app
        if (!fs.existsSync(configPath)) {
            console.error("❌ Không tìm thấy file setting.json!");
            return;
        }

        const configData = fs.readFileSync(configPath, 'utf8');
        const setting = JSON.parse(configData);

        // 2. Lấy thông tin từ file json
        const connString = setting.mongodb.url; // Lấy url
        const dbName = setting.mongodb.database; // Lấy tên database "taskmanages"

        // 3. Kết nối
        const conn = await mongoose.connect(connString, {
            dbName: dbName // Chỉ định rõ tên database cần vào
        });

        console.log(`✅ ĐÃ KẾT NỐI MONGODB THÀNH CÔNG: ${conn.connection.host}`);
        console.log(`📂 Đang sử dụng Database: ${dbName}`);
    
    } catch (error) {
        console.error(`❌ LỖI KẾT NỐI: ${error.message}`);
        process.exit(1); // Dừng chương trình nếu lỗi
    }
};

module.exports = connectDB;