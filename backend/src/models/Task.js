class Task {
  constructor({
    id,
    title,
    description,
    status,
    priority,
    startDate,
    dueDate,
    assigneeId,
    reporterId,
    groupId,
    createdAt = new Date(),
    updatedAt = new Date(),
    updatedBy,
  }) {
    this.id = id;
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