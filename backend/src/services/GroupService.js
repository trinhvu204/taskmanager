const GroupRepository = require("../repositories/GroupRepository");

class GroupService {
  constructor() {
    this.repo = new GroupRepository();
  }

  async createGroup(data, ownerId) {
    return this.repo.create({
      name: data.name,
      description: data.description,
      ownerId,
      members: [ownerId]
    });
  }

  addMember(groupId, userId) {
    return this.repo.addMember(groupId, userId);
  }

  removeMember(groupId, userId) {
    return this.repo.removeMember(groupId, userId);
  }

  getMyGroups(userId) {
    return this.repo.findByUser(userId);
  }

  getGroup(groupId) {
    return this.repo.findById(groupId);
  }

  deleteGroup(groupId) {
    return this.repo.delete(groupId);
  }
}

module.exports = GroupService;
