// Bước 1: Gọi file Model vào (bắt buộc phải có dòng này đầu file)
const User = require('../models/Users'); 

// Bước 2: Viết hàm truy vấn
const findUserByEmail = async (emailInput) => {
    try {
        // Dùng lệnh .findOne() của Mongoose để tìm
        // Nghĩa là: Tìm trong bảng Users, xem cột 'email' có bằng 'emailInput' không
        const user = await User.findOne({ email: emailInput });
        
        return user; // Trả về dữ liệu tìm được
    } catch (error) {
        console.log(error);
    }
}