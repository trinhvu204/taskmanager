const TaskRepository = require("../repositories/TaskRepository");
const NotificationRepository = require("../repositories/NotificationRepository");
const MailService = require("./MailService");
const UserModel = require("../models/UserSchema");

class TaskService {
  constructor() {
    this.repo = new TaskRepository();
    this.notifyRepo = new NotificationRepository();
    this.mail = new MailService();
  }

  async notifyUser(userId, task, title, message = "") {
    try {
      await this.notifyRepo.create({
        userId,
        taskId: task._id,
        title,
        message: message || `Task: ${task.title}`,
        type: "INFO"
      });

      const user = await UserModel.findById(userId);
      if (!user?.email) return;

      const taskHtml = this.mail.buildTaskEmail(task);

      const html = `
        <h3>${title}</h3>
        <p>${message || `Task: ${task.title}`}</p>
        <hr/>
        ${taskHtml}
      `;

      await this.mail.send(user.email, title, html);
    } catch (err) {
      console.error("Notify error:", err.message);
    }
  }

  async createTask(data) {
    const task = await this.repo.create(data);

    if (data.reporterId) {
      this.notifyUser(
        data.reporterId,
        task,
        "Task Created",
        `Task "${task.title}" has been created`
      );
    }

    if (data.assigneeId) {
      this.notifyUser(
        data.assigneeId,
        task,
        "New Task Assigned",
        `You were assigned to task "${task.title}"`
      );
    }

    return task;
  }

  async moveTask(id, status) {
    const task = await this.repo.updateStatus(id, status);

    if (task.assigneeId) {
      this.notifyUser(
        task.assigneeId,
        task,
        "Task Status Updated",
        `Task moved to "${status}"`
      );
    }

    return task;
  }

  async updateTask(id, data) {
    const oldTask = await this.repo.findById(id);
    if (!oldTask) throw new Error("Task not found");

    const task = await this.repo.update(id, data);

    if (
      data.assigneeId &&
      String(data.assigneeId) !== String(oldTask.assigneeId)
    ) {
      this.notifyUser(
        data.assigneeId,
        task,
        "New Task Assigned",
        `You were assigned to task "${task.title}"`
      );
    }

    if (task.assigneeId) {
      this.notifyUser(
        task.assigneeId,
        task,
        "Task Updated",
        `Task "${task.title}" was updated`
      );
    }

    return task;
  }

  async deleteTask(id) {
    const task = await this.repo.findById(id);
    if (!task) throw new Error("Task not found");

    await this.repo.delete(id);

    if (task.assigneeId) {
      this.notifyUser(
        task.assigneeId,
        task,
        "Task Deleted",
        `Task "${task.title}" was deleted`
      );
    }
  }

  getTasks() {
    return this.repo.findAll();
  }
}

module.exports = TaskService;
