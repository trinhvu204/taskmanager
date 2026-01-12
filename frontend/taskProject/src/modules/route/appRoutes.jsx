import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../auth/login.jsx';
import Register from '../auth/register.jsx'; // Import trang đăng ký
import UserProfile from '../user/UserProfile.jsx'; // Import trang profile
import TaskBoard from '../task/taskBoard.jsx';
import { useAuth } from '../hooks/useAuth';

const ProtectedRoute = ({ children }) => {
    const { user } = useAuth();
    if (!user) return <Navigate to="/login" />;
    return children;
};

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<ProtectedRoute><TaskBoard /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
    );
};
export default AppRoutes;