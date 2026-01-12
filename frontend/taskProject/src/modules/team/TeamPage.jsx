import { useEffect, useState } from 'react';

const TeamPage = () => {
    // Dữ liệu giả lập (thay thế bằng API call nếu có)
    const members = [
        { id: 1, name: 'Trần Thị Kim Nghi', email: '8524_kimnghi@gmail.com', avatar: null, color: '#FF991F' },
        { id: 2, name: 'Trung Kien', email: 'trungkien@gmail.com', avatar: null, color: '#00875A' },
        { id: 3, name: 'TrinhNgocVu', email: 'trinhvu@gmail.com', avatar: null, color: '#DE350B' },
    ];

    return (
        <div style={{ padding: '40px', maxWidth: 1200, margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
                <h2 style={{ fontSize: 24, color: '#172B4D' }}>
                    Những người bạn làm việc cùng 
                    <button style={{ marginLeft: 15, fontSize: 14, padding: '6px 12px', background: '#F4F5F7', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Thêm người</button>
                </h2>
            </div>

            {/* Grid Layout */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 30 }}>
                {members.map(mem => (
                    <div key={mem.id} style={{ 
                        border: '1px solid #EBECF0', borderRadius: 8, padding: 30, 
                        display: 'flex', flexDirection: 'column', alignItems: 'center',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.05)', background: 'white',
                        cursor: 'pointer', transition: 'box-shadow 0.2s'
                    }}
                    onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)'}
                    onMouseLeave={e => e.currentTarget.style.boxShadow = '0 1px 2px rgba(0,0,0,0.05)'}
                    >
                        {/* Avatar Lớn */}
                        <div style={{ width: 96, height: 96, borderRadius: '50%', background: mem.color, color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: 36, fontWeight: 'bold', marginBottom: 20 }}>
                            {mem.name.charAt(0)}
                        </div>
                        <div style={{ fontSize: 18, fontWeight: 600, color: '#172B4D', marginBottom: 5 }}>{mem.name}</div>
                        <div style={{ fontSize: 14, color: '#6B778C' }}>{mem.email}</div>
                    </div>
                ))}
            </div>

            {/* Footer Banner giống ảnh */}
            <div style={{ marginTop: 60, background: '#F4F5F7', padding: 30, borderRadius: 8, display: 'flex', gap: 30, alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                    <h3 style={{ marginBottom: 10 }}>Mở rộng công việc của nhóm bạn</h3>
                    <p style={{ color: '#6B778C', lineHeight: 1.5, marginBottom: 20 }}>Tìm hiểu về đội ngũ, công việc của họ và cách mọi người có thể nhận trợ giúp...</p>
                    <button style={{ background: '#0052cc', color: 'white', padding: '8px 16px', border: 'none', borderRadius: 4, fontWeight: 500 }}>Tạo nhóm</button>
                </div>
                {/* Giả lập hình minh họa */}
                <div style={{ width: 200, height: 120, background: '#EBECF0', borderRadius: 4 }}></div>
            </div>
        </div>
    );
};

export default TeamPage;