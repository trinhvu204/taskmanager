// 1. Gọi Model Group (Đảm bảo bạn đã có file models/Group.js)
const Group = require('../models/Group'); 

class GroupService {

    // --- XÓA BỎ CONSTRUCTOR CŨ ---
    // constructor() {
    //     this.client = DatabaseConnection.getMongoClient();
    // }

    // 2. Hàm tạo Group mới
    async createGroup(groupData) {
        try {
            // Dùng Mongoose: .create()
            const newGroup = await Group.create(groupData);
            return { success: true, data: newGroup };
        } catch (error) {
            console.log("Lỗi Create Group:", error);
            return { success: false, message: "Không thể tạo nhóm" };
        }
    }

    // 3. Hàm lấy tất cả Group
    async getAllGroups() {
        try {
            // Dùng Mongoose: .find()
            const groups = await Group.find({});
            return { success: true, data: groups };
        } catch (error) {
            console.log("Lỗi Get All Groups:", error);
            return { success: false, message: "Lỗi lấy danh sách nhóm" };
        }
    }

    // 4. Hàm lấy Group theo ID (nếu cần)
    async getGroupById(id) {
        try {
            const group = await Group.findById(id);
            if (!group) return { success: false, message: "Không tìm thấy nhóm" };
            return { success: true, data: group };
        } catch (error) {
            return { success: false, message: "Lỗi tìm nhóm" };
        }
    }
}

module.exports = new GroupService();