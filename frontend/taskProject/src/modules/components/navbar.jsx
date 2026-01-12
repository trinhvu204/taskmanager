import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaBell, FaUser, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../hooks/useAuth';
import '../../App.css';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [showUserMenu, setShowUserMenu] = useState(false);
    const menuRef = useRef(null);

    const getInitials = (name) => name ? name.charAt(0).toUpperCase() : 'U';

    // Đóng menu khi click ra ngoài
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) setShowUserMenu(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Tự động đổi tên tiêu đề dựa theo trang đang đứng
    const getPageTitle = () => {
        if (location.pathname === '/') return 'Home';
        if (location.pathname.includes('project')) return 'Software Project';
        if (location.pathname.includes('teams')) return 'Teams';
        return 'App';
    };

    return (
        <header className="main-header">
            <div style={{ fontSize: 14, color: '#6B778C' }}>
                App / <span style={{ color: '#172B4D', fontWeight: 500 }}>{getPageTitle()}</span>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                <FaBell size={20} color="#6B778C" style={{ cursor: 'pointer' }} />
                
                <div className="user-info-trigger" 
                        onClick={() => setShowUserMenu(!showUserMenu)} 
                        ref={menuRef}
                        style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', position: 'relative' }}
                >
                    <span style={{ fontWeight: 500, fontSize: 14 }}>{user?.name}</span>
                    <div style={{
                        width: 32, height: 32, borderRadius: '50%', 
                        background: '#0052cc', color: 'white', 
                        display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 600
                    }}>
                        {getInitials(user?.name)}
                    </div>

                    {showUserMenu && (
                        <div className="atlassian-dropdown">
                            <div style={{padding: '10px 15px', borderBottom: '1px solid #DFE1E6'}}>
                                <div style={{fontWeight: 600, fontSize: 14}}>{user?.name}</div>
                                <div style={{fontSize: 12, color: '#6B778C'}}>{user?.email}</div>
                            </div>
                            <div className="dropdown-item" onClick={() => navigate('/profile')}>
                                <FaUser /> Hồ sơ cá nhân
                            </div>
                            <div className="dropdown-item" onClick={logout} style={{color: '#DE350B'}}>
                                <FaSignOutAlt /> Đăng xuất
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Navbar;