import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import axios from 'axios';
import CreateTask from './createTask'; 


const TaskBoard = () => {
  // 1. CẤU HÌNH 4 CỘT Ở ĐÂY
  const [boardData, setBoardData] = useState({
    columns: {
      'todo': { id: 'todo', title: 'TO DO', items: [] },
      'doing': { id: 'doing', title: 'IN PROGRESS', items: [] },
      'review': { id: 'review', title: 'REVIEW', items: [] }, // <--- Cột mới thêm
      'done': { id: 'done', title: 'DONE', items: [] }
    },
    columnOrder: ['todo', 'doing', 'review', 'done'] // <--- Thứ tự hiển thị 4 cột
  });

  const [isModalOpen, setIsModalOpen] = useState(false);

  // --- HÀM GỌI API & CHIA TASK VÀO 4 CỘT ---
  const fetchTasks = async () => {
    try {
        // const token = localStorage.getItem('token');
        // if(!token) return;
        console.log("🚀 Đang gọi API lấy task...");

        // 👇 Gọi thẳng API, KHÔNG CẦN headers hay token gì cả
        const res = await axios.get('http://localhost:3000/task'); 

        console.log("✅ Dữ liệu lấy về:", res.data);
        const tasks = res.data;
        // Khởi tạo khung 4 cột rỗng
        const newColumns = {
            'todo': { id: 'todo', title: 'TO DO', items: [] },
            'doing': { id: 'doing', title: 'IN PROGRESS', items: [] },
            'review': { id: 'review', title: 'REVIEW', items: [] }, // <--- Thêm ở đây
            'done': { id: 'done', title: 'DONE', items: [] }
        };

        // Phân loại task vào các cột
        tasks.forEach(task => {
            // Lấy status từ DB, nếu không có thì mặc định là 'todo'
            const statusKey = task.status ? task.status.toLowerCase() : 'todo';
            
            const mappedTask = {
                id: task._id, 
                content: task.title, 
                priority: task.priority || 'Thấp'
            };

            // Nếu status trong DB khớp với tên cột nào thì bỏ vào cột đó
            if (newColumns[statusKey]) {
                newColumns[statusKey].items.push(mappedTask);
            } else {
                // Nếu status lạ không khớp 4 cột trên, ném về todo
                newColumns['todo'].items.push(mappedTask);
            }
        });

        setBoardData({ ...boardData, columns: newColumns });

    } catch (error) {
        console.error("Lỗi tải task:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // --- XỬ LÝ KÉO THẢ ---
  const onDragEnd = async (result) => {
    const { source, destination, draggableId } = result;

    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    // Cập nhật giao diện ngay lập tức (cho mượt)
    const sourceColumn = boardData.columns[source.droppableId];
    const destColumn = boardData.columns[destination.droppableId];
    const sourceItems = [...sourceColumn.items];
    const destItems = source.droppableId === destination.droppableId ? sourceItems : [...destColumn.items];
    const [removed] = sourceItems.splice(source.index, 1);
    destItems.splice(destination.index, 0, removed);

    setBoardData({
      ...boardData,
      columns: {
        ...boardData.columns,
        [source.droppableId]: { ...sourceColumn, items: sourceItems },
        [destination.droppableId]: { ...destColumn, items: destItems }
      }
    });

    // --- GỌI API CẬP NHẬT TRẠNG THÁI MỚI (LƯU VÀO DB) ---
    // Khi kéo sang cột khác, ta lấy ID cột đó (ví dụ 'doing', 'review') làm status mới
    if (source.droppableId !== destination.droppableId) {
        try {
            const token = localStorage.getItem('token');
            // Gọi API PUT: http://localhost:3000/task/ID_TASK
            await axios.put(`http://localhost:3000/task/${draggableId}`, 
                { status: destination.droppableId }, // Status mới = ID cột đích (review, done...)
                { headers: { 'Authorization': `Bearer ${token}` } }
            );
            console.log("Đã lưu trạng thái mới:", destination.droppableId);
        } catch (error) {
            console.error("Lỗi lưu trạng thái:", error);
            alert("Không thể lưu trạng thái mới!");
            fetchTasks(); // Load lại dữ liệu cũ nếu lỗi
        }
    }
  };

  return (
    <div className="board-container" style={{padding: 20}}>
        <button 
            onClick={() => setIsModalOpen(true)}
            style={{marginBottom: 20, padding: '10px 20px', background: '#0052cc', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer'}}
        >
            + Create Task
        </button>

        {isModalOpen && (
            <CreateTask 
                onClose={() => setIsModalOpen(false)} 
                onTaskCreated={fetchTasks} 
            />
        )}

        <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', overflowX: 'auto', paddingBottom: 20 }}>
            <DragDropContext onDragEnd={onDragEnd}>
                {boardData.columnOrder.map((columnId) => {
                const column = boardData.columns[columnId];
                return (
                    <div key={columnId} style={{ background: '#f4f5f7', padding: 15, borderRadius: 8, minWidth: 280, width: 280 }}>
                        <h3 style={{ textTransform: 'uppercase', color: '#444', fontSize: 13, fontWeight: 'bold', marginBottom: 15 }}>
                            {column.title} <span style={{color: '#888', fontWeight: 'normal'}}>({column.items.length})</span>
                        </h3>
                        <Droppable droppableId={columnId}>
                            {(provided, snapshot) => (
                            <div {...provided.droppableProps} ref={provided.innerRef} 
                                style={{ minHeight: 400, background: snapshot.isDraggingOver ? '#e3f2fd' : 'transparent', borderRadius: 4, transition: 'background 0.2s' }}>
                                {column.items.map((item, index) => (
                                <Draggable key={item.id} draggableId={item.id} index={index}>
                                    {(provided, snapshot) => (
                                    <div
                                        ref={provided.innerRef}
                                        {...provided.draggableProps}
                                        {...provided.dragHandleProps}
                                        style={{
                                            userSelect: 'none', padding: '12px 16px', margin: '0 0 8px 0',
                                            backgroundColor: snapshot.isDragging ? '#fff' : '#fff', 
                                            borderRadius: 6, 
                                            boxShadow: snapshot.isDragging ? '0 5px 10px rgba(0,0,0,0.15)' : '0 1px 2px rgba(0,0,0,0.1)',
                                            borderLeft: item.priority === 'Cao' ? '3px solid #ff5630' : (item.priority === 'Trung bình' ? '3px solid #ffab00' : '3px solid #36b37e'),
                                            ...provided.draggableProps.style
                                        }}
                                    >
                                        <div style={{fontWeight: 500, color: '#172b4d', marginBottom: 4}}>{item.content}</div>
                                        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                                            <span style={{fontSize: 11, color: '#6b778c', background: '#eee', padding: '2px 6px', borderRadius: 3}}>{item.priority}</span>
                                        </div>
                                    </div>
                                    )}
                                </Draggable>
                                ))}
                                {provided.placeholder}
                            </div>
                            )}
                        </Droppable>
                    </div>
                );
                })}
            </DragDropContext>
        </div>
    </div>
  );
};

export default TaskBoard;