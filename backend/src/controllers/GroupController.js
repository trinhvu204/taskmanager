var GroupService = require('../services/GroupService');

class GroupController {
    
    async create(req, res) {
        try {
            const { name, description, ownerId } = req.body;
            
            if (!name || !ownerId) {
                throw new Error("Tên nhóm và ID người tạo không được để trống");
            }

            await GroupService.createGroup(name, description, ownerId);
            res.json({ status: true, message: "Tạo nhóm thành công!" });
        } catch (error) {
            res.json({ status: false, message: error.message });
        }
    }

    async list(req, res) {
        try {
            const groups = await GroupService.listGroups();
            res.json({ status: true, message: "Lấy danh sách nhóm thành công", data: groups });
        } catch (error) {
            res.json({ status: false, message: error.message });
        }
    }
}
module.exports = new GroupController();