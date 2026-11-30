# Task Manager

Task Manager là ứng dụng quản lý công việc theo dạng bảng Kanban. Ứng dụng hỗ trợ đăng ký và đăng nhập bằng tài khoản, tạo nhóm làm việc, tạo và cập nhật công việc, phân công người thực hiện và theo dõi tiến độ công việc theo trạng thái.

## Tính năng

- Đăng ký, đăng nhập và xác thực bằng JWT.
- Tạo, sửa, xóa công việc.
- Phân loại công việc theo ba trạng thái: TODO, IN_PROGRESS và DONE.
- Kéo thả công việc giữa các cột trên bảng Kanban.
- Thiết lập độ ưu tiên, ngày bắt đầu, hạn hoàn thành và người phụ trách.
- Tạo nhóm làm việc và quản lý thành viên.
- Xem danh sách thông báo.
- Xem thống kê tổng số công việc và phân bố theo trạng thái.

## Công nghệ sử dụng

### Backend

- Node.js
- Express
- MongoDB và Mongoose
- JSON Web Token
- bcryptjs
- Swagger UI
- Nodemailer

### Frontend

- React
- Vite
- React Router
- Axios
- Bootstrap và React Bootstrap
- dnd-kit
- React Hook Form
- React Hot Toast

## Cấu trúc thư mục

```text
taskmanager/
├── backend/
│   ├── app.js
│   └── src/
│       ├── config/
│       ├── controlers/
│       ├── middlewares/
│       ├── models/
│       ├── repositories/
│       ├── routes/
│       ├── services/
│       └── utils/
└── frontend/
    └── taskProject/
        ├── public/
        ├── src/
        │   ├── api/
        │   ├── components/
        │   ├── contexts/
        │   ├── hooks/
        │   └── pages/
        └── vite.config.js
```

## Yêu cầu hệ thống

- Node.js
- npm
- MongoDB Atlas hoặc MongoDB local
- Một tài khoản Gmail hoặc dịch vụ SMTP nếu sử dụng chức năng gửi email

## Cài đặt

Clone dự án và di chuyển vào thư mục gốc:

```bash
git clone <repository-url>
cd taskmanager
```

### Cài đặt backend

```bash
cd backend
npm install
```

Tạo file `.env` trong thư mục `backend` với các biến sau:

```env
MONGO_USER=<mongo_username>
MONGO_PASS=<mongo_password>
MONGO_HOST=<mongo_host>
MONGO_DB=<database_name>
JWT_SECRET=<jwt_secret_key>

# Tùy chọn: chỉ cần khi sử dụng chức năng gửi email
MAIL_USER=<email_address>
MAIL_PASS=<email_password_or_app_password>
```

Chạy backend:

```bash
node app.js
```

Backend mặc định chạy tại:

- API: http://localhost:3000
- Swagger UI: http://localhost:3000/api-docs

### Cài đặt frontend

Mở terminal mới từ thư mục gốc dự án:

```bash
cd frontend/taskProject
npm install
npm run dev
```

Frontend mặc định chạy tại:

- http://localhost:5173

## Lệnh frontend

```bash
npm run dev      # Chạy môi trường phát triển
npm run build    # Tạo bản build production
npm run preview  # Xem bản build production
npm run lint     # Kiểm tra mã nguồn bằng ESLint
```

## Các API chính

| Nhóm | Endpoint |
| --- | --- |
| Xác thực | `POST /api/auth/register`, `POST /api/auth/login` |
| Công việc | `/api/tasks` |
| Nhóm | `/api/groups` |
| Người dùng | `/api/users` |
| Thông báo | `/api/notifications/me` |

Tài liệu và kiểm thử API đầy đủ có tại Swagger UI sau khi khởi động backend.

## Ghi chú

- Backend đang kết nối MongoDB bằng URI MongoDB Atlas được tạo từ các biến môi trường trong `backend/.env`.
- Frontend hiện sử dụng địa chỉ API `http://localhost:3000/api`.
- Các API nhóm và thông báo yêu cầu JWT trong header `Authorization: Bearer <token>`.