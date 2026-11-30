const GroupService = require("../services/GroupService");
const service = new GroupService();

exports.create = async (req, res) => {
  const group = await service.createGroup(req.body, req.user.id);
  res.json(group);
};

exports.addMember = async (req, res) => {
  const group = await service.addMember(req.params.groupId, req.body.userId);
  res.json(group);
};

exports.removeMember = async (req, res) => {
  const group = await service.removeMember(req.params.groupId, req.body.userId);
  res.json(group);
};

exports.myGroups = async (req, res) => {
  const groups = await service.getMyGroups(req.user.id);
  res.json(groups);
};

exports.detail = async (req, res) => {
  const group = await service.getGroup(req.params.groupId);
  res.json(group);
};

exports.delete = async (req, res) => {
  await service.deleteGroup(req.params.groupId);
  res.json({ success: true });
};
