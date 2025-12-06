# 🎓 Quản Lý Học Sinh

Ứng dụng web CRUD đơn giản để quản lý danh sách học sinh với React + Express + MongoDB.

## ✨ Tính Năng

- ➕ **Thêm** học sinh mới
- 📝 **Sửa** thông tin học sinh
- 🗑️ **Xóa** học sinh
- 🔍 **Tìm kiếm** theo tên
- 🔼🔽 **Sắp xếp** theo tên (A-Z, Z-A)

## 🛠️ Công Nghệ

- **Frontend:** React 19 + Vite
- **Backend:** Express.js + Mongoose
- **Database:** MongoDB (Docker)

## 📦 Cài Đặt

### 1. Clone project
```bash
git clone <repository-url>
cd WEB-12-06
```

### 2. Cài đặt Backend
```bash
cd backend
npm install
```

### 3. Cài đặt Frontend
```bash
cd student-management
npm install
```

## 🚀 Chạy Ứng Dụng

### 1. Khởi động MongoDB (Docker)
```bash
cd backend
docker compose up -d
```

### 2. Chạy Backend (Terminal 1)
```bash
cd backend
node index.js
```
→ Server chạy tại: `http://localhost:5000`

### 3. Chạy Frontend (Terminal 2)
```bash
cd student-management
npm run dev
```
→ App chạy tại: `http://localhost:5173`

## 📝 API Endpoints

- `GET /api/students` - Lấy danh sách học sinh
- `POST /api/students` - Thêm học sinh mới
- `PUT /api/students/:id` - Cập nhật học sinh
- `DELETE /api/students/:id` - Xóa học sinh

## 📂 Cấu Trúc

```
WEB-12-06/
├── backend/
│   ├── index.js           # Express server
│   ├── Student.js         # MongoDB model
│   ├── docker-compose.yml # MongoDB config
│   └── package.json
│
└── student-management/
    ├── src/
    │   ├── App.jsx        # Main component
    │   └── App.css        # Styles
    └── package.json
```

## 🎯 Sử Dụng

1. Mở trình duyệt tại `http://localhost:5173`
2. Thêm học sinh bằng form
3. Sửa/Xóa bằng nút trong bảng
4. Tìm kiếm bằng ô search
5. Sắp xếp bằng nút "Sắp xếp theo tên"

## 🔧 Dừng Ứng Dụng

```bash
# Dừng MongoDB
cd backend
docker compose down


