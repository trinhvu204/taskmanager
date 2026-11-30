import { useContext } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import Board from "../Board/Board";

const Dashboard = () => {
    const { user, logout } = useContext(AuthContext);

    return (
        <div className="flex flex-col h-screen bg-gray-50">
            <header className="bg-white shadow px-8 py-4 flex justify-between items-center z-10">
                <h1 className="text-xl font-bold text-indigo-600">TaskManager</h1>
                <div className="flex items-center gap-4">
                    <span className="font-medium text-gray-700">Hello, {user?.name}</span>
                    <button
                        onClick={logout}
                        className="text-sm text-red-600 hover:text-red-800 font-medium"
                    >
                        Logout
                    </button>
                </div>
            </header>

            <main className="flex-1 overflow-auto">
                <Board />
            </main>
        </div>
    );
};

export default Dashboard;
