var express = require("express");
var app = express();
var bodyParser = require('body-parser');
var path = require("path");
const cors = require('cors'); 
var http = require('http');
var { Server } = require("socket.io");

// 👇 GỌI FILE DATABASE ĐÃ VIẾT RIÊNG
const connectDB = require('./src/database/database'); 

var server = http.createServer(app);

// Cấu hình Socket.IO
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

global._io = io;

io.on('connection', (socket) => {
    console.log('⚡ Một người dùng vừa kết nối Socket: ' + socket.id);
});

global.__basedir = __dirname;

// --- Cấu hình Middleware ---
app.use(cors()); 
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// --- Cấu hình Static Files ---
app.use(express.static("public"));
app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));

// --- Cấu hình Routes ---
app.use("/auth", require("./src/routes/auth.route"));
app.use("/task", require("./src/routes/task.route")); // Bỏ comment khi bạn đã code xong route này
app.use("/group", require("./src/routes/group.route")); // Bỏ comment khi bạn đã code xong route này


// 👇 THỰC HIỆN KẾT NỐI (Nó sẽ tự đọc setting.json)
connectDB(); 


server.listen(3000, function () {
    console.log("Server is running at port 3000...");
});