class Task {
  constructor({
    _id,
    title,
    description,
    status = 'TODO',
    priority = 'MEDIUM',
    startDate,
    dueDate,
    assigneeId,
    reporterId,
    groupId,
    createdAt = new Date(),
    updatedAt = new Date(),
    updatedBy,
  }) {
    this._id = _id;
    this.title = title;
    this.description = description;
    this.status = status;
    this.priority = priority;
    this.startDate = startDate;
    this.dueDate = dueDate;
    this.assigneeId = assigneeId;
    this.reporterId = reporterId;
    this.groupId = groupId;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.updatedBy = updatedBy;
  }
}

module.exports = Task;  