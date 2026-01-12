import { useNavigate } from 'react-router-dom';

const HomePage = () => {
    const navigate = useNavigate();

    return (
        <div style={{ padding: '40px', maxWidth: 1000, margin: '0 auto' }}>
            <h1 style={{ fontSize: 28, color: '#172B4D', marginBottom: 30 }}>For you</h1>

            <div style={{ display: 'flex', gap: 40 }}>
                {/* Cột trái: Recent Projects */}
                <div style={{ flex: 2 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
                        <h3 style={{ fontSize: 16, color: '#172B4D' }}>Recent Projects</h3>
                        <span style={{ fontSize: 14, color: '#0052cc', cursor: 'pointer' }}>View all projects</span>
                    </div>

                    {/* Project Card */}
                    <div 
                        onClick={() => navigate('/project')}
                        style={{ 
                            border: '1px solid #DFE1E6', borderRadius: 4, padding: 15, 
                            display: 'flex', gap: 15, cursor: 'pointer', background: 'white',
                            transition: 'background 0.2s'
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = '#F4F5F7'}
                        onMouseLeave={e => e.currentTarget.style.background = 'white'}
                    >
                        <div style={{ width: 48, height: 48, background: '#6554C0', borderRadius: 4 }}></div>
                        <div>
                            <div style={{ fontWeight: 600, color: '#172B4D', fontSize: 16 }}>Software Project</div>
                            <div style={{ fontSize: 13, color: '#6B778C' }}>Team-managed software</div>
                            <div style={{ fontSize: 12, marginTop: 5, color: '#172B4D' }}>
                                <b>1 board</b> • My open issues: 0
                            </div>
                        </div>
                    </div>
                </div>

                {/* Cột phải: Banner quảng cáo */}
                <div style={{ flex: 1, background: 'white', border: '1px solid #DFE1E6', borderRadius: 4, padding: 20, textAlign: 'center', height: 'fit-content' }}>
                    <div style={{ height: 100, background: '#EAE6FF', marginBottom: 15, borderRadius: 4 }}></div>
                    <h3 style={{ marginBottom: 10 }}>Confluence</h3>
                    <p style={{ fontSize: 13, color: '#6B778C', marginBottom: 15 }}>Get everyone on the same page. Create a centralized space...</p>
                    <button style={{ border: '1px solid #DFE1E6', background: 'white', padding: '6px 12px', borderRadius: 4, fontWeight: 600 }}>Try it now</button>
                </div>
            </div>

            {/* Phần Worked On / Assigned to me */}
            <div style={{ marginTop: 40 }}>
                <div style={{ borderBottom: '2px solid #DFE1E6', display: 'flex', gap: 20, marginBottom: 20 }}>
                    <div style={{ paddingBottom: 10, borderBottom: '2px solid #0052cc', color: '#0052cc', fontWeight: 600, marginBottom: -2 }}>Worked on</div>
                    <div style={{ paddingBottom: 10, color: '#5E6C84', cursor: 'pointer' }}>Assigned to me</div>
                </div>
                
                <div style={{ textAlign: 'center', padding: 40, color: '#6B778C' }}>
                    <img src="https://jira.atlassian.com/secure/viewavatar?size=medium&avatarId=10600&avatarType=issuetype" alt="" style={{ marginBottom: 10, opacity: 0.5 }} />
                    <p>Bạn chưa có task nào gần đây.</p>
                </div>
            </div>
        </div>
    );
};

export default HomePage;