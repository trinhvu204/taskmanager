import { createContext, useState, useEffect, useContext } from 'react';

// 1. Tạo Context
export const AuthContext = createContext(null);

// 2. Component Provider (Chỉ export cái này)
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        // Kiểm tra an toàn để tránh lỗi "undefined"
        if (storedUser && storedUser !== "undefined" && storedUser !== "") {
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                console.error("Lỗi dữ liệu user:", e);
                localStorage.removeItem('user');
            }
        }
        setLoading(false); // Quan trọng nhất: Phải tắt loading trang mới hiện
    }, []);

    const login = (userData, token) => {
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        if (token) localStorage.setItem('token', token);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

// 3. Hook sử dụng (Cần thiết cho các file khác)
export const useAuth = () => {
    return useContext(AuthContext);
};