const express = require("express");
require("dotenv").config();
const cors = require("cors");
const { connectDB } = require("./src/config/database.js");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./src/config/swagger");

const app = express();

// CORS config: chỉ cho phép frontend truy cập
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

// Middleware
app.use(express.json());
app.use("/api/tasks", require("./src/routes/task.routes"));
app.use("/api/notifications", require("./src/routes/notification.routes"));
app.use("/api/auth", require("./src/routes/auth.routes"));
app.use("/api/groups", require("./src/routes/group.routes"));
app.use("/api/users", require("./src/routes/user.route"));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Test route
app.get("/", (req, res) => {
  res.send("Hello Express!");
});

// Start server sau khi DB kết nối
(async () => {
  try {
    await connectDB();

    app.listen(3000, () => {
      console.log("🚀 Server running on port 3000");
    });
  } catch (err) {
    console.error("Failed to start server:", err);
  }
})();
