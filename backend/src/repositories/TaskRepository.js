require("../models/UserSchema");
require("../models/GroupSchema");
const TaskModel = require("../models/TaskSchema");

class TaskRepository {

  create(data) {
    return TaskModel.create(data);
  }

  findAll() {
    return TaskModel.find()
      .populate("assigneeId", "name email")
      .populate("reporterId", "name email")
      .populate("groupId", "name");
  }

  findById(id) {
    return TaskModel.findById(id)
      .populate("assigneeId", "name email")
      .populate("reporterId", "name email")
      .populate("groupId", "name");
  }

  async updateStatus(id, status) {
    const allowStatus = ["TODO", "IN_PROGRESS", "DONE"];
    if (!allowStatus.includes(status)) {
      throw new Error("Invalid status");
    }

    const task = await TaskModel.findById(id);
    if (!task) throw new Error("Task not found");

    return TaskModel.findByIdAndUpdate(id, { status }, { new: true })
      .populate("assigneeId", "name email")
      .populate("reporterId", "name email")
      .populate("groupId", "name");
  }

  async update(id, data) {
    const allowFields = [
      "title",
      "description",
      "assigneeId",
      "priority",
      "startDate",
      "dueDate",
      "updatedBy"
    ];

    const updateData = {};
    for (const key of allowFields) {
      if (data[key] !== undefined) updateData[key] = data[key];
    }

    const task = await TaskModel.findById(id);
    if (!task) throw new Error("Task not found");

    return TaskModel.findByIdAndUpdate(id, updateData, { new: true })
      .populate("assigneeId", "name email")
      .populate("reporterId", "name email")
      .populate("groupId", "name");
  }

  async delete(id) {
    const task = await TaskModel.findById(id);
    if (!task) throw new Error("Task not found");

    return TaskModel.findByIdAndDelete(id);
  }
}

module.exports = TaskRepository;
