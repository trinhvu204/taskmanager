import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const ProtectedRoute = () => {
    const { user, loading } = useAuth();

    if (loading) return null; // Không hiện gì cả hoặc hiện Loading nhẹ

    // Nếu có user thì cho vào MainLayout, không thì ép về Login
    return user ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;