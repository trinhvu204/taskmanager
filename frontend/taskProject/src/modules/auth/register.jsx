import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import authApi from '../../api/authApi'; 
import { FaUser, FaEnvelope, FaLock, FaUserPlus, FaExclamationCircle, FaEye, FaEyeSlash } from 'react-icons/fa';
import '../../App.css'; // Import để nhận CSS đẹp từ bước trước

const Register = () => {
    const navigate = useNavigate();
    
    // State lưu dữ liệu form
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    
    const [error, setError] = useState('');
    
    // State ẩn/hiện mật khẩu (riêng cho 2 ô)
    const [showPass, setShowPass] = useState(false);
    const [showConfirmPass, setShowConfirmPass] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError(''); // Xóa lỗi khi người dùng gõ lại
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        
        // 1. Kiểm tra mật khẩu khớp nhau
        if (formData.password !== formData.confirmPassword) {
            setError("Mật khẩu xác nhận không khớp!");
            return;
        }

        // 2. Kiểm tra độ dài mật khẩu (tùy chọn)
        if (formData.password.length < 6) {
            setError("Mật khẩu phải có ít nhất 6 ký tự!");
            return;
        }

        try {
            // Gọi API đăng ký
            const res = await authApi.register(formData);
            
            if (res.data.status) {
                alert("Đăng ký thành công! Vui lòng đăng nhập.");
                navigate('/login');
            } else {
                setError(res.data.message || "Đăng ký thất bại");
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Lỗi server, vui lòng thử lại sau!');
        }
    };

    return (
        // Sử dụng lại class 'login-container' để có nền gradient đẹp giống trang Login
        <div className="login-container">
            <div className="login-card" style={{width: 450}}> {/* Rộng hơn xíu vì nhiều ô hơn */}
                
                <div className="login-header">
                    {/* Icon User cộng thêm */}
                    <div className="logo-circle" style={{background: 'linear-gradient(135deg, #00b09b, #96c93d)', boxShadow: '0 4px 10px rgba(0, 176, 155, 0.3)'}}>
                        <FaUserPlus />
                    </div>
                    <h2>Tạo tài khoản mới</h2>
                    <p>Tham gia cùng chúng tôi để quản lý công việc hiệu quả</p>
                </div>

                <form onSubmit={handleRegister} className="login-form">
                    {error && <div className="error-message"><FaExclamationCircle style={{marginRight: 5}}/> {error}</div>}
                    
                    {/* Ô NHẬP HỌ TÊN */}
                    <div className="input-group">
                        <FaUser className="input-icon" />
                        <input 
                            type="text" 
                            name="name"
                            placeholder="Họ và tên hiển thị" 
                            required 
                            value={formData.name} 
                            onChange={handleChange} 
                        />
                    </div>

                    {/* Ô NHẬP EMAIL */}
                    <div className="input-group">
                        <FaEnvelope className="input-icon" />
                        <input 
                            type="email" 
                            name="email"
                            placeholder="Địa chỉ Email" 
                            required 
                            value={formData.email} 
                            onChange={handleChange} 
                        />
                    </div>
                    
                    {/* Ô NHẬP MẬT KHẨU */}
                    <div className="input-group">
                        <FaLock className="input-icon" />
                        <input 
                            type={showPass ? "text" : "password"} 
                            name="password"
                            placeholder="Mật khẩu" 
                            required 
                            value={formData.password} 
                            onChange={handleChange} 
                        />
                        <span className="toggle-password-icon" onClick={() => setShowPass(!showPass)}>
                            {showPass ? <FaEyeSlash /> : <FaEye />}
                        </span>
                    </div>

                    {/* Ô XÁC NHẬN MẬT KHẨU */}
                    <div className="input-group">
                        <FaLock className="input-icon" />
                        <input 
                            type={showConfirmPass ? "text" : "password"} 
                            name="confirmPassword"
                            placeholder="Nhập lại mật khẩu" 
                            required 
                            value={formData.confirmPassword} 
                            onChange={handleChange} 
                        />
                         <span className="toggle-password-icon" onClick={() => setShowConfirmPass(!showConfirmPass)}>
                            {showConfirmPass ? <FaEyeSlash /> : <FaEye />}
                        </span>
                    </div>

                    <button type="submit" className="btn-login" style={{background: '#00b09b'}}>
                        Đăng Ký Tài Khoản
                    </button>
                </form>
                
                <div className="login-footer">
                    <p>Bạn đã có tài khoản?</p>
                    <Link to="/login" className="btn-register-link" style={{color: '#00b09b'}}>
                        Đăng nhập ngay
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Register;