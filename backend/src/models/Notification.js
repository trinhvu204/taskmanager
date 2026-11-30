class Notification {
  constructor({
    _id,
    userId,
    taskId,
    title,
    message,
    type = 'INFO',
    isRead = false,
    createdAt = new Date(),
  }) {
    this._id = _id;
    this.userId = userId;
    this.taskId = taskId;
    this.title = title;
    this.message = message;
    this.type = type;
    this.isRead = isRead;
    this.createdAt = createdAt;
  }
}

module.exports = Notification;
