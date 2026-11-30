import { Link, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { Nav, Button } from 'react-bootstrap';

const Sidebar = () => {
    const { user, logout } = useContext(AuthContext);
    const location = useLocation();

    const menuItems = [
        { name: "My Board", path: "/board", icon: "bi bi-kanban" },
        { name: "Dashboard", path: "/dashboard", icon: "bi bi-graph-up" },
        { name: "Groups", path: "/groups", icon: "bi bi-people" },
    ];

    return (
        <div className="d-flex flex-column bg-dark text-white p-3 vh-100 sticky-top" style={{ width: '260px', minWidth: '260px' }}>
            {/* Brand */}
            <div className="d-flex align-items-center mb-5 mt-2 px-2">
                <div className="bg-primary text-white rounded p-2 me-3 fw-bold d-flex align-items-center justify-content-center shadow-sm" style={{ width: '40px', height: '40px' }}>
                    TM
                </div>
                <div>
                    <h5 className="m-0 fw-bold">TaskManager</h5>
                </div>
            </div>

            {/* Navigation */}
            <Nav className="flex-column flex-grow-1 gap-2">
                <div className="text-uppercase text-secondary fw-bold mb-2 ps-3 small">Menu</div>
                {menuItems.map((item) => {
                    const isActive = location.pathname.startsWith(item.path);
                    return (
                        <Nav.Link
                            as={Link}
                            key={item.path}
                            to={item.path}
                            className={`d-flex align-items-center px-3 py-2 rounded ${isActive ? 'bg-primary text-white' : 'text-secondary hover-text-white'}`}
                        >
                            {/* Using simple emoji icons if bootstrap icons not loaded, or assuming class names if loaded. 
                        Safe fallback to emojis for now since user didn't install BI explicitly */}
                            <span className="me-3 fs-5">{item.icon.includes('kanban') ? '📊' : item.icon.includes('graph') ? '📈' : '👥'}</span>
                            <span className="fw-medium">{item.name}</span>
                        </Nav.Link>
                    );
                })}
            </Nav>

            {/* User Profile */}
            <div className="mt-auto pt-3 border-top border-secondary">
                <div className="d-flex align-items-center mb-3 px-2">
                    <div className="bg-gradient bg-primary rounded-circle d-flex align-items-center justify-content-center fw-bold me-3 text-white flex-shrink-0" style={{ width: '40px', height: '40px' }}>
                        {user?.name?.charAt(0).toUpperCase() || "U"}
                    </div>
                    <div className="overflow-hidden">
                        <div className="fw-bold text-truncate">{user?.name}</div>
                        <small className="text-secondary text-truncate d-block">{user?.email}</small>
                    </div>
                </div>
                <Button variant="outline-danger" className="w-100 d-flex align-items-center justify-content-center btn-sm py-2" onClick={logout}>
                    <span className="me-2">🚪</span> Log Out
                </Button>
            </div>
        </div>
    );
};

export default Sidebar;
