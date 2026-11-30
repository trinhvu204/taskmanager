import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import { Container } from 'react-bootstrap';

const MainLayout = () => {
    return (
        <div className="d-flex vh-100 overflow-hidden bg-light">
            <Sidebar />
            <div className="d-flex flex-column flex-grow-1 overflow-hidden">
                {/* Optional Header could go here */}
                <div className="flex-grow-1 overflow-auto p-4">
                    <Container fluid className="h-100 d-flex flex-column">
                        <Outlet />
                    </Container>
                </div>
            </div>
        </div>
    );
};

export default MainLayout;
