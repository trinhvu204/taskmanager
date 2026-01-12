import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom'

// 👇 1. Import AuthProvider (Bạn kiểm tra xem file trong thư mục contexts tên là gì nhé)
// Thường là AuthContext.jsx hoặc AuthProvider.jsx
import { AuthProvider } from './modules/contexts/authContext' 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      {/* 👇 2. Bọc AuthProvider vào bên trong BrowserRouter */}
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
)