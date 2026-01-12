// frontend/src/components/createTask.jsx
import React, { useState } from 'react';
import axios from 'axios';

const CreateTask = ({ onClose, onTaskCreated }) => {
    // PHẢI CÓ các dòng khai báo State này:
    const [title, setTitle] = useState("");
    const [priority, setPriority] = useState("Medium");
    const [deadline, setDeadline] = useState("");
    const [progress, setProgress] = useState(0);

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Gửi các biến đã khai báo ở trên
        const newTaskData = { title, priority, deadline, progress, status: "todo" };
        try {
            await axios.post('http://localhost:3000/task', newTaskData);
            onTaskCreated();
            onClose();
        } catch (err) { alert(err.message); }
    };

    return (
        <div className="modal-overlay" style={{position:'fixed', top:0, left:0, right:0, bottom:0, background:'rgba(0,0,0,0.5)', display:'flex', justifyContent:'center', alignItems:'center', zIndex:1000}}>
            <div className="modal-content" style={{background:'#fff', padding:20, borderRadius:8, width:400}}>
                <form onSubmit={handleSubmit}>
                    <label>Tiêu đề</label>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} style={{width:'95%', padding:8, marginBottom:10}} />
                    
                    <label>Hạn chót</label>
                    <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} style={{width:'95%', padding:8, marginBottom:10}} />
                    
                    <label>Độ ưu tiên</label>
                    <select value={priority} onChange={(e) => setPriority(e.target.value)} style={{width:'100%', padding:8, marginBottom:10}}>
                        <option value="Low">Thấp</option>
                        <option value="Medium">Trung bình</option>
                        <option value="High">Cao</option>
                    </select>

                    <label>Tiến độ: {progress}%</label>
                    <input type="range" min="0" max="100" value={progress} onChange={(e)=>setProgress(e.target.value)} style={{width:'100%', marginBottom:15}}/>

                    <button type="submit" style={{background:'#0052cc', color:'#fff', padding:'10px 20px', border:'none', borderRadius:4, cursor:'pointer'}}>Lưu</button>
                    <button type="button" onClick={onClose} style={{marginLeft:10}}>Hủy</button>
                </form>
            </div>
        </div>
    );
};

export default CreateTask;