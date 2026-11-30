import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import MainLayout from "./components/MainLayout";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Board from "./pages/Board/Board";
import Stats from "./pages/Stats/Stats";
import GroupList from "./pages/group/GroupList";

const router = createBrowserRouter([
    {
        path: "/login",
        element: <Login />,
    },
    {
        path: "/register",
        element: <Register />,
    },
    {
        element: <ProtectedRoute />,
        children: [
            {
                element: <MainLayout />,
                children: [
                    {
                        path: "/",
                        element: <Navigate to="/board" replace />,
                    },
                    {
                        path: "/board",
                        element: <Board />,
                    },
                    {
                        path: "/dashboard",
                        element: <Stats />,
                    },
                    {
                        path: "/groups",
                        element: <GroupList />,
                    },
                ]
            }
        ],
    },
    {
        path: "*",
        element: <Navigate to="/" replace />,
    },
]);

function App() {
    console.log("App.jsx: Rendering");
    return (
        <AuthProvider>
            <RouterProvider router={router} />
            <Toaster position="top-right" />
        </AuthProvider>
    );
}

export default App;
