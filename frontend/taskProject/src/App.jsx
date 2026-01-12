import { Routes, Route } from 'react-router-dom';
import LoginPage from './modules/auth/login';
import RegisterPage from './modules/auth/register';
import TaskBoard from './modules/task/taskBoard';
import UserProfile from './modules/user/UserProfile';
import TeamPage from './modules/team/TeamPage';
import HomePage from './modules/home/HomePage';
import ProtectedRoute from './modules/route/ProtectedRoute.jsx';
import MainLayout from './modules/components/MainLayout';

// 👇 1. IMPORT CÁI NÀY VÀO (Lấy từ file .jsx bạn vừa sửa)
import { AuthProvider } from './modules/hooks/useAuth'; 

function App() {
  return (
    // 👇 2. BỌC TOÀN BỘ ROUTES BẰNG THẺ NÀY
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Các trang cần đăng nhập */}
        <Route element={<ProtectedRoute />}>
           <Route element={<MainLayout />}>
               <Route path="/" element={<HomePage />} />
               <Route path="/project" element={<TaskBoard />} />
               <Route path="/teams" element={<TeamPage />} />
           </Route>
           
           <Route path="/profile" element={<UserProfile />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;