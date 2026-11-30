const Notification = require("../models/NotificationSchema");

exports.getByUser = async (req, res) => {
  try {
    const userId = req.user._id; // lấy từ JWT middleware

    const list = await Notification.find({ userId })
      .sort({ createdAt: -1 });

    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
