// Import thư viện mongoose để tương tác với MongoDB
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Định nghĩa schema (cấu trúc dữ liệu) cho Student
const studentSchema = new Schema({
  // Trường name: kiểu String, bắt buộc phải có
  name: { 
    type: String, 
    required: true 
  },
  // Trường age: kiểu Number, bắt buộc phải có
  age: { 
    type: Number, 
    required: true 
  },
  // Trường class: kiểu String, bắt buộc phải có
  class: { 
    type: String, 
    required: true 
  }
}, { 
  // Chỉ định tên collection trong MongoDB là 'students'
  collection: 'students' 
});

// Export model Student để sử dụng trong các file khác
// Model này cho phép thực hiện các thao tác CRUD trên collection students
module.exports = mongoose.model('Student', studentSchema);
