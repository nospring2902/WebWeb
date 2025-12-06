import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  // State để lưu trữ danh sách học sinh
  const [students, setStudents] = useState([]);
  // State để theo dõi trạng thái loading
  const [loading, setLoading] = useState(true);
  // State để lưu thông báo lỗi nếu có
  const [error, setError] = useState(null);

  // ===== STATE CHO FORM THÊM HỌC SINH =====
  // State để lưu tên học sinh đang nhập
  const [name, setName] = useState("");
  // State để lưu tuổi học sinh đang nhập
  const [age, setAge] = useState("");
  // State để lưu lớp học sinh đang nhập
  const [stuClass, setStuClass] = useState("");
  // State để hiển thị thông báo thành công
  const [successMessage, setSuccessMessage] = useState("");
  
  // ===== STATE CHO CHỨC NĂNG CHỈNH SỬA =====
  // State để lưu ID của học sinh đang được chỉnh sửa (null nếu đang ở chế độ thêm mới)
  const [editingId, setEditingId] = useState(null);
  // State để kiểm tra xem form đang ở chế độ edit hay add
  const [isEditing, setIsEditing] = useState(false);
  
  // ===== STATE CHO CHỨC NĂNG TÌM KIẾM =====
  // State để lưu từ khóa tìm kiếm
  const [searchTerm, setSearchTerm] = useState("");
  
  // ===== STATE CHO CHỨC NĂNG SẮP XẾP =====
  // State để lưu trạng thái sắp xếp (true = A→Z tăng dần, false = Z→A giảm dần)
  const [sortAsc, setSortAsc] = useState(true);

  // Hook useEffect để fetch dữ liệu khi component được mount
  useEffect(() => {
    // Hàm bất đồng bộ để lấy danh sách học sinh từ API
    const fetchStudents = async () => {
      try {
        // Gọi API endpoint để lấy danh sách học sinh
        const response = await axios.get('http://localhost:5000/api/students');
        // Cập nhật state với dữ liệu nhận được
        setStudents(response.data);
        setLoading(false);
      } catch (err) {
        // Xử lý lỗi nếu có
        console.error("Lỗi khi fetch danh sách:", err);
        setError("Không thể kết nối đến server. Vui lòng kiểm tra backend đã chạy chưa.");
        setLoading(false);
      }
    };

    // Gọi hàm fetch dữ liệu
    fetchStudents();
  }, []); // Mảng dependency rỗng - chỉ chạy một lần khi component mount

  // ===== HÀM XỬ LÝ THÊM HỌC SINH =====
  /**
   * Hàm xử lý khi submit form thêm học sinh mới
   * @param {Event} e - Event object từ form submit
   */
  const handleAddStudent = (e) => {
    // Ngăn chặn hành vi mặc định của form (reload trang)
    e.preventDefault();
    
    // Tạo object học sinh mới từ dữ liệu form
    const newStudent = { 
      name, 
      age: Number(age), // Chuyển đổi age sang kiểu Number
      class: stuClass 
    };

    // Gửi request POST đến API để thêm học sinh
    axios.post('http://localhost:5000/api/students', newStudent)
      .then(response => {
        console.log("Đã thêm học sinh:", response.data);
        
        // Cập nhật danh sách học sinh bằng cách thêm học sinh mới vào cuối mảng
        setStudents(prevStudents => [...prevStudents, response.data]);
        
        // Xóa trắng form sau khi thêm thành công
        setName("");
        setAge("");
        setStuClass("");
        
        // Hiển thị thông báo thành công
        setSuccessMessage("Thêm học sinh thành công!");
        
        // Tự động ẩn thông báo sau 3 giây
        setTimeout(() => {
          setSuccessMessage("");
        }, 3000);
      })
      .catch(err => {
        // Xử lý lỗi khi thêm học sinh
        console.error("Lỗi khi thêm học sinh:", err);
        alert("Lỗi: " + (err.response?.data?.error || "Không thể thêm học sinh"));
      });
  };

  // ===== HÀM XỬ LÝ CHỈNH SỬA HỌC SINH =====
  /**
   * Hàm xử lý khi click nút "Sửa" - chuyển form sang chế độ edit
   * @param {Object} student - Đối tượng học sinh cần chỉnh sửa
   */
  const handleEditClick = (student) => {
    // Điền thông tin học sinh vào form
    setName(student.name);
    setAge(student.age.toString());
    setStuClass(student.class);
    
    // Lưu ID của học sinh đang được chỉnh sửa
    setEditingId(student._id);
    
    // Chuyển sang chế độ edit
    setIsEditing(true);
    
    // Scroll lên đầu trang để thấy form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /**
   * Hàm xử lý khi submit form cập nhật học sinh
   * @param {Event} e - Event object từ form submit
   */
  const handleUpdateStudent = (e) => {
    // Ngăn chặn hành vi mặc định của form (reload trang)
    e.preventDefault();
    
    // Tạo object với dữ liệu cập nhật
    const updatedData = {
      name,
      age: Number(age),
      class: stuClass
    };

    // Gửi request PUT đến API để cập nhật học sinh
    axios.put(`http://localhost:5000/api/students/${editingId}`, updatedData)
      .then(response => {
        console.log("Đã cập nhật học sinh:", response.data);
        
        // Cập nhật danh sách học sinh trong state
        // Tìm và thay thế học sinh đã được cập nhật
        setStudents(prevStudents => 
          prevStudents.map(student => 
            student._id === editingId ? response.data : student
          )
        );
        
        // Reset form về chế độ thêm mới
        setName("");
        setAge("");
        setStuClass("");
        setEditingId(null);
        setIsEditing(false);
        
        // Hiển thị thông báo thành công
        setSuccessMessage("Cập nhật học sinh thành công!");
        
        // Tự động ẩn thông báo sau 3 giây
        setTimeout(() => {
          setSuccessMessage("");
        }, 3000);
      })
      .catch(err => {
        // Xử lý lỗi khi cập nhật học sinh
        console.error("Lỗi khi cập nhật học sinh:", err);
        alert("Lỗi: " + (err.response?.data?.error || "Không thể cập nhật học sinh"));
      });
  };

  /**
   * Hàm hủy chỉnh sửa và quay về chế độ thêm mới
   */
  const handleCancelEdit = () => {
    // Xóa dữ liệu trong form
    setName("");
    setAge("");
    setStuClass("");
    
    // Reset về chế độ thêm mới
    setEditingId(null);
    setIsEditing(false);
  };

  /**
   * Hàm xóa học sinh
   * @param {string} id - ID của học sinh cần xóa
   */
  const handleDelete = (id) => {
    // Hiển thị hộp thoại xác nhận để tránh xóa nhầm
    if (!window.confirm("Bạn có chắc chắn muốn xóa học sinh này không?")) {
      return; // Nếu người dùng chọn Cancel, dừng hàm
    }
    
    // Gửi yêu cầu DELETE đến API
    axios.delete(`http://localhost:5000/api/students/${id}`)
      .then(res => {
        // Log thông báo thành công từ server
        console.log(res.data.message);
        
        // Cập nhật state: loại bỏ học sinh đã xóa khỏi mảng
        // Sử dụng filter để giữ lại các học sinh có ID khác ID đã xóa
        setStudents(prevList => prevList.filter(s => s._id !== id));
        
        // Hiển thị thông báo thành công
        setSuccessMessage("Đã xóa học sinh thành công!");
        
        // Tự động ẩn thông báo sau 3 giây
        setTimeout(() => {
          setSuccessMessage("");
        }, 3000);
      })
      .catch(err => {
        // Xử lý lỗi khi xóa học sinh
        console.error("Lỗi khi xóa học sinh:", err);
        alert("Lỗi: " + (err.response?.data?.error || "Không thể xóa học sinh"));
      });
  };

  // ===== LOGIC LỌC DANH SÁCH THEO TÌM KIẾM =====
  // Lọc danh sách học sinh dựa trên từ khóa tìm kiếm
  // So sánh không phân biệt hoa thường bằng toLowerCase()
  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ===== LOGIC SẮP XẾP DANH SÁCH =====
  // Sắp xếp danh sách học sinh theo tên (A→Z hoặc Z→A)
  // Sao chép mảng trước khi sort để không thay đổi mảng gốc (immutability)
  const sortedStudents = [...filteredStudents].sort((a, b) => {
    // Chuyển tên về chữ thường để so sánh không phân biệt hoa thường
    const nameA = a.name.toLowerCase();
    const nameB = b.name.toLowerCase();
    
    // So sánh và trả về thứ tự tùy theo sortAsc
    if (nameA < nameB) return sortAsc ? -1 : 1;  // Nếu sortAsc=true: A trước B, ngược lại: B trước A
    if (nameA > nameB) return sortAsc ? 1 : -1;   // Nếu sortAsc=true: B sau A, ngược lại: A sau B
    return 0;  // Nếu bằng nhau, giữ nguyên thứ tự
  });

  // Hiển thị loading trong khi đang fetch dữ liệu
  if (loading) {
    return <div className="container"><p>Đang tải dữ liệu...</p></div>;
  }

  // Hiển thị lỗi nếu có
  if (error) {
    return <div className="container"><p className="error">{error}</p></div>;
  }

  return (
    <div className="container">
      <h1>Quản Lý Học Sinh</h1>
      
      {/* ===== FORM THÊM/SỬA HỌC SINH ===== */}
      <div className="form-container">
        <h2>{isEditing ? "Chỉnh Sửa Học Sinh" : "Thêm Học Sinh Mới"}</h2>
        
        {/* Hiển thị thông báo thành công nếu có */}
        {successMessage && (
          <div className="success-message">{successMessage}</div>
        )}
        
        {/* Form nhập thông tin học sinh - xử lý cả thêm và sửa */}
        <form onSubmit={isEditing ? handleUpdateStudent : handleAddStudent} className="add-student-form">
          <div className="form-group">
            <label htmlFor="name">Họ và Tên</label>
            <input 
              type="text" 
              id="name"
              placeholder="Nhập họ và tên đầy đủ" 
              value={name} 
              onChange={e => setName(e.target.value)} 
              required 
            />
          </div>

          <div className="form-group">
            <label htmlFor="age">Tuổi</label>
            <input 
              type="number" 
              id="age"
              placeholder="Nhập tuổi" 
              value={age} 
              onChange={e => setAge(e.target.value)} 
              min="1"
              max="100"
              required 
            />
          </div>

          <div className="form-group">
            <label htmlFor="class">Lớp</label>
            <input 
              type="text" 
              id="class"
              placeholder="VD: CNTT K15, KTMT K16..." 
              value={stuClass} 
              onChange={e => setStuClass(e.target.value)} 
              required 
            />
          </div>

          {/* Hiển thị button khác nhau tùy theo chế độ */}
          <div className="form-buttons">
            <button type="submit" className="btn-submit">
              {isEditing ? "Cập Nhật" : "Thêm Học Sinh"}
            </button>
            
            {/* Hiển thị nút Hủy khi đang ở chế độ edit */}
            {isEditing && (
              <button type="button" onClick={handleCancelEdit} className="btn-cancel">
                Hủy
              </button>
            )}
          </div>
        </form>
      </div>

      {/* ===== DANH SÁCH HỌC SINH ===== */}
      <div className="list-container">
        <h2>Danh Sách Học Sinh</h2>
        
        {/* ===== Ô TÌM KIẾM ===== */}
        <div className="search-container">
          <input 
            type="text" 
            className="search-input"
            placeholder="Tìm kiếm theo tên học sinh..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button 
              className="clear-search-btn"
              onClick={() => setSearchTerm("")}
              title="Xóa tìm kiếm"
            >
              ✕
            </button>
          )}
        </div>
        
        {/* ===== NÚT SẮP XẾP ===== */}
        <div className="sort-container">
          <button 
            className="sort-btn"
            onClick={() => setSortAsc(prev => !prev)}
            title="Click để thay đổi thứ tự sắp xếp"
          >
            <span className="sort-icon">{sortAsc ? '↑' : '↓'}</span>
            <span>Sắp xếp theo tên: {sortAsc ? 'A → Z' : 'Z → A'}</span>
          </button>
        </div>
        
        {/* Kiểm tra nếu danh sách rỗng */}
        {students.length === 0 ? (
          <p className="empty-message">
            Chưa có học sinh nào trong danh sách.<br/>
            <small>Hãy thêm học sinh đầu tiên!</small>
          </p>
        ) : (
          <>
            <div style={{marginBottom: '15px', color: '#666', fontSize: '0.95rem'}}>
              {searchTerm ? (
                <>
                  Tìm thấy: <strong style={{color: '#667eea'}}>{sortedStudents.length}</strong> / {students.length} học sinh
                  {sortedStudents.length === 0 && (
                    <span style={{color: '#ff6b6b', marginLeft: '10px'}}>
                      (Không tìm thấy kết quả phù hợp)
                    </span>
                  )}
                </>
              ) : (
                <>
                  Tổng số: <strong style={{color: '#667eea'}}>{students.length}</strong> học sinh
                  <span style={{marginLeft: '10px', color: '#999', fontSize: '0.9rem'}}>
                    (Đang sắp xếp: {sortAsc ? 'A → Z' : 'Z → A'})
                  </span>
                </>
              )}
            </div>
            {/* Hiển thị bảng danh sách học sinh */}
            {sortedStudents.length > 0 ? (
              <table className="student-table">
                <thead>
                  <tr>
                    <th>STT</th>
                    <th>Họ và Tên</th>
                    <th>Tuổi</th>
                    <th>Lớp</th>
                    <th>Thao Tác</th>
                  </tr>
                </thead>
                <tbody>
                  {/* Duyệt qua mảng sortedStudents (sau khi đã lọc và sắp xếp) và hiển thị từng học sinh */}
                  {sortedStudents.map((student, index) => (
                    <tr key={student._id}>
                      <td>{index + 1}</td>
                      <td>{student.name}</td>
                      <td>{student.age}</td>
                      <td>{student.class}</td>
                      <td>
                        <button 
                          onClick={() => handleEditClick(student)}
                          className="btn-edit"
                        >
                          Sửa
                        </button>
                        <button 
                          onClick={() => handleDelete(student._id)}
                          className="btn-delete"
                        >
                          Xóa
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="empty-message">
                Không tìm thấy học sinh nào có tên chứa "{searchTerm}"<br/>
                <small>Thử tìm kiếm với từ khóa khác!</small>
              </p>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default App
