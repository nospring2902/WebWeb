// Import các thư viện cần thiết
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

// Import model Student
const Student = require('./Student');

// Khởi tạo ứng dụng Express
const app = express();

// Định nghĩa cổng mà server sẽ chạy
const PORT = 5000;

// ===== MIDDLEWARE =====
// Middleware CORS: cho phép frontend (chạy trên port 3000) gọi API
app.use(cors());

// Middleware để parse JSON trong request body
app.use(express.json());
// Middleware body-parser để xử lý dữ liệu từ form
app.use(bodyParser.urlencoded({ extended: true }));

// ===== KẾT NỐI MONGODB =====
// URL kết nối đến MongoDB (chạy trên localhost:27017)
// 'student_db' là tên database
mongoose.connect('mongodb://localhost:27017/student_db')
  .then(() => {
    console.log("Đã kết nối MongoDB thành công");
  })
  .catch(err => {
    console.error("Lỗi kết nối MongoDB:", err);
  });

// ===== API ENDPOINTS =====

// Endpoint GET để lấy danh sách tất cả học sinh
app.get('/api/students', async (req, res) => {
  try {
    // Sử dụng Student.find() để lấy tất cả học sinh từ database
    const students = await Student.find();
    // Trả về danh sách học sinh dưới dạng JSON
    res.json(students);
  } catch (err) {
    // Xử lý lỗi và trả về status 500 (Internal Server Error)
    res.status(500).json({ error: err.message });
  }
});

// Endpoint POST để thêm học sinh mới
app.post('/api/students', async (req, res) => {
  try {
    // Tạo document mới từ dữ liệu gửi lên (req.body)
    // Student.create() sẽ validate dữ liệu theo schema và lưu vào MongoDB
    const newStudent = await Student.create(req.body);
    // Trả về học sinh vừa tạo với status 201 (Created)
    res.status(201).json(newStudent);
  } catch (err) {
    // Xử lý lỗi validation hoặc lỗi database và trả về status 400 (Bad Request)
    res.status(400).json({ error: err.message });
  }
});

// Endpoint PUT để cập nhật thông tin học sinh theo ID
app.put('/api/students/:id', async (req, res) => {
  try {
    // Tìm và cập nhật học sinh theo ID
    // findByIdAndUpdate nhận 3 tham số:
    // 1. ID cần tìm (từ req.params.id)
    // 2. Dữ liệu cập nhật (từ req.body)
    // 3. Options: { new: true } để trả về document sau khi update
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    
    // Kiểm tra nếu không tìm thấy học sinh với ID này
    if (!updatedStudent) {
      return res.status(404).json({ error: "Không tìm thấy học sinh" });
    }
    
    // Trả về học sinh đã được cập nhật
    res.json(updatedStudent);
  } catch (err) {
    // Xử lý lỗi validation hoặc lỗi database
    res.status(400).json({ error: err.message });
  }
});

// Endpoint DELETE để xóa học sinh theo ID
app.delete('/api/students/:id', async (req, res) => {
  try {
    // Lấy ID từ URL params
    const id = req.params.id;
    
    // Tìm và xóa học sinh theo ID
    // findByIdAndDelete sẽ trả về document đã xóa, hoặc null nếu không tìm thấy
    const deleted = await Student.findByIdAndDelete(id);
    
    // Kiểm tra nếu không tìm thấy học sinh với ID này
    if (!deleted) {
      return res.status(404).json({ error: "Không tìm thấy học sinh" });
    }
    
    // Trả về thông báo xóa thành công và ID của học sinh đã xóa
    res.json({ 
      message: "Đã xóa học sinh thành công", 
      id: deleted._id,
      deletedStudent: deleted
    });
  } catch (err) {
    // Xử lý lỗi (ví dụ: ID không hợp lệ)
    res.status(500).json({ error: err.message });
  }
});

// Endpoint GET cơ bản để kiểm tra server
app.get('/', (req, res) => {
  res.json({ 
    message: 'Server đang chạy!',
    endpoints: {
      getStudents: 'GET /api/students',
      addStudent: 'POST /api/students',
      updateStudent: 'PUT /api/students/:id',
      deleteStudent: 'DELETE /api/students/:id'
    }
  });
});

// ===== KHỞI ĐỘNG SERVER =====
// Server lắng nghe trên PORT đã định nghĩa
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
