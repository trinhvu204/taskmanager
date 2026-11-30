const NotificationModel = require("../models/NotificationSchema");

class NotificationRepository {
  create(data) {
    return NotificationModel.create(data);
  }

  findByUser(userId) {
    return NotificationModel
      .find({ userId })
      .sort({ createdAt: -1 });
  }

  markAsRead(id) {
    return NotificationModel.findByIdAndUpdate(id, { isRead: true });
  }
}

module.exports = NotificationRepository;
