import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import authApi from '../../api/authApi';
import { useAuth } from '../hooks/useAuth';
import { FaUser, FaLock, FaTasks, FaExclamationCircle, FaEye, FaEyeSlash } from 'react-icons/fa';
import '../../App.css'; // Import CSS

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
    e.preventDefault();
    try {
        const res = await authApi.login({ email, password });
        
        // Kiểm tra dữ liệu trả về từ server
        if (res.data.success || res.data.status) {
            const userData = res.data.user || res.data.data.user;
            const token = res.data.token || res.data.data.token;

            // 1. Lưu vào Context & LocalStorage
            login(userData, token); 
            
            // 2. Chuyển trang ngay lập tức
            navigate('/project'); 
        }
    } catch (err) {
        setError('Thông tin đăng nhập không chính xác');
    }
};

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <div className="logo-circle"><FaTasks /></div>
                    <h2>Chào mừng trở lại!</h2>
                    <p>Đăng nhập để tiếp tục quản lý dự án</p>
                </div>

                <form onSubmit={handleLogin} className="login-form">
                    {error && <div className="error-message"><FaExclamationCircle style={{marginRight: 5}}/> {error}</div>}
                    
                    <div className="input-group">
                        <FaUser className="input-icon" />
                        <input type="email" placeholder="Email của bạn" required value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    
                    <div className="input-group">
                        <FaLock className="input-icon" />
                        <input 
                            type={showPassword ? "text" : "password"} 
                            placeholder="Mật khẩu" required 
                            value={password} onChange={(e) => setPassword(e.target.value)} 
                        />
                        <span className="toggle-password-icon" onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </span>
                    </div>

                    <div className="form-options">
                        <label className="remember-me"><input type="checkbox" /> <span>Ghi nhớ tôi</span></label>
                        <Link to="/forgot-password" className="forgot-link">Quên mật khẩu?</Link>
                    </div>

                    <button type="submit" className="btn-login">Đăng Nhập</button>
                </form>
                
                <div className="login-footer">
                    <p>Bạn chưa có tài khoản?</p>
                    <Link to="/register" className="btn-register-link">Đăng ký tài khoản mới</Link>
                </div>
            </div>
        </div>
    );
};

export default Login;