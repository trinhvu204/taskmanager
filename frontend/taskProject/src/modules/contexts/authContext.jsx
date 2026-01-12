import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    // Sử dụng logic kiểm tra an toàn ngay khi khởi tạo State
    const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user');
    // Kiểm tra kỹ: không null, không phải chuỗi "undefined" và không trống
    if (storedUser && storedUser !== "undefined" && storedUser !== "") {
        try {
            return JSON.parse(storedUser);
        } catch (e) {
            return null;
        }
    }
    return null;
});

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Kiểm tra lại một lần nữa khi component mount
        const storedUser = localStorage.getItem('user');
        if (storedUser && storedUser !== "undefined") {
            try {
                setUser(JSON.parse(storedUser));
            } catch (error) {
                console.error("Lỗi parse user từ localStorage:", error);
                localStorage.removeItem('user'); // Xóa dữ liệu lỗi nếu có
            }
        }
        setLoading(false);
    }, []);

    // ... (các hàm login, logout giữ nguyên)

    // --- SỬA Ở ĐÂY: Thêm tham số token và lưu token thật ---
    const login = (userData, token) => {
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        
        // QUAN TRỌNG: Lưu token thật được truyền vào, KHÔNG lưu fake-token nữa
        if (token) {
            localStorage.setItem('token', token);
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {/* Chỉ render con khi đã load xong user để tránh lỗi redirect */}
            {!loading && children} 
        </AuthContext.Provider>
    );
    
};