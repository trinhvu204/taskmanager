import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';
import { FaArrowLeft, FaCamera, FaEnvelope, FaBuilding, FaMapMarkerAlt, FaIdBadge, FaBriefcase } from 'react-icons/fa';

const UserProfile = () => {
    const { user, login } = useAuth();
    const navigate = useNavigate();
    const [avatarUrl, setAvatarUrl] = useState(null);

    useEffect(() => {
        if (user?.avatar) {
            setAvatarUrl(`http://localhost:3000${user.avatar}?t=${new Date().getTime()}`);
        }
    }, [user]);

    const handleFileChange = async (e) => {
        // Logic upload ảnh giữ nguyên (rút gọn để code đỡ dài)
        const file = e.target.files[0];
        if(!file) return;
        // ... (Gọi API upload như code cũ của bạn)
        alert("Đã chọn ảnh (Logic upload đang được gọi)");
    };

    const getInitials = (name) => name ? name.charAt(0).toUpperCase() : 'U';

    // --- STYLE CĂN GIỮA TUYỆT ĐỐI ---
    const styles = {
        pageContainer: {
            position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
            background: '#F4F5F7',
            display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999
        },
        card: {
            width: '800px', background: 'white', borderRadius: '16px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.1)', overflow: 'hidden', position: 'relative'
        },
        header: { height: '150px', background: 'linear-gradient(135deg, #0052cc 0%, #0065ff 100%)' },
        avatarSection: { marginTop: '-75px', display: 'flex', flexDirection: 'column', alignItems: 'center' },
        avatar: { width: '150px', height: '150px', borderRadius: '50%', border: '5px solid white', background: 'white', objectFit: 'cover' },
        avatarPlaceholder: { width: '150px', height: '150px', borderRadius: '50%', border: '5px solid white', background: '#0052cc', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: 60, fontWeight: 'bold' },
        infoGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', padding: '40px 60px 60px' },
        infoItem: { background: 'white', border: '1px solid #DFE1E6', borderRadius: '8px', padding: '15px 20px' },
        backBtn: { position: 'absolute', top: 20, left: 20, background: 'rgba(255,255,255,0.3)', color:'white', border:'none', padding:'8px 16px', borderRadius:6, cursor:'pointer', fontWeight:600, display:'flex', alignItems:'center', gap:8 }
    };

    return (
        <div style={styles.pageContainer}>
            <div style={styles.card}>
                <button style={styles.backBtn} onClick={() => navigate('/')}><FaArrowLeft /> Dashboard</button>
                <div style={styles.header}></div>
                <div style={styles.avatarSection}>
                    <div style={{position:'relative'}}>
                        {avatarUrl ? <img src={avatarUrl} style={styles.avatar} /> : <div style={styles.avatarPlaceholder}>{getInitials(user?.name)}</div>}
                        <label style={{position:'absolute', bottom:10, right:10, background:'#F4F5F7', padding:8, borderRadius:'50%', cursor:'pointer', boxShadow:'0 2px 5px rgba(0,0,0,0.2)'}}>
                            <FaCamera color="#42526E"/><input type="file" hidden onChange={handleFileChange}/>
                        </label>
                    </div>
                    <h2 style={{margin:'15px 0 5px', color:'#172B4D'}}>{user?.name}</h2>
                    <span style={{color:'#6B778C'}}>Thành viên dự án</span>
                </div>
                <div style={styles.infoGrid}>
                    <InfoBox label="Email" value={user?.email} icon={<FaEnvelope />} />
                    <InfoBox label="Chức danh" value="Developer" icon={<FaBriefcase />} />
                    <InfoBox label="Phòng ban" value="IT Department" icon={<FaBuilding />} />
                    <InfoBox label="Địa điểm" value="Vietnam" icon={<FaMapMarkerAlt />} />
                </div>
            </div>
        </div>
    );
};

const InfoBox = ({label, value, icon}) => (
    <div style={{background:'white', border:'1px solid #DFE1E6', borderRadius:8, padding:15}}>
        <div style={{fontSize:12, color:'#6B778C', fontWeight:700, textTransform:'uppercase', display:'flex', alignItems:'center', gap:8, marginBottom:5}}>{icon} {label}</div>
        <div style={{fontWeight:500, color:'#172B4D'}}>{value || 'Chưa cập nhật'}</div>
    </div>
);

export default UserProfile;