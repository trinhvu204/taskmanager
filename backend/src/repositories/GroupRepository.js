require("../models/UserSchema");
require("../models/GroupSchema");

const GroupModel = require("../models/GroupSchema");

class GroupRepository {

  create(data) {
    return GroupModel.create(data);
  }

  findById(id) {
    return GroupModel.findById(id)
      .populate("ownerId", "name email")
      .populate("members", "name email");
  }

  findByUser(userId) {
    return GroupModel.find({
      $or: [
        { ownerId: userId },
        { members: userId }
      ]
    }).populate("ownerId", "name email");
  }

  addMember(groupId, userId) {
    return GroupModel.findByIdAndUpdate(
      groupId,
      { $addToSet: { members: userId } },
      { new: true }
    );
  }

  removeMember(groupId, userId) {
    return GroupModel.findByIdAndUpdate(
      groupId,
      { $pull: { members: userId } },
      { new: true }
    );
  }

  delete(groupId) {
    return GroupModel.findByIdAndDelete(groupId);
  }
}

module.exports = GroupRepository;
