const Group = require('../models/Group');

const getAllGroups = async () => {
    // Dùng .find() để trống {} nghĩa là lấy hết
    const groups = await Group.find({}); 
    return groups;
}