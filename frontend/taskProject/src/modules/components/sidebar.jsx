import { useNavigate, useLocation } from 'react-router-dom';
import { FaSignOutAlt, FaRocket, FaHome, FaUsers } from 'react-icons/fa';
import { useAuth } from '../hooks/useAuth';
import '../../App.css'; // Import CSS chung

const Sidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { logout } = useAuth();

    return (
        <aside className="jira-sidebar">
            <div className="sidebar-logo">Task Manager</div>
            <nav style={{ flex: 1 }}>
                <div className={`menu-item ${location.pathname === '/' ? 'active' : ''}`} onClick={() => navigate('/')}>
                    <FaHome /> For you
                </div>
                <div className={`menu-item ${location.pathname.includes('/project') ? 'active' : ''}`} onClick={() => navigate('/project')}>
                    <FaRocket /> Project
                </div>
                <div className={`menu-item ${location.pathname === '/teams' ? 'active' : ''}`} onClick={() => navigate('/teams')}>
                    <FaUsers /> Teams
                </div>
            </nav>
            <button className="btn-logout-sidebar" onClick={logout}>
                <FaSignOutAlt /> Đăng xuất
            </button>
        </aside>
    );
};

export default Sidebar;