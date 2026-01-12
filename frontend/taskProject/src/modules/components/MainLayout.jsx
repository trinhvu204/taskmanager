import { Outlet } from 'react-router-dom';
import Sidebar from './sidebar'; // Import từ file có sẵn của bạn
import Navbar from './navbar';   // Import từ file có sẵn của bạn
import '../../App.css';

const MainLayout = () => {
    return (
        <div className="jira-container">
            <Sidebar />

            <main className="jira-main">
                <Navbar />
                
                {/* Thêm div container cho nội dung trang */}
                <div className="content-area">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};
export default MainLayout;